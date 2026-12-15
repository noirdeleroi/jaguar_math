import { question } from "./question.mjs";

const skills = {
  "ALG.LINEAR_INEQUALITIES": "Linear inequalities in one or two variables",
  "ALG.LINEAR_EQ_1VAR": "Linear equations in one variable",
  "ALG.SYSTEMS_LINEAR": "Systems of two linear equations in two variables",
  "FUNC.LINEAR_MODELING": "Linear functions",
};
const inequalities = "ALG.LINEAR_INEQUALITIES";
const single = "ALG.LINEAR_EQ_1VAR";
const system = "ALG.SYSTEMS_LINEAR";
const model = "FUNC.LINEAR_MODELING";

// Each slot is an original design or the family ID of a published design.
// Keep the final variant for mock modules, as in the first lesson.
const variants = ["01", "02", "09"];

function regions(n) {
  const strict = n !== 3;
  const sign = strict ? "<" : "\\ge ";
  const above = n === 3;
  const allowed = n + 3;
  return [
    question(inequalities, "Choose the boundary style",
      `Which boundary should be drawn for $y${sign}2x+${n}$?`,
      `${strict ? "Dashed" : "Solid"} line $y=2x+${n}$`,
      `Replace the inequality with equality to draw the edge. The sign $${sign}$ ${strict ? "excludes points on the edge, so use a dashed line" : "includes points on the edge, so use a solid line"}.`,
      [`${strict ? "Solid" : "Dashed"} line $y=2x+${n}$`, `Solid line $y=2x-${n}$`, `Dashed line $y=2x-${n}$`]),
    question(inequalities, "Select a half-plane",
      `On which side of the line $x+y=${allowed}$ should you shade for $x+y${above ? ">" : "<"}${allowed}$?`,
      above ? "Above the line" : "Below the line",
      `Subtracting $x$ gives $y${above ? ">" : "<"}${allowed}-x$. The allowed heights are ${above ? "greater" : "smaller"} than the height of the line at each input.`,
      [above ? "Below the line" : "Above the line", "Both sides of the line", "Only the line itself"]),
    question(inequalities, "Check an ordered pair against two rules",
      `Which point satisfies both $y\\ge x+${n}$ and $x+y<${n+4}$?`,
      `$(1,${n+1})$`,
      `At $(1,${n+1})$, the first rule holds with equality and the sum is $${n+2}$, below $${n+4}$. The point with first coordinate 2 reaches the excluded sum. The other two lie below the first boundary.`,
      [`$(2,${n+2})$`, `$(1,${n})$`, `$(0,${n-1})$`]),
    "20261213G-A5-2", // Count the integer heights in the overlap on a graph.
    "20261209-A5-5", // Find the largest whole ticket count within two limits.
  ];
}

function counts(n) {
  const m = n+2;
  const row = `${n}x+2y=${m}`;
  return [
    question(single, "Recognize an identity",
      `How many real solutions does $${n}(x+3)=${n}x+${3*n}$ have?`,
      "Infinitely many",
      `Distribute $${n}$. Both sides become $${n}x+${3*n}$, so every real input works.`,
      ["None", "Exactly one", "Exactly two"]),
    question(single, "Recognize a contradiction",
      `Which equation has no real solution?`,
      `$${n}x+1=${n}x+${m}$`,
      `Canceling the variable terms would require $1=${m}$, which is impossible. Equal constants would make an identity. Unequal coefficients give a single solution.`,
      [`$${n}x+1=${n}x+1$`, `$${n}x+1=${m}x+1$`, `$${n}x+1=${m}$`]),
    question(system, "Choose a slope for one intersection",
      `The lines $y=${n}x+1$ and $y=kx+${m}$ meet at exactly one point. Which condition is necessary and sufficient?`,
      `$k\\ne ${n}$`,
      `A single intersection requires different slopes. When $k=${n}$ the intercepts still differ, so the lines are parallel.`,
      [`$k=${n}$`, `$k\\ne ${m}$`, `$k=${m}$`]),
    question(system, "Match two equations for coincident lines",
      `For which value of $b$ do $${row}$ and $${3*n}x+6y=b$ have infinitely many common solutions?`,
      String(3*m),
      `Tripling every term in the first row gives $${3*n}x+6y=${3*m}$. Matching the constant gives the very same line.`,
      [String(m), String(2*m), String(3*m-1)]),
    "20261209-A4-5", // Solve for the coefficient that makes two lines parallel.
  ];
}

