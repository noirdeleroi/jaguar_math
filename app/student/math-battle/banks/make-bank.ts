import type { Question } from "../questions.ts";
import type { Skill } from "../topics.ts";

type Word = [prompt:string, term:string, explanation:string];
type Problem = [prompt:string, value:number, hint:string, explanation:string];

// Ten independent families per level. Variant 13 is reserved for unscored previews.
export function makeBank(topic: Skill, level:number, n:number, words:Word[], tiers:(()=>Problem[])[]): Question[] {
  const meta = (family:number) => ({id:`${topic}-${level}-${family}-${n}`, family});
  if (level === 1) return words.map(([prompt,answer,explanation],i) => ({
    ...meta(i), prompt, answer, explanation, hint:explanation.split(". ")[0].replace(/\.$/,"")+".",
    choices:[0,1,4,7].map(offset=>words[(i+offset)%words.length][1]),
  }));
  return tiers[level-2]().map(([prompt,value,hint,explanation],i)=>{
    const answer = String(value);
    const step = Math.max(1, Math.floor(Math.abs(value)/10));
    const choices = i % 3 === 0 || (level === 2 && i%2 === 0)
      ? [value, value+step, value-step, value+(n%2 ? 2 : -2)*step].map(String) : undefined;
    return { ...meta(i), prompt, answer, choices, hint, explanation };
  });
}
