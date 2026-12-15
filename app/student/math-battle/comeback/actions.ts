"use server";

import { challenge, grade, uuid, type Ref } from "./practice";
import { loadPractice } from "./store";

const stale = {error:"This question has changed. Reload to see your progress."} as const;

type Outcome = {error:string} | {
  result:NonNullable<ReturnType<typeof grade>>;
  next:ReturnType<typeof challenge>|null;
};

export async function submitComeback(ref:Ref, attempts:number, input:string):Promise<Outcome> {
  if (!ref || typeof ref.match !== "string" || !uuid.test(ref.match) ||
    (ref.group !== undefined && (typeof ref.group !== "string" || !uuid.test(ref.group))) ||
    !Number.isInteger(ref.round) || ref.round<0 || ref.round>4 ||
    !Number.isSafeInteger(attempts) || attempts<0 || typeof input !== "string" || input.length>160) return stale;
  const practice = await loadPractice(ref,ref.group);
  if (!practice) return {error:"Finish your exam before practicing."} as const;
  const {current,student,table} = practice;
  if (!current || current.solved || current.attempts!==attempts) return stale;
  const result = grade(current.item,attempts,input);
  if (!result) return {error:"Choose an option or enter a number or fraction."} as const;

  // A composite key guards the first answer. Compare attempts on every subsequent write.
  const key = {student_id:student,match_id:ref.match,round_index:ref.round};
  const change = {attempts:attempts+1,solved_at:result.correct ? new Date().toISOString() : null};
  const save = attempts===0 ? table().insert({...key,...change}) :
    table().update(change).match(key).eq("attempts",attempts).is("solved_at",null);
  const {data,error} = await save.select("attempts").maybeSingle();
  if (error && error.code!=="23505") throw new Error("Couldn’t save comeback.");
  if (!data || error) return stale;
  return {result,next:result.correct ? null : challenge(current.item,attempts+1)};
}
