import { question } from "./question.mjs";
import { objectiveBatches } from "./objective-batches.mjs";

const zeros = "ALG.POLYNOMIAL_ZEROS";
const rational = "ALG.RATIONAL_EQUATIONS";
const powers = "ALG.RATIONAL_EXPONENTS";
const features = "FUNC.GRAPH_FEATURES";
const distance = "GEO.PYTHAGOREAN";
const independent = "PROB.INDEPENDENCE";
const equations = "Nonlinear equations in one variable and systems of equations in two variables";

const math = text => "$" + text + "$";
function item(skill, topic, prompt, answer, explanation, alternatives = [], graphExpressions) {
  const q = question(skill, topic, prompt, String(answer), explanation, alternatives.map(String));
  return graphExpressions ? { ...q, graphExpressions } : q;
}

function polynomialZeros(n) {
  const r = n+3;
  const remainder = n*n - 3*n + 7;
  const k = n*n + n;
  return [
    item(zeros, "Turn a zero into a factor",
      `For a polynomial $p$, $p(-${n})=0$ and $p(${n})=5$. Which expression must be a factor of $p(x)$?`,
      math(`x+${n}`), `A zero at $-${n}$ gives the factor $x-(-${n})=x+${n}$. The output 5 at $${n}$ is not a zero.`,
      [`x-${n}`, "x+5", "x-5"].map(math)),
    item(zeros, "Read the noninteger zero",
      `What is the positive solution of $(2x-${2*n+1})(x+${r})=0$?`, n+0.5,
      `Set each factor equal to zero. The first gives $x=${2*n+1}/2=${n+0.5}$ and the second gives $x=-${r}$. Only the first is positive.`,
      [2*n+1, -n-0.5, -r]),
    item(zeros, "Find a remainder without long division",
      `What is the remainder when $x^2-3x+7$ is divided by $x-${n}$?`, remainder,
      `In $p(x)=(x-${n})q(x)+R$, substituting $${n}$ removes the product. The remainder is $${n}^2-3(${n})+7=${remainder}$.`),
    item(zeros, "Recover a coefficient from divisibility",
      `If $x+${n}$ is a factor of $x^3+kx+${n*k}$, what is the value of $k$?`, n,
      `Substitute $-${n}$ to get $-${n**3}-${n}k+${n*k}=0$. Therefore $${n}k=${n*n}$, so $k=${n}$.`,
      [-n, k, -k]),
    item(zeros, "Count each distinct zero once",
      `What is the sum of all distinct real solutions of $(x-${r})^2(x^2-${n*n})=0$?`, r,
      `The squared factor gives one distinct solution, $${r}$. The other factor gives $${n}$ and $-${n}$, which cancel in the sum.`,
      [2*r, r+n, r-n]),
  ];
}

function rationalEquations(n) {
  const w = n+1;
  const a = n+4;
  return [
    item(rational, "Find the restriction before cross multiplication",
      `Before solving $\\frac{x+1}{2x+${2*n}}=3$, which value must be excluded?`, -n,
      `The denominator cannot be zero. Solving $2x+${2*n}=0$ gives $x=-${n}$, so this value is excluded.`,
      [n, -2*n, -1]),
    item(rational, "Isolate a reciprocal",
      `If $\\frac{${3*w}}{x+2}=3$, what is $x$?`, w-2,
      `The denominator must equal $${3*w}/3=${w}$. Subtract 2 to get $x=${w-2}$, which keeps the denominator nonzero.`,
      [w, w+2, -2]),
    item(rational, "Reject an apparent solution",
      `How many real solutions does $\\frac{x^2-${n*n}}{x-${n}}=${2*n}$ have?`, "None",
      `For $x\\ne ${n}$ the left side simplifies to $x+${n}$. Setting it equal to $${2*n}$ gives only $x=${n}$, which is excluded.`,
      ["One", "Two", "Infinitely many"]),
    item(rational, "Combine two work rates",
      `Two pumps working together fill a tank in ${n} hours. One pump alone takes ${3*n} hours. Each pump runs at a constant rate. How many hours would the other pump take alone?`,
      1.5*n, `Subtract rates in tanks per hour. The second pump fills $1/${n}-1/${3*n}=2/${3*n}$ of the tank each hour. One tank takes $${3*n}/2=${1.5*n}$ hours.`),
    item(rational, "Find both solutions after clearing a denominator",
      `The equation $x+\\frac{${n*a}}{x}=${n+a}$ has two real solutions. What is the larger solution?`, a,
      `Because $x\\ne0$, multiply by $x$. The result factors as $(x-${n})(x-${a})=0$. Both roots are allowed, and $${a}$ is larger.`,
      [n,n+a,n*a]),
  ];
}

