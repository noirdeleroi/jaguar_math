import { question } from "./question.mjs";

function term(n) {
  return n === 0 ? "" : n > 0 ? `+${n}` : String(n);
}

function graph(
  skill,
  topic,
  expressions,
  task,
  answer,
  explanation,
  distractors = [],
  collection = null,
) {
  const plots = expressions.map(
    (expr) =>
      "$" +
      expr
        .replace(">=", "\\ge ")
        .replace("<=", "\\le ")
        .replace(/abs\(([^)]+)\)/, "|$1|") +
      "$",
  );
  const prompt = `Graph ${plots.join(" and ")}. ${task}`;
  return {
    ...question(
      skill,
      topic,
      prompt,
      answer,
      explanation,
      distractors,
      collection,
    ),
    graphExpressions: expressions,
  };
}

export const graphingFamilies = {
  A1(n) {
    const k = n - 7;
    const skill = "ALG.LINEAR_EQ_1VAR";
    return [
      graph(
        skill,
        "Solve using a zero",
        [`y=2x${term(-n)}`],
        "For which value of $x$ is the expression on the right equal to zero?",
        n / 2,
        `Read the horizontal coordinate where the line crosses the x-axis. Setting $2x-${n}=0$ gives $x=${n / 2}$.`,
        [n, -n / 2, 2 * n],
      ),
      graph(
        skill,
        "Match two expressions",
        [`y=2x${term(1 - 2 * k)}`, `y=-x${term(1 + k)}`],
        "At what input do the two expressions have equal values?",
        k,
        `The two lines meet at $(${k},1)$. Equating their outputs and collecting terms gives $3x=${3 * k}$, so the input is $${k}$.`,
      ),
      graph(
        skill,
        "Solve for a related expression",
        [`y=0.5(x+${n})`, "y=3"],
        "If $r$ is the input where the graphs meet, what is $3r-2$?",
        3 * (6 - n) - 2,
        `The crossing has height 3. Double both sides to get $r+${n}=6$, so $r=${6 - n}$. Substitute that input into $3r-2$ to get $${3 * (6 - n) - 2}$.`,
      ),
    ];
  },
  A2(n) {
    const skill = "ALG.LINEAR_EQ_2VAR";
    return [
      graph(
        skill,
        "Slope from a graph",
        [`y=${n / 2}x-3`],
        "How far does the line rise when $x$ increases by 2?",
        n,
        `Start at $(0,-3)$ and move right to $(2,${n - 3})$. The rise is twice the slope, $2(${n / 2})=${n}$.`,
        [n / 2, -n, 2 * n],
      ),
      graph(
        skill,
        "Read the vertical intercept",
        [`3x+2y=${n}`],
        "What is the y-coordinate of the point where this line meets the y-axis?",
        n / 2,
        `At the vertical axis, $x=0$, so $2y=${n}$. The point is $(0,${n / 2})$.`,
      ),
      graph(
        skill,
        "Intercept triangle",
        [`y=-2x+${n / 2}`],
        "What is the area of the triangle formed by the line and the coordinate axes?",
        (n * n) / 16,
        `Read the intercepts $(${n / 4},0)$ and $(0,${n / 2})$. The triangle has base $${n / 4}$ and height $${n / 2}$. Half their product is $${(n * n) / 16}$.`,
      ),
    ];
  },
  A3(n) {
    const k = n - 7;
    return [
      graph(
        "FUNC.LINEAR",
        "Evaluate a function",
        [`y=0.5x${term(k)}`, "x=4"],
        "The sloping line models temperature in degrees Celsius after $x$ hours. What temperature does it predict after 4 hours?",
        k + 2,
        `Find the height where the vertical line cuts the model. Substituting 4 gives $0.5(4)${term(k)}=${k + 2}$ degrees Celsius.`,
      ),
      graph(
        "FUNC.RATE_CHANGE",
        "Change over an interval",
        [`y=8-${n / 4}x`],
        "A tank holds $y$ liters after $x$ minutes. How many liters leave the tank between minute 1 and minute 2?",
        n / 4,
        `At $x=1$ the graph reads $${8 - n / 4}$ liters. At $x=2$ it reads $${8 - n / 2}$ liters. Subtract the later amount from the earlier one to get $${n / 4}$ liters.`,
        [n / 2, n, -n / 4],
      ),
      graph(
        "FUNC.LINEAR",
        "Whole units under a budget",
        [`y=1.5x+${n / 2}`, "y=9"],
        "A rental costs $y$ dollars for $x$ whole hours. What is the greatest number of whole hours that fits a 9-dollar budget?",
        Math.floor((18 - n) / 3),
        `Use the last integer input at or below the horizontal budget line. Multiplying the cost inequality by 2 gives $3x\\le ${18 - n}$. The greatest allowed integer is $${Math.floor((18 - n) / 3)}$.`,
      ),
    ];
  },
  A4(n) {
    const k = n - 7;
    const skill = "ALG.SYSTEMS_LINEAR";
    return [
      graph(
        skill,
        "Intersection of lines",
        [`y=x${term(2 - k)}`, `y=-x${term(2 + k)}`],
        "What is the x-coordinate of the solution to this system?",
        k,
        `Read the crossing at $(${k},2)$. Equating the two formulas gives $2x=${2 * k}$, so $x=${k}$.`,
      ),
      graph(
        skill,
        "Standard form system",
        [`x+y=${n}`, "y=x-1"],
        "What is the y-coordinate of the intersection?",
        (n - 1) / 2,
        `The lines meet at $(${(n + 1) / 2},${(n - 1) / 2})$. Substituting $x=y+1$ gives $2y+1=${n}$, so $y=${(n - 1) / 2}$.`,
        [(n + 1) / 2, n, -(n - 1) / 2],
      ),
      graph(
        skill,
        "Combine solution coordinates",
        [`2x+y=${2 * k + 3}`, `x-2y=${k - 6}`],
        "If the lines meet at $(a,b)$, what is $2b-a$?",
        6 - k,
        `The graphs cross at $(${k},3)$. Calculate $2(3)-(${k})=${6 - k}$. You can also reverse the sign of both sides of the second equation.`,
      ),
    ];
  },
  A5(n) {
    const skill = "ALG.LINEAR_INEQUALITIES";
    const k = n - 7;
    return [
      graph(
        skill,
        "Read a shaded region",
        [`y<=-0.5x+${n / 2}`],
        "At $x=2$, what is the greatest allowed value of $y$?",
        n / 2 - 1,
        `The solid edge belongs to the shaded region. At $x=2$ its height is $-0.5(2)+${n / 2}=${n / 2 - 1}$.`,
        [n / 2, n / 2 + 1, -n],
      ),
      graph(
        skill,
        "Overlap of half-planes",
        [`y>=x${term(k)}`, `y<=-x+6`],
        "How many integer values of $y$ satisfy both inequalities at $x=1$?",
        5 - k,
        `Follow the vertical slice at $x=1$. The overlap runs from $${1 + k}$ through 5, including both ends. Count the integers using $5-(${1 + k})+1=${5 - k}$.`,
      ),
      graph(
        skill,
        "Optimize over a region",
        [`y>=2x-4`, `y<=-x+${n}`],
        "What is the greatest integer $x$ for which some point satisfies both inequalities?",
        Math.floor((n + 4) / 3),
        `The overlap ends where the boundary lines meet. The lower edge must stay below or on the upper edge, so $2x-4\\le -x+${n}$. This gives $3x\\le ${n + 4}$, and the greatest integer input is $${Math.floor((n + 4) / 3)}$.`,
      ),
    ];
  },
  M1(n) {
    const skill = "ALG.FACTORING";
    const h = n / 2;
    const k = n - 7;
    return [
      graph(
        skill,
        "Identify a missing factor",
        [`y=x^2${term(1 - h) && term(1 - h) + "x"}-${h}`],
        "The expression factors as $(x+1)(x-a)$. What is $a$?",
        h,
        `The zeros are $-1$ and $${h}$. The factor $x-a$ gives the positive zero, so $a=${h}$.`,
        [-h, n, -n],
        "Quadratics",
      ),
      graph(
        skill,
        "Difference of squares",
        [`y=4x^2-${n * n}`],
        "The expression can be written as $(2x-c)(2x+c)$ for positive $c$. What is $c$?",
        n,
        `The positive intercept is $(${h},0)$. At that point $2x-c=0$, so $c=2(${h})=${n}$. Expanding gives $4x^2-${n * n}$.`,
        [],
        "Quadratics",
      ),
      graph(
        skill,
        "Recover a scale factor",
        [`y=2x^2${k ? term(-4 * k) + "x" : ""}${term(2 * k * k - 8)}`],
        "Write the expression as $a(x-r)(x-s)$, where $r<s$. What is $as$?",
        2 * (k + 2),
        `The horizontal intercepts give $r=${k - 2}$ and $s=${k + 2}$. The leading coefficient is $a=2$, so $as=2(${k + 2})=${2 * (k + 2)}$.`,
        [],
        "Quadratics",
      ),
    ];
  },
  M2(n) {
    const h = n / 2;
    const k = n - 7;
    return [
      graph(
        "ALG.QUADRATIC_SOLVE",
        "Larger quadratic solution",
        [`y=(x${term(-k)})^2-4`],
        "What is the larger solution when the expression on the right equals zero?",
        k + 2,
        `Choose the rightmost x-intercept. The square equals 4 when $x$ is 2 units from $${k}$, so the two roots are $${k - 2}$ and $${k + 2}$.`,
        [k - 2, k, k + 4],
        "Quadratics",
      ),
      graph(
        "ALG.NONLINEAR_SYSTEMS",
        "Two intersections of a V and a line",
        ["y=abs(x-1)", `y=${h}`],
        "What is the distance between the two intersection points?",
        n,
        `The intersections lie on the same horizontal line, $${h}$ units on either side of $x=1$. Their x-coordinates are $${1 - h}$ and $${1 + h}$. Subtract to get $${n}$.`,
      ),
      graph(
        "ALG.NONLINEAR_SYSTEMS",
        "Line and parabola",
        [`y=x^2${term(-h)}x-${h}`, "y=-x"],
        "What is the sum of the y-coordinates of the two intersections?",
        1 - h,
        `The graph shows crossings at $(-1,1)$ and $(${h},${-h})$. Equating the formulas gives $(x+1)(x-${h})=0$. On $y=-x$, the heights add to $1-${h}=${1 - h}$.`,
        [],
        "Quadratics",
      ),
    ];
  },
  M3(n) {
    const k = n - 7;
    const h = n / 2;
    return [
      graph(
        "FUNC.QUADRATIC",
        "Read a maximum",
        [`y=-(x-${h})^2${term(k)}`],
        "What is the maximum value of the function?",
        k,
        `The parabola opens down and its highest point is $(${h},${k})$. The squared term is zero there, so the maximum output is $${k}$.`,
        [k - 1, k + 1, k + 2],
        "Quadratics",
      ),
      graph(
        "FUNC.EXPONENTIAL_MODELING",
        "Doubling time",
        [`y=2^(x-${h})`, "y=4"],
        "The curve models a culture’s mass in grams after $x$ hours. When does the mass reach 4 grams?",
        h + 2,
        `Read the time where the curve crosses the horizontal line. Since $4=2^2$, the exponent must equal 2. Solve $x-${h}=2$ to get $${h + 2}$ hours.`,
      ),
      graph(
        "FUNC.QUADRATIC",
        "Width at a fixed height",
        [`y=8-(x-1)^2`, `y=${8 - (h * h) / 4}`],
        "The parabola models an arch in meters. How wide is the arch at the height marked by the horizontal line?",
        h,
        `At the marked height, $(x-1)^2=${(h * h) / 4}$. The points are $${h / 2}$ meters from the center on each side. The horizontal distance is $${h}$ meters.`,
        [],
        "Quadratics",
      ),
    ];
  },
  D4(n) {
    const skill = "STAT.REGRESSION";
    const h = n / 2;
    const k = n - 7;
    return [
      graph(
        skill,
        "Model prediction",
        [`y=0.5x+${h}`, "x=3"],
        "A line of best fit estimates plant height in centimeters $x$ weeks after planting. What height does the model predict at week 3?",
        h + 1.5,
        `Trace the vertical line to the fitted line. The predicted height is $0.5(3)+${h}=${h + 1.5}$ centimeters.`,
        [h, h + 3, h + 0.5],
      ),
      graph(
        skill,
        "Residual from a graph",
        ["y=0.5x+2", `(4,${4 + k})`],
        "The line is a fitted model and the point is an observation. What is the residual (observed minus predicted)?",
        k,
        `At $x=4$, the line predicts $0.5(4)+2=4$. The point has height $${4 + k}$, so the signed vertical difference is $${4 + k}-4=${k}$.`,
      ),
      graph(
        skill,
        "Compare prediction errors",
        [`y=0.5x+${h}`, "y=x-1"],
        "Two models predict an output for the same input. The observed output at $x=4$ is 8. By how much does the first model reduce the absolute prediction error compared with the second?",
        h - 1,
        `Read the two heights at $x=4$. The predictions are $${2 + h}$ and 3. Their distances from 8 are $${6 - h}$ and 5. Subtract to find the reduction, $5-${6 - h}=${h - 1}$.`,
      ),
    ];
  },
  G4(n) {
    const skill = "GEO.CIRCLE_EQUATIONS";
    const k = n - 7;
    const h = n / 2;
    return [
      graph(
        skill,
        "Rightmost point",
        [`(x${term(-k)})^2+(y+1)^2=9`],
        "What is the greatest x-coordinate on the circle?",
        k + 3,
        `The right edge is one radius to the right of the center $(${k},-1)$. The radius is 3, giving $x=${k + 3}$.`,
        [k, k - 3, k + 9],
      ),
      graph(
        skill,
        "Vertical chord",
        [`(x-1)^2+(y${term(-k)})^2=25`, "x=4"],
        "What is the y-coordinate of the lower intersection?",
        k - 4,
        `The vertical line is 3 units from the center horizontally. The remaining vertical distance is $\\sqrt{25-9}=4$. Move down 4 units from $${k}$ to reach $${k - 4}$.`,
      ),
      graph(
        skill,
        "Common chord of two circles",
        [
          `(x+${h / 2})^2+y^2=${(h / 2) ** 2 + h * h}`,
          `(x-${h / 2})^2+y^2=${(h / 2) ** 2 + h * h}`,
        ],
        "What is the distance between the two intersection points?",
        n,
        `The centers are mirror images across the y-axis, and the radii match. Both intersections lie on $x=0$. Substitution gives $y^2=${(h / 2) ** 2 + h * h}-${(h / 2) ** 2}=${h * h}$. The distance from $(0,-${h})$ to $(0,${h})$ is $${n}$.`,
      ),
    ];
  },
};
