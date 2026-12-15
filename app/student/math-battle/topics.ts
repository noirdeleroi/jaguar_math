export const topicNames = {
  linear: "Linear equations", functions: "Linear functions", expressions: "Equivalent expressions",
  percentages: "Percentages", quadratics: "Quadratics", data: "Data & probability",
  geometry: "Geometry", mixed: "Mixed SAT",
};
export type Topic = keyof typeof topicNames;
export type Skill = Exclude<Topic, "mixed">;
export const topics = Object.keys(topicNames) as Topic[];
export const domains: Skill[][] = [
  ["linear", "functions"], ["expressions", "quadratics"], ["percentages", "data"], ["geometry"],
];
export function isTopic(value: unknown): value is Topic {
  return typeof value === "string" && Object.hasOwn(topicNames,value);
}
