import { question } from "./question.mjs";
import { objectiveBatches } from "./objective-batches.mjs";

const equations = "Nonlinear equations in one variable and systems of equations in two variables";
const functions = "Nonlinear functions";
// The existing LOGARITHMIC skill covers solving exponential equations as well.
// These items use powers of a common base and require no logarithm laws.
const skills = {
  "FUNC.LOGARITHMIC": equations,
  "ALG.RATIONAL_EXPONENTS": "Equivalent expressions",
  "FUNC.EXPONENTIAL_MODELING": functions,
  "ALG.QUADRATIC_DISCRIMINANT": equations,
  "ALG.QUADRATIC_SOLVE": equations,
  "FUNC.GRAPH_FEATURES": functions,
  "FUNC.EXPONENTIAL": functions,
  "ALG.POLYNOMIAL_ZEROS": functions,
  "FUNC.RATIONAL": functions,
  "FUNC.POLYNOMIAL": functions,
};

function commonBase(n) {
  const solve = "FUNC.LOGARITHMIC";
  const power = n+2;
  const initial = 5*n;
  const period = n+1;
  return [
    question(solve, "Count factors of a common base",
      `If $2^x=${2**power}$, what is $x$?`, String(power),
      `The number $${2**power}$ equals $2^{${power}}$. The same positive base greater than 1 gives equal outputs only at equal exponents.`,
      [String(power-1), String(power+1), String(2**(power-1))]),
    question(solve, "Solve for a reciprocal exponent",
      `Which value of $x$ satisfies $3^x=1/${3**n}$?`, String(-n),
      `The denominator is $3^{${n}}$. Its reciprocal is $3^{-${n}}$, so $x=-${n}$.`,
      [String(n), String(1-n), String(-n-1)]),
    question("ALG.RATIONAL_EXPONENTS", "Write a root as a fractional power",
      `For $a>1$, which expression equals $\\sqrt[${n}]{a^{${n+1}}}$?`,
      `$a^{${n+1}/${n}}$`,
      `Taking the root multiplies the exponent $${n+1}$ by $1/${n}$. The new exponent is $${n+1}/${n}$.`,
      [`$a^{${n}/${n+1}}$`, `$a^{${n*(n+1)}}$`, `$a^{1/${n}}$`]),
    question(solve, "Match expressions in exponents",
      `If $4^{x-${n}}=2^{x+1}$, find $x$.`,
      String(2*n+1),
      `Since $4=2^2$, match $2(x-${n})=x+1$. Subtract $x$ and add $${2*n}$ to get $x=${2*n+1}$.`,
      [String(n+1), String(2*n), String(-2*n-1)]),
    question(solve, "Find elapsed time from a target amount",
      `A points balance follows $P(t)=${initial}\\cdot 2^{t/${period}}$, where $t$ counts days. After how many days is the balance $${initial*2**power}$?`,
      String(period*power),
      `Divide by $${initial}$ to get $2^{t/${period}}=${2**power}=2^{${power}}$. Each of the $${power}$ doublings takes $${period}$ days. The total is $${period*power}$ days.`),
  ];
}

function periods(n) {
  const model = "FUNC.EXPONENTIAL_MODELING";
  const factor = (1+n/100).toFixed(2);
  const kept = (1-n/10).toFixed(1);
  const start = 100*(n+1);
  const end = (n+1)*(10-n)**2;
  return [
    question(model, "Read a growth factor from the exponent",
      `The number of subscribers after $t$ months is modeled by $S(t)=${start}(${factor})^{t/${n}}$. What is the growth factor over ${n} months?`,
      factor,
      `Over ${n} months the exponent increases by 1, so the subscriber count is multiplied by $${factor}$. The percentage increase is ${n}%.`,
      [(n/100).toFixed(2), String(n), String(start)]),
    question(model, "Compound a monthly factor over a year",
      `A balance grows by ${n}% every month. Which expression is its annual growth factor?`,
      `$${factor}^{12}$`,
      `Each month multiplies the balance by $${factor}$. A full year applies the same factor 12 times.`,
      [`$12(${factor})$`, `$${factor}^{1/12}$`, `$${(1+12*n/100).toFixed(2)}$`]),
    "20261213-M3-2",
    question(model, "Express decay in different time units",
      `A device retains ${100-10*n}% of its value every ${n} years. If its initial value is ${start} dollars, which model gives its value after $t$ years?`,
      `$${start}(${kept})^{t/${n}}$`,
      `The retained fraction is $${kept}$. In $t$ years there are $t/${n}$ periods. Substituting $t=${n}$ should apply the multiplier exactly once.`,
      [`$${start}(${kept})^{${n}t}$`, `$${start}(${n/10})^{t/${n}}$`, `$${start}(${kept})^t$`]),
    question(model, "Reverse decay across multiple periods",
      `A machine loses ${10*n}% of its value every ${n+1} years. Its value after ${2*(n+1)} years is ${end} dollars. What was its initial value in dollars?`,
      String(start),
      `Two periods have elapsed. Each keeps a fraction $${kept}$ of the value. Divide $${end}$ by $${kept}^2$ to recover $${start}$ dollars.`),
  ];
}

