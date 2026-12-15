import { question } from "./question.mjs";
import { objectiveBatches } from "./objective-batches.mjs";

const equations = "Nonlinear equations in one variable and systems of equations in two variables";
const functions = "Nonlinear functions";
const skills = {
  "FUNC.RATIONAL": functions,
  "FUNC.TRANSFORMATIONS": functions,
  "FUNC.QUADRATIC": functions,
  "FUNC.EXPONENTIAL": functions,
  "ALG.RADICAL_EQUATIONS": equations,
  "ALG.RATIONAL_EQUATIONS": equations,
  "FUNC.POLYNOMIAL": functions,
  "ALG.NONLINEAR_SYSTEMS": equations,
};

function shifts(n) {
  const k = n + 1;
  return [
    question("FUNC.RATIONAL", "Locate a vertical asymptote",
      `Which line is the vertical asymptote of $y=\\frac{3}{x-${n}}+${k}$?`,
      `$x=${n}$`,
      `The denominator approaches zero as $x$ approaches $${n}$. The numerator stays at 3, so the graph has a vertical asymptote at $x=${n}$.`,
      [`$x=-${n}$`, `$y=${k}$`, `$x=${k}$`]),
    question("FUNC.TRANSFORMATIONS", "Read a horizontal shift",
      `Which translation takes the graph of $f(x)=1/x$ to the graph of $g(x)=1/(x+${n})$?`,
      `${n} units left`,
      `The new denominator equals zero at $x=-${n}$. The vertical asymptote and both branches move ${n} units left.`,
      [`${n} units right`, `${n} units up`, `${n} units down`]),
    {
      ...question("FUNC.TRANSFORMATIONS", "Read a vertical shift from a graph",
        "The graph shows $y=1/x+k$. What is the value of $k$?",
        String(-n),
        `As $x$ increases, $1/x$ approaches zero. The right branch approaches $y=-${n}$, so $k=-${n}$.`,
        [String(n), "0", String(1-n)]),
      graphExpressions: [`y=1/x-${n}`],
    },
    question("FUNC.RATIONAL", "Recover a reciprocal scale factor",
      `The graph of $y=\\frac{a}{x-${n}}+${k}$ passes through $(${n+2},${k+n})$. What is $a$?`,
      String(2*n),
      `Substitute the point to get $${k+n}=a/2+${k}$. Subtracting $${k}$ gives $${n}=a/2$, so $a=${2*n}$.`),
    question("FUNC.RATIONAL", "Keep both excluded inputs after cancellation",
      `For $f(x)=\\frac{x-${n}}{x^2-${n*n}}$, which list contains all and only the real inputs where $f$ is undefined?`,
      `$-${n}$ and $${n}$`,
      `The original denominator factors as $(x-${n})(x+${n})$. Canceling leaves a hole at $x=${n}$ and a vertical asymptote at $x=-${n}$. Both inputs remain excluded.`,
      [`$-${n}$ only`, `$${n}$ only`, `$-${n*n}$ and $${n*n}$`]),
  ];
}

