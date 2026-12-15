import type { Chapter } from "./sat-textbook";

export const precalcReadings: Chapter[] = [
  {
    slug: "composition-and-inverses",
    title: "Finding and checking inverse functions",
    skillCode: "FUNC.INVERSE",
    relatedVideoSkills: ["FUNC.COMPOSITION"],
    related: ["composing-functions", "function-notation", "logarithmic-functions"],
    intro: "Find a rule that recovers the original input and verify it by running the two rules in sequence.",
    sections: [
      {
        title: "Which step should you undo first?",
        text: "A machine multiplies an input by 3 and then adds 2. Starting with 4 gives 12 and then 14. To recover 4 from 14, first remove the 2 you just added, then divide by 3. An inverse function does that for every output in the original range.",
        diagram: "undoFunction",
      },
      {
        title: "Follow the input",
        text: "For $f(g(x))$, evaluate the inside function first. Its output must belong to the domain of the outside function. Switching the order can change both the answer and the allowed inputs.",
      },
      {
        title: "Work backward",
        text: "A one-to-one function has one original input for each output in its range. Reverse the operations in reverse order, then check by composing the two functions. For example, $x^2$ sends both 2 and $-2$ to 4. Restricting the input to $x\\ge0$ makes the inverse unambiguous, with $f^{-1}(y)=\\sqrt y$ for $y\\ge0$.",
      },
    ],
    example: {
      title: "Reverse a two-step rule",
      question: "Find the inverse of $f(x)=3x+2$ and check it at 14.",
      steps: [
        "Write $y=3x+2$. Subtract 2 from both sides to get $y-2=3x$.",
        "Divide by 3 to recover $x=(y-2)/3$. The inverse rule is $f^{-1}(y)=(y-2)/3$.",
        "The inverse sends 14 to $(14-2)/3=4$. Run the original rule to check that $f(4)=14$.",
      ],
    },
    moreExamples: [{
      title: "Recover a sensor reading",
      question: "A sensor doubles a reading and adds 7. Write a rule that recovers the reading from its output.",
      steps: [
        "Write $y=2x+7$. Undo the addition first to get $y-7=2x$.",
        "Divide by 2 to obtain $f^{-1}(y)=(y-7)/2$. Substituting $2x+7$ into this rule returns $x$.",
      ],
    }],
    pitfall: "The inverse $f^{-1}(y)$ recovers the input. The reciprocal $1/f(y)$ divides 1 by the output and can give a completely different number.",
    lesson: {
      quick: {
        question: "A machine multiplies by 3 and then adds 2. What is the first step to recover the input?",
        choices: [
          { text: "Divide by 3", feedback: "Remove the last operation before undoing the multiplication." },
          { text: "Add 2", feedback: "Undo addition with subtraction." },
          { text: "Multiply by 3", feedback: "This repeats the first operation." },
          { text: "Subtract 2", correct: true, feedback: "The last step added 2, so undo it first." },
        ],
      },
      review: [
        {
          question: "If $f$ has an inverse and $f(5)=11$, what is $f^{-1}(11)$?",
          choices: [
            { text: "$11$", feedback: "11 is the output you want to trace back." },
            { text: "$1/11$", feedback: "An inverse function recovers the input." },
            { text: "$5$", correct: true, feedback: "The original input that gave 11 was 5." },
            { text: "$6$", feedback: "The difference between the numbers does not give the input." },
          ],
        },
        {
          question: "Which rule undoes $f(x)=x-7$?",
          choices: [
            { text: "Add 7", correct: true, feedback: "Adding back 7 returns the original value." },
            { text: "Subtract 7", feedback: "That repeats the original subtraction." },
            { text: "Divide by 7", feedback: "Division would undo multiplication." },
            { text: "Multiply by 7", feedback: "Multiplication would undo division." },
          ],
        },
        {
          question: "Why does $f(x)=x^2$ need a restricted domain to have an inverse function?",
          choices: [
            { text: "It has no outputs", feedback: "For example, 2 gives 4." },
            { text: "Two inputs can give the same output", correct: true, feedback: "Both 2 and $-2$ give 4. The reverse rule needs a unique answer." },
            { text: "Every output is negative", feedback: "Real squares are nonnegative." },
            { text: "It always returns zero", feedback: "Only zero squares to zero." },
          ],
        },
      ],
      takeaways: [
        "An inverse sends an output back to the input that produced it.",
        "Undo the last operation first.",
        "Check by composing the functions. The result should return the starting value on the appropriate domain.",
      ],
    },
    moreChecks: [{
      question: "Find the inverse of $f(x)=3x-4$ and check it at the output 11.",
      solution: "Add 4 and divide by 3. The inverse sends 11 to 5, and $f(5)=15-4=11$.",
    }],
    check: {
      question: "For $f(x)=x+3$ and $g(x)=x^2$, compare $f(g(2))$ and $g(f(2))$.",
      solution: "Squaring first gives $4+3=7$. Adding first gives $5^2=25$.",
    },
  },
  {
    slug: "logarithmic-functions",
    title: "Reading and solving logarithms",
    skillCode: "FUNC.LOGARITHMIC",
    related: ["composition-and-inverses", "powers-and-roots", "exponential-growth-and-decay"],
    intro: "Read a logarithm as a missing exponent, solve for the unknown and check that the input is positive.",
    sections: [
      {
        title: "How many doublings reach 8?",
        text: "Begin with 1 and double until you reach 8. You visit 2, 4 and 8 in three steps. The power $2^3=8$ tells you the destination. The logarithm $\\log_2 8=3$ asks how many steps it took. Both statements describe the same trip.",
        diagram: "logSteps",
      },
      {
        title: "Change the form of the same statement",
        text: "For a positive base $b\\ne1$, the statement $\\log_b x=y$ means $b^y=x$. A positive base raised to a real power always produces a positive value, which explains the restriction $x>0$. The exponent can be zero or negative. Since $10^0=1$, $\\log_{10}1=0$. Since $2^{-1}=1/2$, $\\log_2(1/2)=-1$.",
      },
      {
        title: "Apply logarithm laws",
        text: "Multiplying powers adds their exponents, so $\\log_b(uv)=\\log_b u+\\log_b v$ for positive inputs. Check each original input when solving an equation.",
      },
    ],
    example: {
      title: "Count the multiplications",
      question: "Evaluate $\\log_2 16$.",
      steps: [
        "Name the unknown exponent $y$. The question becomes $2^y=16$.",
        "Starting at 1, double four times to get 2, 4, 8 and 16.",
        "The answer is $y=4$. Check by multiplying four factors of 2 to get 16.",
      ],
    },
    moreExamples: [{
      title: "Solve with an expression inside the log",
      question: "Solve $\\log_3(x-1)=2$.",
      steps: [
        "Rewrite the equation as $x-1=3^2=9$.",
        "This gives $x=10$. Its original log input is 9, which is positive.",
      ],
    }],
    pitfall: "The product law does not split a sum inside a logarithm.",
    lesson: {
      quick: {
        question: "What is $\\log_2 8$?",
        choices: [
          { text: "$3$", correct: true, feedback: "Three factors of 2 multiply to 8." },
          { text: "$4$", feedback: "Four factors of 2 give 16." },
          { text: "$8$", feedback: "8 is the target value." },
          { text: "$2$", feedback: "2 is the base. Find its exponent." },
        ],
      },
      review: [
        {
          question: "Which exponential statement means $\\log_3 9=2$?",
          choices: [
            { text: "$9^2=3$", feedback: "Keep 3 as the base." },
            { text: "$2^3=9$", feedback: "The answer 2 is the exponent." },
            { text: "$3^9=2$", feedback: "The target is 9 and the exponent is 2." },
            { text: "$3^2=9$", correct: true, feedback: "The base is 3 and raising it to 2 gives 9." },
          ],
        },
        {
          question: "What is $\\log_{10}1$?",
          choices: [
            { text: "$1$", feedback: "The first power of 10 is 10." },
            { text: "$0$", correct: true, feedback: "Any nonzero base raised to zero gives 1." },
            { text: "$10$", feedback: "That is the base of the logarithm." },
            { text: "$-1$", feedback: "The power $10^{-1}$ gives one tenth." },
          ],
        },
        {
          question: "Which value of $x$ makes $\\log_2(x-3)$ a real number?",
          choices: [
            { text: "$0$", feedback: "The log input would be $-3$." },
            { text: "$3$", feedback: "The log input would be zero." },
            { text: "$4$", correct: true, feedback: "The input $4-3=1$ is positive." },
            { text: "$2$", feedback: "The log input would be $-1$." },
          ],
        },
      ],
      takeaways: [
        "In $\\log_b x=y$, the answer $y$ is the exponent in $b^y=x$.",
        "A real logarithm needs a positive input and a positive base other than 1.",
        "Check each original log input after solving an equation.",
      ],
    },
    check: {
      question: "Solve $\\log_2 x+\\log_2 4=5$.",
      solution: "Combine the logs to get $\\log_2(4x)=5$, so $4x=32$ and $x=8$.",
    },
  },
  {
    slug: "sequences-and-series",
    title: "Arithmetic and geometric sequences",
    skillCode: "PRE.SEQUENCES",
    relatedVideoSkills: ["PRE.RECURSIVE", "PRE.SERIES"],
    intro:
      "A sequence lists terms. A series adds them. Decide whether the problem asks for a term at a particular position or the total up to that position.",
    sections: [
      {
        title: "Move from one term to the next",
        text: "Arithmetic sequences add a constant difference. Geometric sequences multiply by a constant ratio. A recursive rule needs a starting term, while an explicit rule can jump straight to term $n$.",
      },
      {
        title: "Sum a geometric pattern",
        text: "Let $S=1+r+\\cdots+r^{n-1}$. Subtracting $rS$ from $S$ cancels the middle terms, leaving $(1-r)S=1-r^n$. Multiply the resulting sum by the first term for a series starting elsewhere.",
      },
    ],
    example: {
      question:
        "A runner covers 2 km on day one and doubles the distance daily for four days. What are the day-four distance and the total?",
      steps: [
        "The recursive rule is $a_1=2$ and $a_n=2a_{n-1}$. Day four gives $2\\cdot2^3=16$ km.",
        "Adding the four terms gives $2+4+8+16=30$ km.",
      ],
    },
    pitfall:
      "If the first term is numbered 1, reaching term $n$ takes $n-1$ changes.",
    check: {
      question:
        "For the arithmetic sequence $7,10,13,\\ldots$, find term 8 and the sum of the first eight terms.",
      solution:
        "The eighth term is $7+7(3)=28$. Pairing first with last gives four pairs of 35, so the sum is 140.",
    },
  },
  {
    slug: "binomial-coefficients",
    title: "Finding one term in a binomial expansion",
    skillCode: "ALG.BINOMIAL_THEOREM",
    intro:
      "You can find a coefficient without writing every term of a long expansion. It counts the choices that produce the same powers.",
    sections: [
      {
        title: "Choose from the factors",
        text: "Think of $(a+b)^n$ as $n$ identical factors. To make $a^{n-k}b^k$, choose the $k$ factors that contribute $b$. The number of ways is the binomial coefficient $\\binom{n}{k}$.",
      },
      {
        title: "Include constants and signs",
        text: "For $(a+cb)^n$, each of the $k$ selected factors contributes its own copy of $c$. A negative $c$ produces alternating signs as $k$ changes.",
      },
    ],
    example: {
      question: "Find the coefficient of $x^3$ in $(1-2x)^5$.",
      steps: [
        "Choose three factors to supply $-2x$. There are $\\binom{5}{3}=10$ choices.",
        "Each choice contributes $(-2)^3x^3=-8x^3$. The coefficient is $-80$.",
      ],
    },
    pitfall:
      "A binomial coefficient counts choices. Constants in the original expression can change the final coefficient.",
    check: {
      question: "Find the coefficient of $x^2$ in $(2+x)^4$.",
      solution:
        "Choose two of the four factors for $x$. The other two each supply 2, giving $6\\cdot4=24$.",
    },
  },
  {
    slug: "unit-circle-and-inverse-trig",
    title: "Unit-circle coordinates and inverse trig",
    skillCode: "TRIG.INVERSE",
    relatedVideoSkills: ["TRIG.UNIT_CIRCLE"],
    intro:
      "An angle measured counterclockwise from the positive horizontal axis lands on a point of the unit circle. Its coordinates are cosine and sine, in that order.",
    sections: [
      {
        title: "Use a reference angle",
        text: "Start with the acute angle to the horizontal axis. The quadrant supplies the coordinate signs. In quadrant II, for example, cosine is negative and sine is positive.",
      },
      {
        title: "Recover one angle",
        text: "Many angles share a sine. Arcsine selects an answer between $-\\pi/2$ and $\\pi/2$. Arccosine uses $[0,\\pi]$. Compare this range to the quadrant the application requires.",
      },
    ],
    example: {
      question: "Find $\\sin(5\\pi/6)$ and then $\\arcsin(\\sin(5\\pi/6))$.",
      steps: [
        "The reference angle is $\\pi/6$ in quadrant II. Its sine is $1/2$.",
        "Arcsine chooses $\\pi/6$, the angle in its output range with sine $1/2$.",
      ],
    },
    pitfall:
      "An inverse trig function can return a different angle with the same trig value as the original angle.",
    check: {
      question: "What is $\\arccos(-1/2)$?",
      solution: "The angle in $[0,\\pi]$ with cosine $-1/2$ is $2\\pi/3$.",
    },
  },
  {
    slug: "trig-identities-and-solutions",
    title: "Using identities to solve trig equations",
    skillCode: "TRIG.EQUATIONS",
    relatedVideoSkills: ["TRIG.IDENTITIES"],
    intro:
      "An identity is true throughout its domain. Use an identity to rewrite an equation in one trig function, then find the angles that make it true.",
    sections: [
      {
        title: "Replace a square",
        text: "The unit-circle equation gives $\\sin^2 x+\\cos^2 x=1$. Replacing one squared function can expose a factorization or a simpler equation.",
      },
      {
        title: "Recover every allowed angle",
        text: "After solving for a trig value, locate all angles in the requested interval with that value. For an unrestricted sine or cosine equation, include repetitions after each full turn.",
      },
    ],
    example: {
      question: "Solve $1-\\sin^2 x=1/4$ for $0\\le x<2\\pi$.",
      steps: [
        "The left side is $\\cos^2 x$, so $\\cos x$ can equal $1/2$ or $-1/2$.",
        "Using reference angle $\\pi/3$ gives $\\pi/3,2\\pi/3,4\\pi/3,5\\pi/3$.",
      ],
    },
    pitfall:
      "Taking a square root can yield positive and negative candidates. Check both against the original equation.",
    check: {
      question: "Solve $2\\sin^2 x=\\sin x$ on $[0,\\pi]$.",
      solution:
        "Factor to get $\\sin x(2\\sin x-1)=0$. The solutions are $0,\\pi/6,5\\pi/6,\\pi$.",
    },
  },
  {
    slug: "periodic-motion",
    title: "Modeling periodic motion with sine and cosine",
    skillCode: "TRIG.MODELING",
    relatedVideoSkills: ["TRIG.GRAPHS", "TRIG.TRANSFORMATIONS"],
    intro:
      "A repeating height can be described by its midline, its distance from that midline, and the time for a full cycle.",
    sections: [
      {
        title: "Read the vertical measurements",
        text: "The midline is halfway between the high and low values. The amplitude is half their difference. Adding the midline shifts a basic wave to the correct height.",
      },
      {
        title: "Match the clock",
        text: "With angles in radians, a cycle of length $T$ needs an angular rate of $2\\pi/T$. A positive cosine starts at a maximum. A horizontal shift moves that maximum to a different starting time.",
      },
    ],
    example: {
      question:
        "A wheel seat ranges from 2 to 18 meters and completes a turn in 40 seconds. Write its height if it starts at the top.",
      steps: [
        "The midline is 10 meters and the amplitude is 8 meters.",
        "The rate is $2\\pi/40=\\pi/20$. A model is $h(t)=10+8\\cos(\\pi t/20)$.",
      ],
    },
    pitfall:
      "Amplitude measures the distance from the midline to the peak. The entire peak-to-trough change is twice as large.",
    check: {
      question: "When does the seat first reach its lowest point?",
      solution:
        "Half a turn takes 20 seconds. The cosine is then $-1$, giving 2 meters.",
    },
  },
  {
    slug: "non-right-triangles",
    title: "Solving triangles with the sine and cosine laws",
    skillCode: "TRIG.LAW_SINES_COSINES",
    intro:
      "When a triangle has no right angle, label each side with the lowercase letter opposite its angle. This pairing determines which law you can use.",
    sections: [
      {
        title: "Use a known opposite pair",
        text: "The sine law states $a/\\sin A=b/\\sin B=c/\\sin C$. If you know a side and its opposite angle, one more angle lets you find another side.",
      },
      {
        title: "Use the included angle",
        text: "With two sides and the angle between them, the cosine law gives $c^2=a^2+b^2-2ab\\cos C$. For a right included angle the last term vanishes.",
      },
    ],
    example: {
      question:
        "Two paths of lengths 5 and 8 meet at a 60-degree angle. How far apart are their other ends?",
      steps: [
        "The unknown side lies opposite the given angle. Use $c^2=25+64-2(5)(8)\\cos60^\\circ$.",
        "Since the cosine is $1/2$, the result is $c^2=49$, so the distance is 7.",
      ],
    },
    pitfall:
      "An angle given beside two side lengths must be the angle between them to use this version of the cosine law directly.",
    check: {
      question:
        "A side of length 4 faces a 30-degree angle. What side faces a 90-degree angle?",
      solution:
        "The sine law gives $4/\\sin30^\\circ=b/\\sin90^\\circ$, so $b=8$.",
    },
  },
  {
    slug: "complex-numbers-in-polar-form",
    title: "Complex numbers in the plane",
    skillCode: "PRE.COMPLEX_PLANE_ROOTS",
    relatedVideoSkills: ["PRE.COMPLEX_ARITHMETIC", "PRE.POLAR"],
    intro:
      "Plot $a+bi$ as the point $(a,b)$. Its distance from the origin and its angle from the positive real axis give a second way to describe the same number.",
    sections: [
      {
        title: "Choose coordinates for the operation",
        text: "Add complex numbers by adding their real and imaginary parts separately. In polar form $r(\\cos\\theta+i\\sin\\theta)$, multiplication multiplies the distances and adds the angles.",
      },
      {
        title: "Work backward to find roots",
        text: "For a square root, take the square root of the distance and halve the angle. A second argument differing by a full turn produces another root on the opposite side of the origin.",
      },
    ],
    example: {
      question: "Find both square roots of $-4i$.",
      steps: [
        "The distance is 4 and possible angles include $-\\pi/2$ and $3\\pi/2$.",
        "The roots have distance 2 and angles $-\\pi/4$ and $3\\pi/4$. In rectangular form these are $\\sqrt2-\\sqrt2 i$ and its negative.",
      ],
    },
    pitfall:
      "Choose the angle using the quadrant. A ratio of coordinates alone can assign the wrong direction.",
    check: {
      question: "How does multiplying $3+i$ by $i$ move its point?",
      solution:
        "The product is $-1+3i$. Its distance is unchanged and it rotates a quarter turn counterclockwise.",
    },
  },
  {
    slug: "vectors-and-parametric-paths",
    title: "Tracing paths with vectors and parameters",
    skillCode: "PRE.PARAMETRIC",
    relatedVideoSkills: ["PRE.VECTORS"],
    intro:
      "A location and a direction together describe straight-line motion. One parameter controls both coordinates so you can follow the moving point.",
    sections: [
      {
        title: "Separate start and motion",
        text: "For position $(x,y)=(x_0,y_0)+t(u,v)$, the first pair is the start at $t=0$. The vector $(u,v)$ gives the change in both coordinates per unit of time.",
      },
      {
        title: "Eliminate the parameter",
        text: "Solve one coordinate equation for $t$ and substitute into the other. Keep any original limits on $t$ so you preserve the portion of the path actually traveled.",
      },
    ],
    example: {
      question:
        "A boat follows $x=2+3t$, $y=5-t$ for $0\\le t\\le2$. Describe its path.",
      steps: [
        "At the endpoints the boat is at $(2,5)$ and $(8,3)$. Its direction vector is $(3,-1)$.",
        "Using $t=(x-2)/3$ gives $y=5-(x-2)/3$ for $2\\le x\\le8$. This traces the segment toward the right.",
      ],
    },
    pitfall: "Eliminating time can hide both the direction and the endpoints.",
    check: {
      question: "How far does the boat travel in one time unit?",
      solution:
        "The displacement is $(3,-1)$, whose length is $\\sqrt{3^2+(-1)^2}=\\sqrt{10}$.",
    },
  },
  {
    slug: "matrix-row-operations",
    title: "Solving systems with matrix row operations",
    skillCode: "PRE.MATRICES",
    intro:
      "An augmented matrix keeps the coefficients and constants of a system aligned while you eliminate variables. Each row represents one complete equation.",
    sections: [
      {
        title: "Choose a pivot",
        text: "Use a nonzero coefficient to eliminate entries below it. Swapping rows, multiplying a row by a nonzero number, and adding a multiple of one row to another preserve the solution set.",
      },
      {
        title: "Read the resulting equations",
        text: "An echelon matrix has leading entries that move right as you go down. Solve the bottom nonzero equation first and substitute upward. A row representing $0=5$ instead signals inconsistency.",
      },
    ],
    example: {
      question: "Solve $x+2y=7$ and $2x+3y=12$ by elimination.",
      steps: [
        "The augmented rows are $(1,2\\mid7)$ and $(2,3\\mid12)$. Subtract twice row one from row two.",
        "Row two becomes $(0,-1\\mid-2)$, so $y=2$. Row one then gives $x=3$.",
      ],
    },
    pitfall: "Apply every row operation to the constant column as well.",
    check: {
      question:
        "What does a final row $(0,0\\mid0)$ mean in a system of two equations and two unknowns?",
      solution:
        "It contributes no additional constraint. If the only other row gives a valid line, every point on that line is a solution.",
    },
  },
  {
    slug: "recognizing-conics",
    title: "Recognizing conics from their equations",
    skillCode: "PRE.CONICS",
    intro:
      "Shifting a conic moves its center or vertex. The squared terms, their signs, and their coefficients tell you which shape to expect for a nondegenerate conic.",
    sections: [
      {
        title: "Compare the squared terms",
        text: "With axes aligned and the right side normalized to 1, two squared terms added give an ellipse, including a circle when the denominators match. Opposite signs give a hyperbola. A single squared variable and a linear term in the other variable give a parabola.",
      },
      {
        title: "Read distances from the center",
        text: "An ellipse in standard form has squared distances in the denominators. Set one centered coordinate equal to zero to find the endpoints along the other axis.",
      },
    ],
    example: {
      question:
        "Find the center and horizontal endpoints of $(x-1)^2/9+(y+2)^2/4=1$.",
      steps: [
        "Both terms are positive, so this is an ellipse centered at $(1,-2)$.",
        "Set $y=-2$. Then $(x-1)^2=9$ gives $x=-2$ or $x=4$. The endpoints are $(-2,-2)$ and $(4,-2)$.",
      ],
    },
    pitfall:
      "The denominators are squared semiaxis lengths. Take square roots before measuring out from the center.",
    check: {
      question: "Which way does $(y-1)^2/9-(x+2)^2/4=1$ open?",
      solution:
        "This hyperbola opens up and down. The positive squared term is vertical and reaches 1 when $y=1\\pm3$ at $x=-2$.",
    },
  },
];

