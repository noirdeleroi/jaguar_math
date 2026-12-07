import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { renderToString } from 'katex';
import { pilot, extras } from '../data/sat-bank-pilot.mjs';

const batchCode = 'sat-math-pilot-20261207';
const readJson = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const taxonomy = readJson('../data/sat_taxonomy.json');
const skills = new Map(readJson('../data/skills.json').skills.map((skill) => [skill.code, skill]));
const combinedSkill = 'Nonlinear equations in one variable and systems of equations in two variables';
const allowedCategories = new Map(taxonomy.domains.map(({ code, name, skills: labels }) => [code, {
  name,
  labels: new Set(labels.map((label) => code === 'ADVANCED_MATH' && ['Nonlinear equations in one variable', 'Systems of equations in two variables'].includes(label) ? combinedSkill : label)),
}]));

function hash(value) {
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}

function validateMath(text) {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  for (const [index, part] of parts.entries()) {
    if (index % 2 === 0) {
      if (part.includes('$')) throw new Error(`Unmatched math delimiter in ${text}`);
      continue;
    }
    const block = part.startsWith('$$');
    const width = block ? 2 : 1;
    renderToString(part.slice(width, -width), { displayMode: block, throwOnError: true });
  }
}

function prepare([domain, satSkill, difficulty, [jaguarSkill, topic, representation, prompt, answer, explanation, choices]], index) {
  const category = allowedCategories.get(domain);
  const skill = skills.get(jaguarSkill);
  if (!category?.labels.has(satSkill) || !skill?.active || skill.sat.domain !== category.name) {
    throw new Error(`Invalid SAT classification for item ${index + 1}: ${domain} / ${satSkill} / ${jaguarSkill}`);
  }
  const expectedLabels = satSkill === combinedSkill ? ['Nonlinear equations in one variable', 'Systems of equations in two variables'] : [satSkill];
  if (!expectedLabels.some((label) => skill.sat.skills.includes(label))) throw new Error(`Invalid skill crosswalk for item ${index + 1}`);
  if (![2, 3, 4].includes(difficulty) || [topic, representation, prompt, answer, explanation].some((value) => !value?.trim())) {
    throw new Error(`Incomplete item ${index + 1}`);
  }
  const options = choices?.map((text, choiceIndex) => ({ id: 'ABCD'[choiceIndex], text })) ?? null;
  if (options ? options.length !== 4 || new Set(choices).size !== 4 || !options.some(({ id }) => id === answer) : !/^[+-]?\d+(\.\d+)?$/.test(answer)) {
    throw new Error(`Invalid answer contract for item ${index + 1}`);
  }
  [prompt, explanation, ...(choices ?? [])].forEach(validateMath);

  const contentHash = hash([prompt.trim().replace(/\s+/g, ' '), choices?.slice().sort() ?? null]);
  const item = {
    itemCode: `JMSAT-20261207-${String(index + 1).padStart(3, '0')}`,
    contentHash, origin: 'original_generated', domain, satSkill, difficulty, jaguarSkill, topic, representation,
    prompt, explanation, answer, options, type: options ? 'multiple_choice' : 'numeric',
    provenance: {
      author: 'Codex', authoringDate: '2026-12-07', language: 'en', assessment: 'SAT Math',
      taxonomyVersion: taxonomy.version, sourceKind: 'independently_authored',
      difficultyBasis: 'editorial_estimate', usage: 'practice', calculatorPolicy: 'digital_sat',
      administrationDate: null, verification: 'worked_solution_and_render_validation',
    },
  };
  return { ...item, recordHash: hash(item) };
}

const rows = pilot.flatMap(([domain, skill, items]) => items.map((item, index) => [domain, skill, index + 2, item])).concat(extras);
const items = rows.map(prepare);
const coverage = new Set(items.map(({ domain, satSkill, difficulty }) => JSON.stringify([domain, satSkill, difficulty])));
if (items.length !== 60 || coverage.size !== 57 || new Set(items.map(({ contentHash }) => contentHash)).size !== items.length) {
  throw new Error('The pilot must have 60 distinct questions across all 57 skill and difficulty combinations');
}

console.log(JSON.stringify({ batchCode, questions: items.length, coverage: coverage.size, multipleChoice: items.filter((item) => item.options).length, numeric: items.filter((item) => !item.options).length }));
const args = process.argv.slice(2);
if (args.length === 0) process.exit(0);
if (args.length !== 1 || args[0] !== '--apply') throw new Error('Use --apply to write the validated pilot to the configured Supabase project');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error('Run with --env-file=.env.local or provide the configured Supabase environment');
const client = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
const { data, error } = await client.rpc('import_sat_bank_batch', { p_batch_code: batchCode, p_items: items });
if (error) throw new Error(error.message);
console.log(JSON.stringify({ inserted: data, unchanged: items.length - data }));