function rationalExponents(n) {
  const b = n+1;
  return [
    item(powers, "Evaluate a fractional power",
      `What is the value of $${b**3}^{2/3}$?`, b*b,
      `Take the cube root first to obtain $${b}$. Square it to get $${b*b}$.`, [b, b**3, b**6]),
    item(powers, "Interpret a negative fractional exponent",
      `Which number equals $${n*n}^{-1/2}$?`, math(`1/${n}`),
      `The square root of $${n*n}$ is $${n}$. The negative exponent takes its reciprocal, $1/${n}$.`,
      [`-${n}`, `-1/${n}`, `1/${n*n}`].map(math)),
    item(powers, "Combine unlike fractional exponents",
      `If $x^{${n}/3}\\sqrt{x}=x^{k/6}$ for every positive $x$, what is $k$?`, 2*n+3,
      `Add the exponents. Writing both with denominator 6 gives $${2*n}/6+3/6=${2*n+3}/6$. Thus $k=${2*n+3}$.`),
    item(powers, "Simplify a power of a power",
      `For $a>0$, which expression is equivalent to $(a^{${2*n}/3})^{3/2}$?`, math(`a^{${n}}`),
      `Multiply the exponents to get $(${2*n}/3)(3/2)=${n}$.`,
      [`a^{${2*n}}`, `a^{${n+1}}`, `a^{1/${n}}`].map(math)),
    item(powers, "Change the base before dividing powers",
      `If $\\frac{(x^4)^{${b}/2}}{\\sqrt[3]{x^3}}=x^k$ for every positive $x$, what is $k$?`, 2*b-1,
      `The numerator is $x^{${2*b}}$ and the denominator is $x$. Subtracting exponents gives $k=${2*b}-1=${2*b-1}$.`,
      [2*b,2*b+1,b-1]),
  ];
}

function graphFeatures(n) {
  const h = n+1;
  const r = n-1;
  return [
    item(features, "Read the initial value of a curve",
      `The graph shows $y=x^2-${n}$. What is the $y$-coordinate of its intersection with the vertical axis?`,
      -n, `Every point on the vertical axis has $x=0$. The graph meets it at $(0,-${n})$.`,
      [0,n,n*n], [`y=x^2-${n}`]),
    item(features, "Distinguish the time of a peak from its height",
      `A toy's height in meters after $t$ seconds is $${h}-0.5(t-${r})^2$. The graph uses $x$ for time. At what time in seconds does the toy reach its greatest height?`,
      r, `The peak is $(${r},${h})$. Its first coordinate is the time, ${r} ${r === 1 ? "second" : "seconds"}. Its second coordinate gives the height in meters.`,
      [h, -r, 0], [`y=${h}-0.5(x-${r})^2`]),
    item(features, "Locate a line of symmetry",
      `The graph of $y=(x+2)(x-${2*n})$ is a parabola. Its axis of symmetry is $x=k$. What is $k$?`,
      r, `The zeros are $-2$ and $${2*n}$. Their midpoint is $(-2+${2*n})/2=${r}$. The axis is the vertical line $x=${r}$.`),
    item(features, "Identify where a curve is decreasing",
      `For the plotted function $y=(x-${n})^2-1$, on which interval does the output decrease as the input increases throughout the interval?`,
      math(`${n-2}<x<${n}`),
      `The minimum occurs at $x=${n}$. The graph falls up to that input and rises after it. Only the interval from ${n-2} to ${n} stays on the falling side.`,
      [`${n}<x<${n+2}`, `${n-1}<x<${n+1}`, `${n+1}<x<${n+3}`].map(math), [`y=(x-${n})^2-1`]),
    item(features, "Restrict a graph to the model's domain",
      `A model uses $y=(x-${h})^2+${n}$ only for $0\\le x\\le ${n-1}$. What is the minimum output in that interval?`,
      n+4, `The turning point at $x=${h}$ lies outside the interval. The graph falls across the allowed inputs, so the minimum is at $x=${n-1}$. There $y=(-2)^2+${n}=${n+4}$.`,
      [n,h*h+n,n+2], [`y=(x-${h})^2+${n}`]),
  ];
}