export const calculusReadings: Chapter[] = [
  {
    slug: "limits-and-continuity",
    title: "Limits, holes, and continuity",
    skillCode: "CALC.CONTINUITY",
    relatedVideoSkills: ["PRE.LIMIT_INTUITION", "CALC.LIMITS"],
    intro:
      "A limit asks where the outputs go as the inputs get close to a point. You can answer from nearby values even when the formula is undefined at the point.",
    sections: [
      {
        title: "Approach from both sides",
        text: "A two-sided limit exists when the left- and right-hand limits agree. Simplifying an expression for nearby inputs can reveal that common value. For a jump, evaluate the two sides separately.",
      },
      {
        title: "Compare the limit with the value",
        text: "Continuity at a point requires a defined function value, an existing limit, and agreement between them. If the limit exists but the value is missing, assigning that limit fills the hole.",
      },
    ],
    example: {
      question: "What value at $x=3$ makes $f(x)=(x^2-9)/(x-3)$ continuous?",
      steps: [
        "For $x\\ne3$, factor and cancel to get $f(x)=x+3$.",
        "The nearby values approach 6 from both sides. Define $f(3)=6$ to fill the hole.",
      ],
    },
    pitfall:
      "Cancellation describes nearby values. It does not change the domain of the original expression.",
    check: {
      question: "Can assigning a value at zero make $|x|/x$ continuous there?",
      solution:
        "No. Its left-hand limit is $-1$ and its right-hand limit is 1. One assigned value cannot make them agree.",
    },
  },
  {
    slug: "derivatives-and-rates",
    title: "From average rate to derivative",
    skillCode: "CALC.DERIVATIVE_CONCEPT",
    relatedVideoSkills: ["CALC.DERIVATIVE_RULES", "CALC.DERIVATIVE_FUNCTIONS"],
    intro:
      "The slope between two points is an average rate. A derivative uses the limiting slope as one point moves toward the other.",
    sections: [
      {
        title: "Shrink the time interval",
        text: "For a change from $t$ to $t+h$, the average rate is $[f(t+h)-f(t)]/h$. Simplify for nonzero $h$, then take the limit as $h$ approaches zero.",
      },
      {
        title: "Use rules to find a rate function",
        text: "For positive integer powers, the power rule changes $t^n$ into $nt^{n-1}$. Differentiate sums term by term. A constant contributes zero because it produces no change.",
      },
    ],
    example: {
      question:
        "A cart's position in meters is $s(t)=t^2+3t$ after $t$ seconds. Find its speed at 2 seconds.",
      steps: [
        "From 2 to $2+h$, its position changes by $7h+h^2$. Dividing by $h$ gives $7+h$.",
        "The limit is 7 meters per second. The derivative rule confirms $s'(t)=2t+3$ and $s'(2)=7$.",
      ],
    },
    pitfall:
      "The derivative has units of output per unit of input. Position and velocity have different units.",
    check: {
      question: "For $g(x)=3x^4-2x+9$, find the tangent slope at 1.",
      solution:
        "The derivative is $12x^3-2$. Evaluating at 1 gives a slope of 10.",
    },
  },
  {
    slug: "derivatives-and-extrema",
    title: "Finding maxima and minima with derivatives",
    skillCode: "CALC.DERIVATIVE_APPLICATIONS",
    relatedVideoSkills: ["CALC.GRAPH_ANALYSIS"],
    intro:
      "The derivative tells you which way a function is moving. Its sign on either side of a point helps you tell whether the graph turns there.",
    sections: [
      {
        title: "Identify candidates",
        text: "Inside an interval, check points where the derivative equals zero or is undefined while the function exists. A change from positive slope to negative slope indicates a local maximum. A negative-to-positive change indicates a local minimum.",
      },
      {
        title: "Check the boundaries",
        text: "For a continuous function on a closed interval, compare the original function values at the interior candidates and both endpoints. An endpoint can have the largest or smallest value even with a nonzero slope.",
      },
    ],
    example: {
      question:
        "A rectangle has perimeter 20. What side lengths maximize its area?",
      steps: [
        "If one side is $x$, the other is $10-x$. The area is $A(x)=10x-x^2$ on $0\\le x\\le10$, allowing degenerate endpoints for comparison.",
        "The derivative $10-2x$ changes from positive to negative at 5. Both endpoints give zero area, while $A(5)=25$. The maximum occurs for a 5-by-5 square.",
      ],
    },
    pitfall:
      "A zero derivative alone does not prove a turning point. For example, $x^3$ keeps increasing through zero.",
    check: {
      question: "Find the absolute maximum of $f(x)=x^2-2x$ on $[0,3]$.",
      solution:
        "The derivative vanishes at 1. The values at 0, 1, and 3 are 0, $-1$, and 3, so the maximum is 3 at the right endpoint.",
    },
  },
  {
    slug: "integrals-and-accumulation",
    title: "Accumulating change with a definite integral",
    skillCode: "CALC.INTEGRAL_CONCEPT",
    intro:
      "If you know how quickly water flows, rectangles can estimate the total water delivered. Making the time intervals narrower leads to the definite integral.",
    sections: [
      {
        title: "Multiply rate by interval width",
        text: "A rectangle of width $\\Delta t$ and height $r(t)$ contributes approximately $r(t)\\Delta t$ units of change. Choose the left endpoint, right endpoint, or midpoint consistently across the intervals.",
      },
      {
        title: "Interpret signed area",
        text: "Flow above zero adds to storage and flow below zero removes from it. The definite integral gives net change. To find the ending amount, add the initial amount.",
      },
    ],
    example: {
      question:
        "Water enters at $r(t)=2t$ liters per minute for three minutes. Compare a left sum with the actual change.",
      steps: [
        "For three intervals of width 1, the left heights are 0, 2, and 4. The estimate is 6 liters.",
        "The rate graph is a triangle of base 3 and height 6, so its exact area is 9 liters. The increasing rate makes the left estimate low.",
      ],
    },
    pitfall:
      "A rate graph's height is a rate. The width supplies the time needed to turn it into an amount.",
    check: {
      question:
        "A tank starts with 20 liters, gains 8 liters and loses 3 liters. What is its net change and final amount?",
      solution:
        "The net signed change is 5 liters, giving a final amount of 25 liters.",
    },
  },
  {
    slug: "fundamental-theorem",
    title: "Antiderivatives and the fundamental theorem",
    skillCode: "CALC.FTC",
    relatedVideoSkills: ["CALC.INTEGRATION"],
    intro:
      "Differentiation measures a local rate and integration adds up that rate. The fundamental theorem connects these two operations.",
    sections: [
      {
        title: "Evaluate using an antiderivative",
        text: "For continuous $f$ and any antiderivative $F$, the integral from $a$ to $b$ equals $F(b)-F(a)$. For $x^n$ with $n\\ne-1$, an antiderivative is $x^{n+1}/(n+1)$ on intervals where the rule applies.",
      },
      {
        title: "Differentiate an accumulation function",
        text: "If $A(x)=\\int_a^x f(t)\\,dt$ and $f$ is continuous, then $A'(x)=f(x)$. Moving the endpoint adds a narrow strip whose height approaches the current rate.",
      },
    ],
    example: {
      question: "For $A(x)=\\int_1^x 3t^2\\,dt$, find $A(2)$ and $A'(2)$.",
      steps: [
        "An antiderivative is $t^3$, so $A(2)=2^3-1^3=7$.",
        "The rate of accumulation at 2 is the integrand there: $A'(2)=3(2)^2=12$.",
      ],
    },
    pitfall:
      "When using an antiderivative for a definite integral, subtract its value at the lower endpoint even when that endpoint is zero.",
    check: {
      question: "If $B(x)=\\int_4^x (t+1)\\,dt$, what are $B(4)$ and $B'(4)$?",
      solution:
        "The integral over zero width is 0. Its derivative at 4 is $4+1=5$.",
    },
  },
];
