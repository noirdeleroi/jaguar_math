// Run with node --env-file=.env.local --experimental-strip-types scripts/audit-sat-bank.mjs
// Read published metadata only. No student records or answer values are needed.
import { createClient } from "@supabase/supabase-js";
import { family, plan } from "../app/student/study/plan.ts";
import { chapterForSet, lessonFocus } from "../data/sat-lesson-focus.ts";

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY,
  { auth: { persistSession: false } });

async function readBank() {
  const catalog = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await db.from("sat_bank_items")
      .select("item_code,sat_domain,sat_skill,practice_collections,questions!sat_bank_items_question_id_fkey!inner(type,difficulty,question_skills(is_primary,skills(code)),question_keys!inner(question_id))")
      .eq("state", "published").order("item_code").range(offset, offset + 499);
    if (error) throw error;
    for (const { item_code: code, sat_domain: domain, sat_skill: skill, practice_collections: collections, questions: q } of data) {
      const primary = q.question_skills.filter(x => x.is_primary);
      if (primary.length !== 1) throw Error("Check primary tag for " + code);
      catalog.push({ id: code, code, domain, skill, collections, type: q.type, difficulty: q.difficulty, tag: primary[0].skills.code });
    }
    if (data.length < 500) break;
  }
  const { data, error } = await db.from("skill_sat_mappings").select("skills!inner(code,active)")
    .eq("mapping_status", "direct").eq("skills.active", true);
  if (error) throw error;
  return { catalog, direct: [...new Set(data.map(x => x.skills.code))].sort() };
}

const total = rows => rows.reduce((a, b) => a + b, 0);
const mean = rows => Math.round(100 * total(rows) / rows.length) / 100;
const distinct = rows => new Set(rows.map(q => family(q.code))).size;
const reserved = q => /-(09|10)$/.test(q.code) && family(q.code) !== q.code;

function shuffle(items, seed) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const j = Math.floor((seed / 2 ** 32) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function simulate(catalog, direct) {
  const byId = new Map(catalog.map(q => [q.id, q]));
  const categories = Object.groupBy(catalog, q => q.skill);
  const tags = Object.fromEntries(direct.map(tag => [tag, catalog.filter(q => q.tag === tag).length]));
  const reserve = catalog.filter(reserved);
  const histories = {
    fresh: [],
    study: catalog.filter(q => !reserved(q)).slice(0, 100),
    returning: shuffle(reserve, 927).slice(0, 88),
    heavy: shuffle(reserve, 528).slice(0, Math.floor(reserve.length * 0.8)),
    exhausted: reserve,
  };
  const byHistory = {};
  const routes = { standard: [], challenge: [] };
  const now = Date.UTC(2026, 11, 15);
  for (const [name, seen] of Object.entries(histories)) {
    const events = seen.map(q => ({ ...q, ok: true, saved: false, reason: null, at: new Date(now - 86400000).toISOString() }));
    const known = new Set(seen.map(q => q.id));
    const repeats = { standard: [], challenge: [] };
    for (let seed = 1; seed <= 200; seed++) {
      const form = plan(shuffle(catalog, seed), events, { mode: "mock", count: 44 }, now);
      const first = form.ids.map(id => byId.get(id));
      for (const route of Object.keys(routes)) {
        const second = form[route].map(id => byId.get(id));
        const items = [...first, ...second];
        if (first.length !== 22 || second.length !== 22 || !items.every(reserved)) throw Error("Incomplete or unreserved form");
        const typed = items.filter(q => q.type === "numeric").length;
        const domains = ["ALGEBRA", "ADVANCED_MATH", "PROBLEM_SOLVING_DATA_ANALYSIS", "GEOMETRY_TRIGONOMETRY"]
          .map(domain => items.filter(q => q.domain === domain).length);
        routes[route].push({
          typed, distinct: distinct(items), level: mean(second.map(q => q.difficulty)),
          skills: new Set(items.map(q => q.skill)), domains: domains.join("/"),
        });
        repeats[route].push(items.filter(q => known.has(q.id)).length);
      }
    }
    byHistory[name] = Object.values(repeats).map(mean);
  }
  const summary = { items: catalog.length, families: distinct(catalog), reserved: reserve.length,
    reservedFamilies: distinct(reserve), tags, byHistory, categories: {} };
  for (const [name, rows] of Object.entries(routes)) {
    const typed = rows.map(r => r.typed);
    summary[name] = {
      forms: rows.length, typed: [Math.min(...typed), mean(typed), Math.max(...typed)],
      meanSecondLevel: mean(rows.map(r => r.level)),
      repeatedDesigns: rows.filter(r => r.distinct !== 44).length,
      allCategories: rows.filter(r => r.skills.size === 19).length,
      domainCounts: [...new Set(rows.map(r => r.domains))],
    };
  }
  for (const [skill, rows] of Object.entries(categories)) {
    const pool = rows.filter(reserved);
    summary.categories[skill] = [rows.length, distinct(rows), distinct(pool), distinct(pool.filter(q => q.type === "multiple_choice")),
      ...Object.values(routes).map(forms => forms.filter(form => form.skills.has(skill)).length)];
  }
  return summary;
}

function checkChapters(catalog) {
  const available = new Map();
  for (const item of catalog.filter(q => !reserved(q))) {
    const key = family(item.code);
    available.set(key, (available.get(key) ?? 0) + 1);
  }
  const byId = new Map(catalog.map(q => [q.id, q]));
  for (const [chapter, { topic, families }] of lessonFocus) {
    for (const key of families) {
      if ((available.get(key) ?? 0) < 2) throw Error("Missing practice variants for " + chapter + " " + key);
    }
    const prefs = { mode: "learn", chapter, topics: [topic], count: 5 };
    const events = [];
    for (const seed of [1, 2]) {
      const ids = plan(shuffle(catalog, seed), events, prefs, Date.now()).ids;
      if (ids.length !== 5 || chapterForSet(new Set(ids.map(family))) !== chapter ||
        ids.some(id => reserved(byId.get(id)) || events.some(event => event.id === id))) {
        throw Error("Check focused practice for " + chapter);
      }
      events.push(...ids.map(id => ({ ...byId.get(id), at: new Date().toISOString(), ok: true, saved: false })));
    }
  }
  return lessonFocus.size;
}

const { catalog, direct } = await readBank();
const report = simulate(catalog, direct);
report.focusedChapters = checkChapters(catalog);
console.log(JSON.stringify(report, null, 2));
if (Object.values(report.tags).includes(0) || Object.keys(report.categories).length !== 19 ||
    report.standard.meanSecondLevel >= report.challenge.meanSecondLevel ||
    [report.standard, report.challenge].some(route =>
      route.allCategories !== route.forms || route.repeatedDesigns || route.typed.some(n => n !== 11)
      || route.domainCounts.join() !== "15/15/7/7")) {
  throw Error("Check skill gaps, repeated designs, route difficulty or mock quotas in the report.");
}
