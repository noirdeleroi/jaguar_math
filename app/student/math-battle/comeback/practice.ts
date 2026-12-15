import { banks } from "../banks/index.ts";
import { assess, shuffled, type Match } from "../engine.ts";
import { isTopic, type Skill } from "../topics.ts";
import type { Classroom } from "../class-engine.ts";

export type Ref = { match:string; round:number; group?:string };
export type Miss = Ref & { skill:Skill; level:number; family:number; prompt:string; answer:string; explanation:string };
export type Progress = { match_id:string; round_index:number; attempts:number; solved_at:string|null };
export type Records = { matches:number; duels:number; best:number; solved:number };
export const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

function miss(ref:Ref, q:{id:string; prompt:string; answer:string; explanation:string}): Miss[] {
  // Mixed battles use the actual skill encoded in the server's question ID.
  const [skill,level,family] = q.id.split("-");
  if (!isTopic(skill) || skill === "mixed" || !/^[1-5]$/.test(level) || !/^\d$/.test(family)) return [];
  return [{ ...ref,skill,level:Number(level),family:Number(family),
    prompt:q.prompt,answer:q.answer,explanation:q.explanation }];
}

export function personalMisses(matches:Match[]) {
  return matches.flatMap(m=>m.finished_at ? m.game.rounds.flatMap((q,round)=>
    q.response && !q.response.correct ? miss({match:m.id,round},q) : []) : []);
}

export function classMisses(s:Classroom|null, student:string, group:string) {
  const p = s?.players[student];
  if (!s || s.stage !== "finished" || !p) return [];
  return s.decks[p.level].flatMap((q,round)=>p.answers[round]?.correct ? [] :
    miss({match:s.token,round,group},q));
}

export function queue(misses:Miss[], progress:Progress[], ref?:Ref) {
  const rows = new Map(progress.map(row=>[row.match_id+"/"+row.round_index,row]));
  const items = misses.map(item=>{
    const row = rows.get(item.match+"/"+item.round);
    return { item, attempts:row?.attempts ?? 0, solved:!!row?.solved_at };
  });
  const pending = items.filter(row=>!row.solved);
  const current = ref ? items.find(row=>row.item.match===ref.match && row.item.round===ref.round) : pending[0];
  const remaining = pending.filter(row=>row!==current);
  const next = remaining.find(row=>row.item.skill!==current?.item.skill || row.item.family!==current?.item.family) ?? remaining[0];
  return {current,next:next?.item,pending:pending.length};
}

// 3–12 are live variants and 13 is reserved for previews. Cycle through six retry variants.
function variant(m:Miss, attempts:number) {
  const offset = parseInt(m.match.slice(0,6),16) + m.round;
  return banks[m.skill](m.level,14 + ((offset + attempts) % 6))[m.family];
}

export function challenge(m:Miss, attempts:number) {
  const q = variant(m,attempts);
  return { attempts, prompt:q.prompt, choices:q.choices && shuffled(q.choices) };
}

export function grade(m:Miss, attempts:number, raw:string) {
  const q = variant(m,attempts);
  const correct = assess(q,raw);
  if (correct === null) return null;
  return {correct, answer:q.answer, explanation:q.explanation};
}

const lessons:Record<Skill,string> = {
  linear:"linear-equations-one-variable",functions:"linear-functions",
  expressions:"equivalent-expressions",percentages:"percentages",quadratics:"quadratics",
  geometry:"area-and-volume",data:"one-variable-data",
};

export function lesson({skill,level,family}:Pick<Miss,"skill"|"level"|"family">) {
  if (skill==="geometry") {
    const circle = "circles", area = lessons.geometry, angle = "lines-angles-and-triangles";
    const right = "right-triangles-and-trigonometry", similar = "similarity-and-scale";
    const volume = "volume-of-solids", distance = "pythagorean-distance";
    return [
      [circle,circle,circle,area,area,volume,right,angle,angle,similar],
      [area,area,circle,circle,area,area,angle,volume,"unit-conversions",area],
      [right,angle,circle,circle,area,volume,distance,similar,area,angle],
      [right,volume,"radians-and-arcs",similar,circle,right,similar,volume,area,distance],
      [circle,similar,circle,right,volume,"radians-and-arcs",right,"composite-area",circle,"surface-area"],
    ][level-1][family];
  }
  if (skill==="data") {
    const mean = lessons.data, spread = "measuring-spread", prob = "probability";
    const weighted = "weighted-and-combined-means", sample = "sample-inference";
    const residual = "reading-regression-residuals", conditional = "conditional-probability";
    return [
      [mean,mean,mean,spread,spread,sample,sample,"two-variable-data",prob,mean],
      [mean,mean,spread,mean,"organized-counting","reading-data-displays","percentages",mean,prob,mean],
      [mean,mean,mean,prob,sample,residual,mean,spread,mean,conditional],
      [mean,weighted,conditional,residual,mean,sample,spread,"sets-and-venn-diagrams",prob,mean],
      [mean,"independent-events",weighted,"compound-events",mean,residual,mean,spread,conditional,mean],
    ][level-1][family];
  }
  const id = level*10+family;
  if (skill==="quadratics") {
    if ([44,48,53,56].includes(id)) return "quadratic-formula";
    if ([41,45,51,57].includes(id)) return "factoring-quadratics";
    if ([50,58].includes(id)) return "lines-and-parabolas";
    if ([39,47,55].includes(id)) return "quadratic-models";
  }
  if (skill==="functions") {
    if ([18,38,42,51,58].includes(id)) return "parallel-and-perpendicular-lines";
    if ([44,53].includes(id)) return "composing-functions";
    if ([41,55].includes(id)) return "function-transformations";
    if ([21,30,40,50,56].includes(id)) return "average-rate-of-change";
  }
  if (skill==="expressions") {
    if ([15,16,27,33,43,46,47,54,59].includes(id)) return "powers-and-roots";
    if ([42,48,51].includes(id)) return "rational-expression-operations";
    if (id===57) return "factor-and-remainder-theorems";
    if ([35,38,40,41,45,49,50,52,58].includes(id)) return "polynomial-operations";
  }
  if (skill==="linear" && [50,51,59].includes(id)) return "unknown-coefficients-and-solution-counts";
  return lessons[skill];
}
