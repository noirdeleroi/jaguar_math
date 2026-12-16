"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isPracticeId } from "../sat-math/practice/practice-data";
import { lessonFocus } from "@/data/sat-lesson-focus";
import { history } from "./data";
import { modes, plan, studyPath, type Item, type Preferences } from "./plan";
import type { Draft, Session } from "./types";

export async function startSession(prefs: Preferences) {
  await requireStudent();
  const { mode, count, minutes, topics = [], source } = prefs;
  if (
    !Object.hasOwn(modes, mode) ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 44 ||
    (mode === "mock" ? ![11, 22, 44].includes(count) : count > 30) ||
    (minutes && (!Number.isInteger(minutes) || minutes < 1 || minutes > 180)) ||
    !Array.isArray(topics) ||
    topics.length > count ||
    topics.some((t) => typeof t !== "string") ||
    (source && !isPracticeId(source))
  )
    return "Check your session settings.";
  const db = await createClient();
  const [bank, previous] = await Promise.all([db.rpc("sat_study_catalog"), history()]);
  if (!bank.data || !previous) return "Practice could not load. Please try again.";
  type Row = [string, string, string, string, number, string, string[], boolean];
  const items: Item[] = bank.data.map(([id, code, domain, skill, difficulty, type, collections, graph]: Row) => ({
    id,
    code,
    domain,
    skill,
    difficulty,
    type,
    collections,
    graph,
  }));
  const selected = plan(items, previous.events, prefs, Date.now());
  if (
    selected.ids.length !== Math.min(count, mode === "mock" ? 22 : 30) ||
    (count === 44 && (selected.standard?.length !== 22 || selected.challenge?.length !== 22))
  ) {
    if (mode === "mock") {
      return "There aren’t enough distinct reserved questions for this mock. Try a shorter test or custom practice.";
    }
    if (mode === "learn" && prefs.chapter && lessonFocus.has(prefs.chapter)) {
      return "There aren’t enough different questions for this lesson. Choose broader review for more practice.";
    }
    return selected.ids.length
      ? "Only " + selected.ids.length + " questions match. Reduce the length or broaden your filters."
      : "No matches for this selection. Try another topic or clear a filter.";
  }
  const seconds =
    mode === "mock" ? (count === 11 ? 1050 : 2100) : mode === "quiz" && minutes ? minutes * 60 : null;
  const { data, error } = await db.rpc("start_sat_study", {
    p_mode: mode,
    p_ids: selected.ids,
    p_seconds: seconds,
    p_standard: selected.standard ?? null,
    p_challenge: selected.challenge ?? null,
  });
  if (error || !data) return "Could not start this session. Try again.";
  revalidatePath("/student");
  const back = prefs.parent && isPracticeId(prefs.parent) ? "&parent=" + prefs.parent : "";
  const chapter = mode === "learn" && prefs.chapter && lessonFocus.has(prefs.chapter)
    ? "&chapter=" + encodeURIComponent(prefs.chapter) : "";
  redirect(studyPath + "?session=" + data + back + chapter);
}

export async function saveSession(id: string, position: number, drafts: Record<string, Draft>, submit: boolean) {
  await requireStudent();
  if (!isPracticeId(id) || !Number.isInteger(position) || typeof submit !== "boolean") return null;
  const db = await createClient();
  const saved = await db.rpc("save_sat_study", {
    p_id: id,
    p_position: position,
    p_drafts: drafts,
    p_submit: submit,
  });
  if (saved.error || !saved.data) return null;
  if (!submit) return true;
  revalidatePath("/student");
  const { data } = await db.rpc("get_sat_study", { p_id: id });
  return data as Session | null;
}