function rightTriangles(n) {
  const a = 3*n, b = 4*n, c = 5*n;
  const m = n+1;
  return [
    item(distance, "Find the diagonal of a rectangle",
      `A rectangular sign is ${a} inches wide and ${b} inches tall. What is its diagonal length in inches?`,
      c, `A diagonal is the hypotenuse of a right triangle with legs ${a} and ${b}. Its length is $\\sqrt{${a*a}+${b*b}}=${c}$ inches.`,
      [a+b, b-a, c*c]),
    item(distance, "Test the converse of the Pythagorean theorem",
      `A triangle has sides of length ${5*n}, ${12*n} and $s$, where $s$ is the longest side. Which value of $s$ makes the triangle a right triangle?`,
      13*n, `The longest side must satisfy $s^2=${5*n}^2+${12*n}^2=${169*n*n}$. Only $${13*n}$ is positive and has this square.`,
      [12*n+1,14*n,15*n]),
    item(distance, "Find a missing coordinate from distance",
      `Points $A=(-2,1)$ and $B=(x,${b+1})$ are ${c} units apart. If $x>-2$, what is $x$?`,
      a-2, `The vertical change is ${b}. The horizontal distance is $\\sqrt{${c*c}-${b*b}}=${a}$. Move ${a} units right from $-2$ to reach $x=${a-2}$.`),
    item(distance, "Use half a chord as a triangle leg",
      `A circle has radius ${5*m}. A chord of length ${6*m} has midpoint $M$. How far is $M$ from the center?`,
      4*m, `The line from the center to the midpoint is perpendicular to the chord. Half the chord is ${3*m}, so the distance is $\\sqrt{${5*m}^2-${3*m}^2}=${4*m}$.`,
      [3*m, 2*m, 5*m]),
    item(distance, "Find a diagonal through a rectangular box",
      `A rectangular box measures ${2*n} by ${3*n} by ${6*n} centimeters. How many centimeters long is a straight segment joining opposite corners through the center of the box?`,
      7*n, `The squared base diagonal is $${2*n}^2+${3*n}^2=${13*n*n}$. Add the squared height, $${36*n*n}$, to get the squared space diagonal. Its length is $\\sqrt{${49*n*n}}=${7*n}$ centimeters.`,
      [6*n,9*n,11*n]),
  ];
}

function independence(n) {
  const p = n*10;
  const both = p/2;
  const size = 10*n;
  const rate = (n+1)/10;
  const surveyChoices = [
    "No, the tennis rate is lower among chess players.",
    "Yes, the tennis rates are equal.",
    "No, the tennis rate is higher among chess players.",
    "Yes, some students play both.",
  ];
  return [
    item(independent, "Multiply independent probabilities",
      `Two independent spinners land on blue with probabilities $0.${n}$ and $0.5$, respectively. What is the probability that both land on blue?`,
      both/100, `Multiply the probabilities of independent events. Half of $0.${n}$ is $${both/100}$.`,
      [(p+50)/100,n/10,(50-p)/200]),
    item(independent, "Interpret a conditional probability",
      `Events $A$ and $B$ are independent, $P(A)=0.${n}$ and $P(B)=0.7$. What is $P(A\\mid B)$?`,
      n/10, `Knowing that $B$ occurred leaves the probability of $A$ unchanged. It is still $0.${n}$.`,
      [0.7,7*n/100, (7-n)/10]),
    item(independent, "Check independence in a survey",
      `Of 100 students, ${size} play chess and 40 play tennis. Of the chess players, ${n*(n+1)} play tennis. A student is chosen at random. Are playing chess and playing tennis independent events?`,
      surveyChoices[n-2],
      `Among chess players the tennis rate is $${n*(n+1)}/${size}=${rate}$. In the whole group it is $40/100=0.4$. ${n===3 ? "The rates match, so the events are independent." : "Knowing that a student plays chess changes the tennis probability."}`,
      surveyChoices.filter((_,i) => i !== n-2)),
    item(independent, "Recover a missing probability from an overlap",
      `Independent events $A$ and $B$ satisfy $P(A)=0.5$ and $P(A\\text{ and }B)=${both/100}$. What is $P(B)$?`,
      n/10, `The overlap is $P(A)P(B)$. Divide $${both/100}$ by $0.5$ to get $P(B)=0.${n}$.`),
    item(independent, "Use the complement of two failures",
      `A player makes each free throw with probability $0.${n}$. The outcomes are independent. What is the probability of making at least one of two throws?`,
      (100-(10-n)**2)/100,
      `Both shots miss with probability $(1-0.${n})^2=${(10-n)**2/100}$. Subtract this from 1 to get $${(100-(10-n)**2)/100}$.`,
      [n*n/100, 2*n/10, (10-n)**2/100]),
  ];
}

export function varietyBatches() {
  return [
    ...objectiveBatches("ADVANCED_MATH", {
      [zeros]: equations, [rational]: equations,
      [powers]: "Equivalent expressions", [features]: "Nonlinear functions",
    }, [
      ["V1", "Factors and remainders", polynomialZeros],
      ["V2", "Rational equations and excluded values", rationalEquations],
      ["V3", "Fractional and negative powers", rationalExponents],
      ["V4", "Reading features of graphs", graphFeatures],
    ]),
    ...objectiveBatches("GEOMETRY_TRIGONOMETRY", { [distance]: "Lines, angles, and triangles" },
      [["V5", "Pythagorean distances", rightTriangles]]),
    ...objectiveBatches("PROBLEM_SOLVING_DATA_ANALYSIS", { [independent]: "Probability and conditional probability" },
      [["V6", "Testing and using independence", independence]]),
  ];
}