function parameters(n) {
  const disc = "ALG.QUADRATIC_DISCRIMINANT";
  const square = n*n;
  const r = 2*n+1;
  return [
    question(disc, "Choose a constant for a repeated root",
      `For what value of $k$ does $x^2-${2*n}x+k=0$ have exactly one real root?`,
      String(square),
      `Require $D=${4*square}-4k=0$. This gives $k=${square}$ and the equation becomes $(x-${n})^2=0$.`,
      [String(-square), String(n), String(4*square)]),
    question(disc, "Choose a shift with no real roots",
      `Which value of $k$ makes $(x-${n})^2+k=0$ have no real roots?`,
      String(n),
      `The square cannot be negative. Adding a positive constant keeps the left side above zero. With $k=0$ the graph touches the axis at $x=${n}$.`,
      [String(-n), "0", String(-square)]),
    question(disc, "Determine a range for two real roots",
      `Which condition describes all values of $k$ for which $x^2+${2*n}x+k=0$ has two distinct real roots?`,
      `$k<${square}$`,
      `Two distinct roots require $${4*square}-4k>0$. Dividing by negative 4 reverses the inequality, giving $k<${square}$. Equality produces a repeated root.`,
      [`$k\\le ${square}$`, `$k>${square}$`, `$k=${square}$`]),
    question("ALG.QUADRATIC_SOLVE", "Recover a linear coefficient from both roots",
      `The roots of $2x^2+bx-${2*n*r}=0$ are $${r}$ and $-${n}$. What is $b$?`,
      String(-2*(r-n)),
      `Expand $2(x-${r})(x+${n})$. The coefficient of $x$ is $2(${n}-${r})=${-2*(r-n)}$. The constant is $-${2*n*r}$, as required.`,
      [String(2*(r-n)), String(n-r), String(-2*n*r)]),
    "20261213-M2-3",
  ];
}

function matches(n) {
  const points = [`(0,${n+1})`, `(1,${n})`, `(2,${n+1})`];
  const h = n+1;
  return [
    {
      ...question("FUNC.GRAPH_FEATURES", "Match a parabola to three points",
        `A parabola passes through $${points.join("$, $")}$. Which rule fits the plotted points?`,
        `$y=(x-1)^2+${n}$`,
        `The points at 0 and 2 have the same height. The axis is $x=1$ and the vertex is $(1,${n})$. The graph rises by 1 on either side of the vertex.`,
        [`$y=(x+1)^2+${n}$`, `$y=-(x-1)^2+${n}$`, `$y=(x-1)^2-${n}$`]),
      graphExpressions: points,
    },
    question("FUNC.EXPONENTIAL", "Recognize exponential change in a table",
      `At inputs 0, 1 and 2, a function has outputs $${n}$, $${3*n}$ and $${9*n}$, respectively. Which rule matches all three rows?`,
      `$f(x)=${n}\\cdot3^x$`,
      `The output at zero is $${n}$ and each step triples it. Check $f(2)=${n}(9)=${9*n}$.`,
      [`$f(x)=${n}+${2*n}x$`, `$f(x)=${n}\\cdot2^x$`, `$f(x)=${3*n}\\cdot3^x$`]),
    question("ALG.POLYNOMIAL_ZEROS", "Find a missing zero from a graph feature",
      `The graph of $y=(x+2)(x-${n})(x-k)$ crosses the vertical axis at $(0,${2*n*h})$. What is the missing zero $k$?`,
      String(h),
      `Substitute $x=0$ to get $2(-${n})(-k)=${2*n*h}$. Thus $${2*n}k=${2*n*h}$, so the missing zero is $${h}$.`),
    {
      ...question("FUNC.RATIONAL", "Identify both asymptotes of a rational graph",
        `For the graph of $y=1/(x-${n})+${h}$, which pair gives its vertical and horizontal asymptotes?`,
        `$x=${n}$ and $y=${h}$`,
        `At $x=${n}$ the denominator is zero. As the magnitude of $x$ increases, the fraction approaches zero, so the graph approaches $y=${h}$.`,
        [`$x=-${n}$ and $y=${h}$`, `$x=${h}$ and $y=${n}$`, `$x=${n}$ and $y=0$`]),
      graphExpressions: [`y=1/(x-${n})+${h}`],
    },
    question("FUNC.POLYNOMIAL", "Distinguish cubics with the same intercepts",
      `A cubic graph touches the horizontal axis at 0, crosses it at $${n}$ and rises toward the right. Which equation matches all three features?`,
      `$y=x^2(x-${n})$`,
      `The touch at zero needs an even power of $x$. The crossing at $${n}$ needs a factor $x-${n}$. A positive leading coefficient makes the right end rise.`,
      [`$y=x(x-${n})^2$`, `$y=-x^2(x-${n})$`, `$y=-x(x-${n})^2$`]),
  ];
}

export function advancedBatches() {
  return objectiveBatches("ADVANCED_MATH", skills, [
    ["B6", "Exponential equations with a common base", commonBase],
    ["B7", "Growth rates across time intervals", periods],
    ["B8", "Quadratics with unknown parameters", parameters],
    ["B9", "Matching nonlinear graphs, equations and tables", matches],
  ]);
}
