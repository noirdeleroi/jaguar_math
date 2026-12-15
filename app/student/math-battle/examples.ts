import { banks } from "./banks/index.ts";
import { samples } from "./samples.ts";
import { topics, type Topic, type Skill } from "./topics.ts";

// Only these reserved examples travel to the browser. Never serialize a playable deck.
export function examples(topic: Topic) {
  const mix: Skill[] = ["data","percentages","functions","geometry","quadratics"];
  if (topic === "linear") return samples;
  return samples.map((sample,i)=>{
    const bank = banks[topic === "mixed" ? mix[i] : topic];
    const {prompt,answer,explanation,choices} = bank(i+1,13)[i];
    const options = choices?.slice();
    if (options) options.splice((i+2)%4,0,options.shift()!);
    return {...sample,prompt,answer,explanation,choices:options};
  });
}

export function samplePrompts() {
  return Object.fromEntries(topics.map(t => [t,examples(t).map(q=>q.prompt)])) as Record<Topic,string[]>;
}
