import { question as q } from "./question.mjs";

export const algebra = {
  oneVariable(n) {
    const eq = "ALG.LINEAR_EQ_1VAR",
      model = "ALG.LINEAR_EQ_CONTEXT";
    return [
      q(
        eq,
        "Solve after a shift",
        `If $3(x-${n})=${6 * n + 3}$, what is $x$?`,
        3 * n + 1,
        `Divide by 3 to get $x-${n}=${2 * n + 1}$. Add ${n}.`,
        [2 * n + 1, n + 1, 6 * n + 3],
      ),
      q(
        model,
        "Find the fixed charge",
        `A workshop charges a fixed materials fee plus ${n + 2} dollars per hour. Four hours cost ${7 * n + 8} dollars. What is the materials fee in dollars?`,
        3 * n,
        `Four hours account for ${4 * (n + 2)} dollars. Subtract that from ${7 * n + 8}.`,
        [7 * n + 8, 4 * n + 8, 3 * n + 2],
      ),
      q(
        eq,
        "Variables on both sides",
        `If $${n + 3}x+${n}=${n + 1}x+${5 * n}$, what is $x$?`,
        2 * n,
        `Subtract $${n + 1}x$ and then ${n} from both sides to obtain $2x=${4 * n}$.`,
      ),
      q(
        model,
        "Compare two plans",
        `One studio charges ${6 * n + 4} dollars up front and 3 dollars per visit. Another charges 4 dollars up front and 9 dollars per visit. For how many visits are the total costs equal?`,
        n,
        `The first plan costs ${6 * n} dollars more up front but saves 6 dollars per visit. Divide the difference by 6.`,
      ),
      q(
        eq,
        "Identity parameter",
        `For which value of $k$ does $${n}(2x+3)-k=${2 * n}x-${n + 4}$ hold for every real $x$?`,
        4 * n + 4,
        `The variable terms match. For the constants to agree, $${3 * n}-k=-${n + 4}$.`,
      ),
      q(
        eq,
        "Recover a related expression",
        `If $(x-${n})/3+(x+${n})/2=${n}$, what is $10x$?`,
        10 * n,
        `Multiply by 6: $2(x-${n})+3(x+${n})=${6 * n}$. Thus $5x=${5 * n}$ and $10x=${10 * n}$.`,
      ),
    ];
  },

  twoVariables(n) {
    const skill = "ALG.LINEAR_EQ_2VAR";
    return [
      q(
        skill,
        "Read a coordinate",
        `The point $(2,b)$ lies on $${n}x+y=${5 * n + 1}$. Find $b$.`,
        3 * n + 1,
        `With $x=2$, subtract ${2 * n} from ${5 * n + 1}.`,
      ),
      q(
        skill,
        "Find a horizontal intercept",
        `The line $4x+3y=${12 * n}$ crosses the horizontal axis at $(a,0)$. Find $a$.`,
        3 * n,
        `On that axis $y=0$, so $4a=${12 * n}$.`,
        [4 * n, 12 * n, -3 * n],
      ),
      q(
        skill,
        "Slope in standard form",
        `A line is given by $${2 * n}x-2y=7$. How much does $y$ increase when $x$ increases by 3?`,
        3 * n,
        `Solving for $y$ gives slope ${n}. Multiply that slope by the horizontal change of 3.`,
      ),
      q(
        skill,
        "Write a line through a point",
        `A line of slope $-${n}$ passes through $(3,${n + 2})$. What is its vertical intercept?`,
        4 * n + 2,
        `Use $y=-${n}x+b$ at the given point: $b=${n + 2}+${3 * n}$.`,
        [2 - 2 * n, n + 2, 4 * n - 2],
      ),
      q(
        skill,
        "Perpendicular slope condition",
        `The line $kx+4y=1$ is perpendicular to $y=x/${n}+3$. What is $k$?`,
        4 * n,
        `The needed slope is $-${n}$. The first line has slope $-k/4$, so $k=${4 * n}$.`,
      ),
      q(
        skill,
        "Recover standard form from two points",
        `Both $(1,${n + 3})$ and $(4,${4 * n + 3})$ satisfy $ax+by=6$. What is $a$?`,
        -2 * n,
        `The line has slope ${n} and vertical intercept 3, so $y=${n}x+3$. Multiplying by 2 and rearranging gives $-${2 * n}x+2y=6$.`,
      ),
    ];
  },

  linearFunctions(n) {
    const skill = "FUNC.LINEAR";
    return [
      q(
        skill,
        "Evaluate a rule",
        `For $g(t)=${n + 1}t+${n}$, find $g(3)$.`,
        4 * n + 3,
        `Substitute 3 to obtain $3(${n + 1})+${n}$.`,
        [3 * n + 3, 4 * n + 4, 3 * n],
      ),
      q(
        "FUNC.RATE_CHANGE",
        "Interpret a constant rate",
        `A tank holds ${9 * n} liters at noon and ${5 * n} liters two hours later. It drains at a constant rate. How many liters leave per hour?`,
        2 * n,
        `The loss over two hours is ${4 * n} liters. Divide by 2.`,
      ),
      q(
        skill,
        "Invert a linear model",
        `A machine's reading is $R(t)=${7 * n + 1}-3t$. After how many minutes does the reading reach ${n + 1}?`,
        2 * n,
        `The reading must fall by ${6 * n}. At 3 units per minute that takes ${2 * n} minutes.`,
      ),
      q(
        skill,
        "Extend from two values",
        `A linear function has $f(2)=${n + 1}$ and $f(5)=${4 * n + 1}$. Find $f(9)$.`,
        8 * n + 1,
        `Its rate of change is ${3 * n} divided by 3, or ${n}. Four more input units add ${4 * n} to $f(5)$.`,
        [4 * n + 1, 7 * n + 1, 9 * n + 1],
      ),
      q(
        skill,
        "Shift a linear function",
        `For $f(x)=${n}x+4$, $g(x)=f(x-3)+2$. What is $g(0)$?`,
        6 - 3 * n,
        `Evaluate $f(-3)+2=-3(${n})+4+2$.`,
      ),
      q(
        skill,
        "Recover a rate from composition",
        `A linear function $f$ satisfies $f(0)=2$ and $f(f(0))=${2 * n + 2}$. Find $f(${n})$.`,
        n * n + 2,
        `Since $f(2)=${2 * n + 2}$, the slope is $(${2 * n + 2}-2)/2=${n}$. Use $f(x)=${n}x+2$.`,
      ),
    ];
  },

  systems(n) {
    const eq = "ALG.SYSTEMS_LINEAR",
      model = "ALG.SYSTEMS_CONTEXT";
    return [
      q(
        eq,
        "Eliminate opposite terms",
        `If $x+y=${4 * n + 2}$ and $x-y=${2 * n}$, find $x$.`,
        3 * n + 1,
        `Adding the equations gives $2x=${6 * n + 2}$.`,
        [6 * n + 2, n + 1, 2 * n],
      ),
      q(
        eq,
        "Substitute a known relationship",
        `If $v=2u+1$ and $u+v=${3 * n + 1}$, what is $v$?`,
        2 * n + 1,
        `Substitute for $v$ to get $3u+1=${3 * n + 1}$. Thus $u=${n}$ and $v=${2 * n + 1}$.`,
      ),
      q(
        model,
        "Ticket totals",
        `A club sells ${3 * n} tickets. Standard tickets cost 8 dollars and student tickets cost 5 dollars. Revenue is ${18 * n} dollars. How many standard tickets were sold?`,
        n,
        `At 5 dollars each revenue would be ${15 * n} dollars. Each standard ticket adds 3 dollars, so the extra ${3 * n} dollars corresponds to ${n} tickets.`,
        [2 * n, 3 * n, 3 * n + 1],
      ),
      q(
        eq,
        "A combination of variables",
        `The equations $2x+y=${5 * n}$ and $x+2y=${7 * n}$ hold. Find $x+y$.`,
        4 * n,
        `Add to get $3x+3y=${12 * n}$, then divide by 3.`,
      ),
      q(
        eq,
        "Parallel constraints",
        `For which $k$ is the system $${n}x+3y=4$, $kx+9y=13$ inconsistent?`,
        3 * n,
        `Tripling the first equation gives coefficients ${3 * n} and 9 with constant 12. Using the same coefficients and constant 13 makes the lines parallel and distinct.`,
      ),
      q(
        model,
        "Mixture concentrations",
        `A lab mixes 10% and 40% salt solutions to make ${3 * n} liters of a 30% solution. Assuming volumes add, how many liters of the 40% solution are used?`,
        2 * n,
        `If $h$ liters are stronger, $0.4h+0.1(${3 * n}-h)=0.3(${3 * n})$. Subtract the weaker contribution and divide by 0.3 to get $h=${2 * n}$.`,
      ),
    ];
  },

  inequalities(n) {
    const s = "ALG.LINEAR_INEQUALITIES";
    return [
      q(
        s,
        "A minimum integer",
        `What is the smallest integer $m$ for which $4m+1>${8 * n + 1}$?`,
        2 * n + 1,
        `The inequality simplifies to $m>${2 * n}$. Take the next integer.`,
        [2 * n, 2 * n - 1, 2 * n + 2],
      ),
      q(
        s,
        "A spending limit",
        `A group has ${7 * n + 9} dollars. After paying a 7-dollar fee, it buys packs costing 7 dollars each. What is the most packs it can buy?`,
        n,
        `After the fee it has ${7 * n + 2} dollars, enough for ${n} full packs with 2 dollars left.`,
      ),
      q(
        s,
        "Reverse an inequality",
        `Which inequality is equivalent to $${n + 1}-3x\\ge ${4 * n + 1}$?`,
        `$x\\le -${n}$`,
        `Subtract ${n + 1} and divide by $-3$, reversing the sign.`,
        [`$x\\ge -${n}$`, `$x\\le ${n}$`, `$x\\ge ${n}$`],
      ),
      q(
        s,
        "Count a feasible interval",
        `How many integers $x$ satisfy $${n}<2x\\le ${5 * n + 2}$?`,
        Math.floor((5 * n + 2) / 2) - Math.floor(n / 2),
        `The integers run from ${Math.floor(n / 2) + 1} through ${Math.floor((5 * n + 2) / 2)} inclusive. Subtract the endpoints and add 1.`,
      ),
      q(
        s,
        "Two simultaneous resource limits",
        `A theater sells adult tickets $a$ and youth tickets $y$ subject to $a+y\\le ${4 * n + 2}$ and $2a+y\\le ${6 * n}$. If $y=${2 * n + 2}$, what is the largest possible $a$?`,
        2 * n - 1,
        `The first constraint gives $a\\le ${2 * n}$. The second gives $2a\\le ${4 * n - 2}$, so the tighter upper bound is ${2 * n - 1}.`,
        [2 * n, 2 * n + 1, 4 * n - 2],
      ),
      q(
        s,
        "Bounds on a transformed variable",
        `If $-${n + 1}\\le 2x-3<${3 * n + 2}$, what is the greatest possible integer value of $4x-6$?`,
        6 * n + 3,
        `Doubling the interval gives $-${2 * n + 2}\\le 4x-6<${6 * n + 4}$. The greatest allowed integer is one below the upper endpoint.`,
      ),
    ];
  },
};