function units(n) {
  const fee = 5*n;
  const fare = fee+3*n;
  const seconds = 15*n;
  return [
    "20261209-A3-2", // Interpret a constant loss per hour from two measurements.
    question(model, "Identify a starting amount",
      `After $d$ miles, a courier charges $C=${n}d+${fee}$ dollars. What does $${fee}$ represent?`,
      "The fixed charge in dollars before any miles",
      `Set $d=0$. The distance charge vanishes and $${fee}$ dollars remain. Each mile then adds $${n}$ dollars.`,
      ["The charge in dollars per mile", "The number of miles traveled", "The charge in dollars after one mile"]),
    question(model, "Interpret a point with units",
      `A sensor records time in minutes on the horizontal axis and water depth in centimeters on the vertical axis. What does the point $(${n},${fee})$ mean?`,
      `The depth is ${fee} cm after ${n} minutes.`,
      "Read the input first. The first coordinate gives elapsed minutes and the second gives the depth at that instant. One point alone does not determine a rate.",
      [`The depth is ${n} cm after ${fee} minutes.`, `The depth rises by ${fee} cm per minute.`, `The starting depth is ${n} cm.`]),
    question(model, "Reset the time origin",
      `A taxi fare is $${fee}+${n}t$ dollars after $t$ minutes. The timer resets 3 minutes into the trip. Which expression gives the fare $u$ minutes after the reset?`,
      `$${fare}+${n}u$`,
      `The original clock reads $u+3$. Substitute to obtain $${fee}+${n}(u+3)=${fare}+${n}u$. The rate stays the same.`,
      [`$${fee}+${n}u$`, `$${fee-3*n}+${n}u$`, `$${fare}+${3*n}u$`]),
    question(model, "Convert a measured rate to hourly units",
      `A machine fills a tank at a constant rate. Its volume rises from $${fee}$ to $${fee+n+1}$ liters in $${seconds}$ seconds. Which expression gives the volume in liters after $h$ hours from the first reading?`,
      `$${fee}+${3600*(n+1)/seconds}h$`,
      `The gain is $${n+1}$ liters every $${seconds}$ seconds. There are $3600/${seconds}=${3600/seconds}$ such intervals per hour. The hourly gain is $${3600*(n+1)/seconds}$ liters, with $${fee}$ liters already present.`,
      [`$${fee}+${n+1}h$`, `$${fee+n+1}+${3600*(n+1)/seconds}h$`, `$${fee}+${3600/seconds}h$`]),
  ];
}

function expressions(n) {
  const a = n+1;
  const b = 2*n+4;
  // The two rows below both hold at (x,y) = (b,a).
  const first = 3*b+a;
  const second = b+3*a;
  return [
    question(single, "Scale both sides to match a target",
      `If $${n}x=${b}$, what is $${3*n}x$?`,
      String(3*b),
      `The requested term is three copies of $${n}x$. Multiply the other side by 3 to get $${3*b}$.`,
      [String(b), String(b+3), String(3*b-3)]),
    question(single, "Isolate a repeated group",
      `If $${n}(2x+1)+3=${n*b+3}$, what is $2x+1$?`,
      String(b),
      `Subtract 3 to get $${n}(2x+1)=${n*b}$. Divide by $${n}$ to get $${b}$ for the whole group.`,
      [String(n*b), String((b-1)/2), String(b+3)]),
    "20261209-A4-4", // Add two rows to isolate x + y.
    question(system, "Subtract equations to recover a difference",
      `Given $3x+y=${first}$ and $x+3y=${second}$, find $x-y$.`,
      String(b-a),
      `Subtract the second row from the first to get $2x-2y=${first-second}$. Divide by 2 to find $x-y=${b-a}$.`,
      [String(a-b), String(first-second), String(b+a)]),
    question(system, "Build a weighted combination",
      `If $2x+y=${2*b+a}$ and $x+3y=${second}$, what is $5x+5y$?`,
      String(5*(b+a)),
      `Double the first row and add the second. This gives $5x+5y=2(${2*b+a})+${second}=${5*(b+a)}$. Stop at the requested expression.`,
      [String(b+a), String(2*b+a+second), String(2*b+a+2*second)]),
  ];
}

export function algebraBatches() {
  return [
    ["Systems of inequalities", regions],
    ["Unknown coefficients and solution counts", counts],
    ["Interpreting constants and units", units],
    ["Solving for a whole expression", expressions],
  ].map(([collection, designs], index) => {
    const code = "B" + (index + 2);
    const entries = [];
    const reused = [];
    variants.forEach((variant, i) => {
      designs(i+2).forEach((q, j) => {
        if (typeof q === "string") {
          reused.push(`JMSAT-${q}-${variant}`);
          return;
        }
        const choices = [...q.distractors];
        const position = (index + j + 3*i) % 4;
        choices.splice(position, 0, q.answer);
        entries.push({
          itemCode: `JMSAT-20261215-${code}-${j+1}-${variant}`,
          row: ["ALGEBRA", skills[q.skill], [2,2,3,3,4][j],
            [q.skill, q.topic, "equation_in_text", q.prompt, "ABCD"[position], q.explanation, choices]],
        });
      });
    });
    return { batchCode: "sat-math-20261215-" + code.toLowerCase(), collection, entries, reused };
  });
}
