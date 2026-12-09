import { algebra } from "./algebra.mjs";
import { advanced } from "./advanced.mjs";
import { dataAnalysis } from "./dataAnalysis.mjs";
import { inference } from "./inference.mjs";
import { geometry } from "./geometry.mjs";

// Every topic has two families at each level (easy, medium, hard), in that order.
// Codes identify immutable published items independently of the order of these topics.
const topics = [
  ["A1", "ALGEBRA", "Linear equations in one variable", algebra.oneVariable],
  ["A2", "ALGEBRA", "Linear equations in two variables", algebra.twoVariables],
  ["A3", "ALGEBRA", "Linear functions", algebra.linearFunctions],
  [
    "A4",
    "ALGEBRA",
    "Systems of two linear equations in two variables",
    algebra.systems,
  ],
  [
    "A5",
    "ALGEBRA",
    "Linear inequalities in one or two variables",
    algebra.inequalities,
  ],
  ["M1", "ADVANCED_MATH", "Equivalent expressions", advanced.expressions],
  [
    "M2",
    "ADVANCED_MATH",
    "Nonlinear equations in one variable and systems of equations in two variables",
    advanced.nonlinearEquations,
  ],
  ["M3", "ADVANCED_MATH", "Nonlinear functions", advanced.nonlinearFunctions],
  [
    "D1",
    "PROBLEM_SOLVING_DATA_ANALYSIS",
    "Ratios, rates, proportional relationships, and units",
    dataAnalysis.ratios,
  ],
  [
    "D2",
    "PROBLEM_SOLVING_DATA_ANALYSIS",
    "Percentages",
    dataAnalysis.percentages,
  ],
  [
    "D3",
    "PROBLEM_SOLVING_DATA_ANALYSIS",
    "One-variable data: Distributions and measures of center and spread",
    dataAnalysis.distributions,
  ],
  [
    "D4",
    "PROBLEM_SOLVING_DATA_ANALYSIS",
    "Two-variable data: Models and scatterplots",
    dataAnalysis.regression,
  ],
  [
    "D5",
    "PROBLEM_SOLVING_DATA_ANALYSIS",
    "Probability and conditional probability",
    dataAnalysis.probability,
  ],
  [
    "D6",
    "PROBLEM_SOLVING_DATA_ANALYSIS",
    "Inference from sample statistics and margin of error",
    inference.sampleInference,
  ],
  [
    "D7",
    "PROBLEM_SOLVING_DATA_ANALYSIS",
    "Evaluating statistical claims: Observational studies and experiments",
    inference.studyDesign,
  ],
  ["G1", "GEOMETRY_TRIGONOMETRY", "Area and volume", geometry.measurement],
  [
    "G2",
    "GEOMETRY_TRIGONOMETRY",
    "Lines, angles, and triangles",
    geometry.angles,
  ],
  [
    "G3",
    "GEOMETRY_TRIGONOMETRY",
    "Right triangles and trigonometry",
    geometry.trig,
  ],
  ["G4", "GEOMETRY_TRIGONOMETRY", "Circles", geometry.circles],
];

export function expansionBatches() {
  return topics.map(([code, domain, satSkill, makeQuestions]) => {
    const entries = [];
    for (let variant = 1; variant <= 10; variant++) {
      const questions = makeQuestions(variant + 1);
      if (questions.length !== 6)
        throw new Error(`Expected six families for ${code}`);
      for (const [index, question] of questions.entries()) {
        const { skill, topic, prompt, explanation, distractors, collection } =
          question;
        const position = (variant + index) % 4;
        let answer = String(question.answer);
        let choices;
        if (distractors.length) {
          choices = distractors.map(String);
          choices.splice(position, 0, answer);
          answer = "ABCD"[position];
        }
        const difficulty = 2 + Math.floor(index / 2);
        const itemCode = `JMSAT-20261209-${code}-${index + 1}-${String(variant).padStart(2, "0")}`;
        const representation = prompt.includes("$")
          ? "equation_in_text"
          : "verbal";
        entries.push({
          itemCode,
          collection,
          row: [
            domain,
            satSkill,
            difficulty,
            [
              skill,
              topic,
              representation,
              prompt,
              answer,
              explanation,
              choices,
            ],
          ],
        });
      }
    }
    return { batchCode: `sat-math-20261209-${code.toLowerCase()}`, entries };
  });
}
