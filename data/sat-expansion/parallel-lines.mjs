import { question } from "./question.mjs";

export const lineCollection = "Parallel and perpendicular lines";
const skill = "ALG.LINEAR_EQ_2VAR";
const variants = ["01", "02", "09"]; // 09 is reserved by the study planner for mock modules.

// Keep the published IDs and previous attempts for the unknown-coefficient problems.
export const lineReuse = variants.map(v => "JMSAT-20261209-A2-5-" + v);

function designs(n) {
  const a = n + 1;
  const vertical = n === 3;
  const point = `(2,${a})`;
  const intercept = a + 2 * n;
  return [
    {
      ...question(skill, "Parallel slope from a graph",
        `A line passes through $(0,1)$ and $(${n},2)$. Use the graph or the coordinates to find the slope of a line parallel to it.`,
        `$1/${n}$`,
        `Moving right ${n} units raises the line by 1. Its slope is $1/${n}$, and a parallel line has the same slope.`,
        [`$-${n}$`, `$${n}$`, `$-1/${n}$`]),
      graphExpressions: [`y=x/${n}+1`, "(0,1)", `(${n},2)`],
    },
    question(skill, "Horizontal and vertical perpendiculars",
      `Which line passes through $(-${n},${a})$ and is perpendicular to $${vertical ? "x" : "y"}=8$?`,
      vertical ? `$y=${a}$` : `$x=-${n}$`,
      vertical
        ? `The given line is vertical. Its perpendicular is horizontal, so the height stays fixed at $y=${a}$.`
        : `The given line is horizontal. Its perpendicular is vertical, so every point must have $x=-${n}$.`,
      [`$x=${a}$`, `$y=-${n}$`, vertical ? `$x=-${n}$` : `$y=${a}$`]),
    question(skill, "Perpendicular slope from standard form",
      `A line is perpendicular to $${a}x+${n}y=${n * a}$. What is its slope?`,
      `$${n}/${a}$`,
      `Solve for $y$ to get $y=-(${a}/${n})x+${a}$. Flip the slope and change its sign to get $${n}/${a}$. The product of the two slopes is $-1$.`,
      [`$-${n}/${a}$`, `$${a}/${n}$`, `$-${a}/${n}$`]),
    question(skill, "Parallel line through a point",
      `Which equation represents the line through $${point}$ parallel to $y=-${n}x+1$?`,
      `$y=-${n}x+${intercept}$`,
      `Keep the slope $-${n}$. Substituting $${point}$ gives $${a}=-${2*n}+b$, so $b=${intercept}$. Check the point by evaluating $-${n}(2)+${intercept}=${a}$.`,
      [`$y=-${n}x+${a}$`, `$y=${n}x-${n-1}$`, `$y=-${n}x-${n-1}$`]),
  ];
}

export function parallelLinesBatch() {
  const entries = variants.flatMap((variant, i) => designs(i + 2).map((item, j) => {
    const choices = [...item.distractors];
    const position = (i + j + 1) % 4;
    choices.splice(position, 0, item.answer);
    const representation = item.graphExpressions ? "graphing_calculator" : "equation_in_text";
    return {
      itemCode: `JMSAT-20261215-A2-${j + 1}-${variant}`,
      graphExpressions: item.graphExpressions,
      row: ["ALGEBRA", "Linear equations in two variables", j < 2 ? 2 : 3,
        [skill, item.topic, representation, item.prompt, "ABCD"[position], item.explanation, choices]],
    };
  }));
  return { batchCode: "sat-math-20261215-a2", entries };
}