function inputs(n) {
  const r = n + 1;
  const root = 2*n+1;
  return [
    question("FUNC.QUADRATIC", "Find both inputs for a square",
      `If $f(x)=(x-1)^2$, which two inputs give $f(x)=${n*n}$?`,
      `$${1-n}$ and $${1+n}$`,
      `The quantity $x-1$ can equal $${n}$ or $-${n}$. Add 1 to both possibilities to get $${1+n}$ or $${1-n}$.`,
      [`$-${n}$ and $${n}$`, `$${-1-n}$ and $${n-1}$`, `$${1-n*n}$ and $${1+n*n}$`]),
    question("FUNC.EXPONENTIAL", "Find an exponential input",
      `For $g(x)=2^x$, what value of $x$ gives $g(x)=${2**r}$?`,
      String(r),
      `Write the output as a power of 2. Since $${2**r}=2^{${r}}$, the input is $${r}$.`,
      [String(n), String(2**n), String(-r)]),
    question("ALG.RADICAL_EQUATIONS", "Check the range before squaring",
      `If $h(x)=\\sqrt{x+${n}}$, which real input gives $h(x)=-${r}$?`,
      "No real input",
      `A principal square root is always nonnegative. Squaring would suggest $x=${r*r-n}$, but this gives $${r}$ instead of $-${r}$.`,
      [String(r*r-n), String(-n), String(r*r+n)]),
    question("ALG.RATIONAL_EQUATIONS", "Find a permitted rational input",
      `For $f(x)=\\frac{x+${r}}{x-${n}}$, what value of $x$ gives $f(x)=2$?`,
      String(2*n+r),
      `Exclude $x=${n}$ first. Multiply by $x-${n}$ to obtain $x+${r}=2x-${2*n}$. This gives $x=${2*n+r}$, which is allowed and gives $${2*n+2*r}/${n+r}=2$.`),
    question("FUNC.POLYNOMIAL", "Count a repeated input once",
      `Let $p(x)=(x-${n})^2(x+${root})+5$. What is the sum of all distinct real inputs for which $p(x)=5$?`,
      String(n-root),
      `Subtract 5. The product is zero at $x=${n}$ and $x=-${root}$. The squared factor gives one distinct input. The sum is $${n}-${root}=${n-root}$.`,
      [String(2*n-root), String(n+root), String(-root)]),
  ];
}

function systems(n) {
  const skill = "ALG.NONLINEAR_SYSTEMS";
  const r = n + 1;
  return [
    question(skill, "Intersect a line with a circle",
      `The line $y=${3*n}$ intersects the circle $x^2+y^2=${25*n*n}$. What is the positive $x$-coordinate of an intersection?`,
      String(4*n),
      `Substitute $y=${3*n}$. Then $x^2=${25*n*n}-${9*n*n}=${16*n*n}$, so the positive value is $${4*n}$.`,
      [String(3*n), String(5*n), String(16*n*n)]),
    question(skill, "Match two quadratic outputs",
      `At both intersections of $y=x^2$ and $y=${2*n*n}-x^2$, what is the value of $y$?`,
      String(n*n),
      `Set the outputs equal. Then $2x^2=${2*n*n}$, so $x^2=${n*n}$. Both inputs $\\pm${n}$ give $y=${n*n}$.`,
      [String(n), String(2*n*n), String(-n*n)]),
    "20261213G-M2-2", // Find the distance between intersections on a V-shaped graph.
    question(skill, "Find the upper tangent to a circle",
      `The line $y=k$ touches $x^2+(y-${n})^2=${r*r}$ at exactly one point above the circle's center. What is $k$?`,
      String(n+r),
      `The center is $(0,${n})$ and the radius is $${r}$. The top point lies one radius above the center, so $k=${n}+${r}=${n+r}$.`,
      [String(n-r), String(n), String(r)]),
    question(skill, "Reject an intersection introduced by squaring",
      `Which point satisfies both $y=\\sqrt{x+${n*(n-1)}}$ and $y=x$?`,
      `$(${n},${n})$`,
      `Substitution requires $x\\ge 0$. Squaring gives $x^2-x-${n*(n-1)}=(x-${n})(x+${n-1})=0$. Discard $${1-n}$ because the radical cannot be negative. At $x=${n}$ both equations give $y=${n}$.`,
      [`$(${1-n},${1-n})$`, `$(${1-n},${n-1})$`, `$(${n},-${n})$`]),
  ];
}

export function nonlinearBatches() {
  return objectiveBatches("ADVANCED_MATH", skills, [
    ["B10", "Transforming rational functions", shifts],
    ["B11", "Finding inputs from outputs", inputs],
    ["B12", "Systems beyond lines and parabolas", systems],
  ]);
}
