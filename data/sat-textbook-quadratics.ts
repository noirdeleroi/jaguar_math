import type { Chapter } from "./sat-textbook";

export const quadraticsChapters: Chapter[] = [
  {
    slug: "quadratics",
    skillCode: "FUNC.QUADRATIC",
    relatedVideoSkills: ["FUNC.GRAPH_FEATURES"],
    title: "Reading a parabola",
    intro:
      "Start with the shape. A parabola’s turning point, intercepts, and symmetry tell the story of a quadratic before you solve an equation.",
    sections: [
      {
        title: "Recognize quadratic change",
        text: "A quadratic function has the form $f(x)=ax^2+bx+c$ with $a\\ne0$. At equally spaced inputs, its outputs have constant, nonzero second differences. For $x^2$, the outputs at $0,1,2,3$ are $0,1,4,9$. The first changes are $1,3,5$, and the changes between those are both $2$. For steps of one, that second difference equals $2a$.",
      },
      {
        title: "Read the turning point and the intercepts",
        text: "The vertex is the point where the graph changes direction. On the graph below, the curve falls to $(2,-4)$, then rises. The minimum output is $-4$ and the input where it occurs is $2$. A zero is an input whose output is zero. Here the curve crosses the horizontal axis at two inputs, $0$ and $4$.",
        figure: {
          src: "/textbook/quadratic-symmetry.png",
          width: 1000,
          height: 640,
          alt: "Upward-opening parabola with zeros at x = 0 and 4, vertex at (2, −4), and a vertical symmetry line at x = 2.",
          caption:
            "The roots are equally far from the axis of symmetry. The vertex lies directly between them horizontally.",
        },
      },
      {
        title: "Use equal heights to locate the axis",
        text: "A vertical line through the vertex divides the curve into mirror images. If two distinct inputs have the same output, their midpoint is on the axis. This works at any height. In the graph, the inputs $1$ and $3$ both give $-3$, just as $0$ and $4$ both give zero.",
      },
    ],
    example: {
      title: "Recover an axis from a table",
      question:
        "A quadratic takes the values $f(-1)=8$, $f(1)=0$, and $f(3)=0$. Where is its axis of symmetry, and what is $f(5)$?",
      steps: [
        "The equal outputs at $1$ and $3$ put the axis at $x=(1+3)/2=2$.",
        "The input $-1$ is three units left of the axis. Its reflection is three units right, at $5$.",
        "Reflected inputs have equal outputs, so $f(5)=8$.",
      ],
    },
    moreExamples: [
      {
        title: "Find the leading coefficient from changes",
        question:
          "At inputs $0,1,2,3$, the outputs of a quadratic are $7,4,5,10$. What is the coefficient of $x^2$?",
        steps: [
          "Subtract consecutive outputs to get $-3,1,5$.",
          "The second differences are $4,4$. The inputs increase by one, so $2a=4$ and $a=2$.",
        ],
      },
    ],
    pitfall:
      "Check the input spacing before taking differences. For step size $h$, the second difference of a quadratic is $2ah^2$.",
    check: {
      question: "A parabola has zeros at $-6$ and $2$. Where is its axis?",
      solution:
        "The midpoint is $(-6+2)/2=-2$, so the axis is the line $x=-2$.",
    },
    moreChecks: [
      {
        question:
          "The vertex of a downward-opening parabola is $(3,7)$. What is its maximum output? At which input?",
        solution: "The maximum output is $7$, reached when $x=3$.",
      },
    ],
    skill: "Quadratics",
  },
  {
    slug: "quadratic-forms",
    skillCode: "FUNC.QUADRATIC_FORMS",
    relatedVideoSkills: ["FUNC.TRANSFORMATIONS"],
    title: "Choosing a quadratic form",
    intro:
      "The same parabola can have several equations. Choose a form by asking which feature you want to read directly.",
    sections: [
      {
        title: "Standard form gives the vertical intercept",
        text: "In $ax^2+bx+c$, setting $x=0$ leaves $c$. The vertical intercept is $(0,c)$. The sign of $a$ determines whether the graph opens up or down. For equal horizontal steps away from the vertex, a larger $|a|$ produces a larger vertical change.",
      },
      {
        title: "Factored form gives the zeros",
        text: "In $a(x-r)(x-s)$, setting either factor equal to zero makes the output zero. The roots are $r$ and $s$ and the axis lies halfway between them. If the factors repeat, both roots sit at the same input and the graph touches the horizontal axis there.",
      },
      {
        title: "Vertex form gives the extreme value",
        text: "In $a(x-h)^2+k$, the square vanishes at $x=h$, giving vertex $(h,k)$. When $a>0$, every other output is larger than $k$. When $a<0$, every other output is smaller. Expanding a form gives you a way to check the signs.",
        table: {
          caption: "Three equations for the same curve",
          headers: ["Form", "Equation", "Feature you can read"],
          rows: [
            ["Standard", "$y=x^2-4x+3$", "Vertical intercept $(0,3)$"],
            ["Factored", "$y=(x-1)(x-3)$", "Zeros $1$ and $3$"],
            ["Vertex", "$y=(x-2)^2-1$", "Minimum $-1$ at $x=2$"],
          ],
        },
      },
    ],
    example: {
      title: "Read a translated parabola",
      question: "For $g(x)=-2(x+3)^2+8$, find the maximum and both zeros.",
      steps: [
        "The negative coefficient makes the curve open down. Its maximum is $8$ when $x=-3$.",
        "Set $g(x)=0$ and isolate the square to get $(x+3)^2=4$.",
        "Thus $x+3=2$ or $x+3=-2$. The zeros are $-1$ and $-5$, each two units from $-3$.",
      ],
    },
    moreExamples: [
      {
        title: "Choose a form for a requested feature",
        question:
          "For $p(x)=3(x-2)(x+4)$, find the vertical intercept and the axis without fully expanding.",
        steps: [
          "At $x=0$, the output is $3(-2)(4)=-24$, so the vertical intercept is $(0,-24)$.",
          "The zeros are $2$ and $-4$. Their midpoint is $-1$, giving axis $x=-1$.",
        ],
      },
    ],
    pitfall:
      "In $(x+3)^2$, the square equals zero when $x=-3$. Substitute the proposed vertex input to check its sign.",
    check: {
      question: "Which form of $x^2+6x+5$ makes its zeros visible?",
      solution: "$(x+1)(x+5)$ reveals the zeros $-1$ and $-5$.",
    },
    moreChecks: [
      {
        question: "What is the range of $y=4(x-1)^2+2$ over all real inputs?",
        solution:
          "The square can take every nonnegative value, so the range is $y\\ge2$.",
      },
    ],
    skill: "Quadratics",
  },
  {
    slug: "factoring-quadratics",
    skillCode: "ALG.FACTORING",
    title: "Factoring and finding roots",
    intro:
      "Factoring turns a quadratic equation into two simpler equations. The reason is the zero-product property. A product equals zero whenever at least one factor equals zero.",
    sections: [
      {
        title: "First put zero on one side",
        text: "Move every term to the same side, combine like terms, and look for a common factor. For $3x^2=12x$, write $3x(x-4)=0$. Both $0$ and $4$ solve the equation. Dividing by $x$ would discard the first solution.",
      },
      {
        title: "Match the middle and constant terms",
        text: "Expanding $(x+p)(x+q)$ gives $x^2+(p+q)x+pq$. To factor $x^2-x-12$, find numbers with product $-12$ and sum $-1$. The pair $-4,3$ works, so the factors are $(x-4)(x+3)$.",
      },
      {
        title: "Factor when the leading coefficient differs from one",
        text: "For $ax^2+bx+c$, look for two numbers with product $ac$ and sum $b$. Split the middle term using those numbers and group terms with a shared binomial. Multiplying the factors back together checks all three coefficients.",
      },
    ],
    example: {
      title: "Factor by grouping",
      question: "Solve $6x^2+x-2=0$.",
      steps: [
        "The target product is $6(-2)=-12$ and the sum is $1$. Choose $4$ and $-3$.",
        "Rewrite as $6x^2+4x-3x-2=0$. Group to get $2x(3x+2)-(3x+2)=0$.",
        "The product $(2x-1)(3x+2)$ vanishes at $x=1/2$ or $x=-2/3$.",
      ],
    },
    moreExamples: [
      {
        title: "Solve a difference of squares",
        question: "Solve $(x-1)^2=25$ by factoring.",
        steps: [
          "Subtract $25$ to get $(x-1)^2-5^2=0$.",
          "Use $A^2-B^2=(A-B)(A+B)$. The factors are $(x-6)(x+4)$.",
          "The answers $6$ and $-4$ both put the original square equal to $25$.",
        ],
      },
    ],
    pitfall:
      "Set individual factors equal to zero only after their product equals zero. In $(x-2)(x+1)=4$, subtract 4 and simplify first.",
    check: {
      question: "What are the solutions to $2x^2+10x=0$?",
      solution: "$2x(x+5)=0$ gives $x=0$ and $x=-5$.",
    },
    moreChecks: [
      {
        question:
          "A quadratic factors as $(3x+2)(x-5)$. What is its linear coefficient?",
        solution:
          "The cross terms are $-15x$ and $2x$, so the coefficient is $-13$.",
      },
    ],
    skill: "Quadratics",
  },
  {
    slug: "completing-the-square",
    skillCode: "ALG.QUADRATIC_SOLVE",
    title: "Completing the square",
    intro:
      "Completing the square builds a perfect-square expression from the quadratic and linear terms. It turns standard form into vertex form and gives a way to solve equations with irrational roots.",
    sections: [
      {
        title: "Build the missing constant",
        text: "Expand $(x+d)^2=x^2+2dx+d^2$. To match $x^2+bx$, take $d=b/2$. For $x^2+8x$, the missing constant is $4^2=16$. Adding and subtracting 16 keeps the expression equal to its original value.",
      },
      {
        title: "Account for an outside multiplier",
        text: "If the leading coefficient is $a$, factor $a$ out of the quadratic and linear terms first. Adding 9 inside a pair of parentheses multiplied by 2 adds 18 to the whole expression. Compensate by subtracting 18 outside, or subtract 9 inside the same parentheses.",
      },
      {
        title: "Read or solve the resulting square",
        text: "In vertex form the smallest or largest possible value follows immediately. To solve for a particular output, isolate the square. A positive right side gives two square roots, zero gives one, and a negative right side gives no real solution.",
      },
    ],
    example: {
      title: "Find a minimum exactly",
      question: "Find the vertex of $y=2x^2-12x+11$.",
      steps: [
        "Factor the first two terms to get $2(x^2-6x)+11$. Half of $-6$ is $-3$, whose square is $9$.",
        "Use $x^2-6x=(x-3)^2-9$. Then $y=2(x-3)^2-18+11=2(x-3)^2-7$.",
        "The vertex is $(3,-7)$. The positive multiplier makes $-7$ the minimum.",
      ],
    },
    moreExamples: [
      {
        title: "Keep an irrational answer exact",
        question: "Solve $x^2+6x-2=0$.",
        steps: [
          "Move the constant to get $x^2+6x=2$. Adding $9$ to each side gives $(x+3)^2=11$.",
          "Take both square roots and subtract 3. The solutions are $-3+\\sqrt{11}$ and $-3-\\sqrt{11}$.",
        ],
      },
    ],
    pitfall:
      "Halve the linear coefficient inside the parentheses after factoring out the leading coefficient. Squaring the original linear coefficient gives the wrong adjustment.",
    check: {
      question: "Rewrite $x^2-10x+4$ in vertex form.",
      solution: "Add and subtract $25$ to get $(x-5)^2-21$.",
    },
    moreChecks: [
      {
        question: "How many real zeros does $3(x+1)^2+6$ have?",
        solution: "Its minimum is 6, so it cannot equal zero for a real input.",
      },
    ],
    skill: "Quadratics",
  },
  {
    slug: "quadratic-formula",
    skillCode: "ALG.QUADRATIC_DISCRIMINANT",
    title: "The quadratic formula and discriminant",
    intro:
      "When factoring is difficult, the coefficients still determine every real solution. Often the question only asks how many solutions there are, and one part of the formula settles it.",
    sections: [
      {
        title: "Identify signed coefficients",
        text: "Write $ax^2+bx+c=0$ first. In $3x^2-5x+1=0$, the coefficients are $3,-5,1$. Use parentheses around a negative coefficient when substituting. This keeps $b^2$ positive even when $b$ is negative.",
      },
      {
        title: "Count real roots before solving",
        text: "The discriminant is $D=b^2-4ac$. A positive $D$ gives two distinct real roots, zero gives one repeated real root, and a negative $D$ gives no real roots. On the graph of the quadratic these cases correspond to crossing the horizontal axis twice, touching it once, or missing it.",
      },
      {
        title: "Keep the whole numerator together",
        text: "The solutions are $x=\\frac{-b\\pm\\sqrt{D}}{2a}$. The denominator divides both terms in the numerator. If a question asks for the distance between two real roots, subtract the solutions. The shared midpoint cancels, leaving $\\sqrt{D}/|a|$.",
      },
    ],
    example: {
      title: "Find the exact roots",
      question: "Solve $3x^2-5x+1=0$.",
      steps: [
        "Compute $D=(-5)^2-4(3)(1)=13$. There are two real roots.",
        "Substitute into the formula to get $x=(5\\pm\\sqrt{13})/6$.",
        "Both roots are positive. As a check, their sum is $10/6=5/3$, which equals $-b/a$.",
      ],
    },
    moreExamples: [
      {
        title: "Choose a parameter for one solution",
        question:
          "For what $k$ does $2x^2+8x+k=0$ have exactly one real solution?",
        steps: [
          "A repeated root requires $8^2-4(2)k=0$. This gives $64-8k=0$, hence $k=8$.",
          "Substituting gives $2(x+2)^2=0$. The single solution is $-2$.",
        ],
      },
    ],
    pitfall:
      "The symbol $\\pm$ produces two candidates when the radical is positive. Keep the radical exact if the problem asks for an exact value.",
    check: {
      question: "How many real solutions does $5x^2+2x+1=0$ have?",
      solution: "$D=2^2-4(5)(1)=-16$, so there are no real solutions.",
    },
    moreChecks: [
      {
        question:
          "For which $c$ does $x^2-6x+c=0$ have two distinct real roots?",
        solution: "Require $36-4c>0$. Dividing by 4 gives $c<9$.",
      },
    ],
    skill: "Quadratics",
  },
  {
    slug: "building-a-quadratic",
    skillCode: null,
    relatedVideoSkills: ["FUNC.QUADRATIC_FORMS"],
    title: "Building a quadratic from clues",
    intro:
      "Choose a form that already contains the features you know. Then use one additional point to determine the remaining multiplier.",
    sections: [
      {
        title: "Two zeros determine the factors",
        text: "If the roots are $r$ and $s$, write $f(x)=a(x-r)(x-s)$. Many different parabolas share those roots. A point with nonzero output fixes $a$. Using one of the roots as the extra point gives only $0=0$, which supplies no new information.",
      },
      {
        title: "A vertex determines two parameters",
        text: "Given a vertex $(h,k)$, begin with $f(x)=a(x-h)^2+k$. At another point $(u,v)$, the difference $v-k$ equals $a(u-h)^2$. Divide the vertical change by the squared horizontal change to recover $a$.",
      },
      {
        title: "Recover coefficients from the sum and product",
        text: "Expanding $a(x-r)(x-s)$ gives $ax^2-a(r+s)x+ars$. Matching coefficients with $ax^2+bx+c$ shows $r+s=-b/a$ and $rs=c/a$. These relationships let you find a coefficient even when neither root is named individually.",
      },
    ],
    example: {
      title: "Use roots and a vertical intercept",
      question:
        "A parabola has zeros at $-2$ and $4$ and passes through $(0,16)$. What is its maximum output?",
      steps: [
        "Use $f(x)=a(x+2)(x-4)$. Substitution gives $16=-8a$, so $a=-2$ and the parabola opens downward.",
        "The midpoint of the roots gives the vertex input $x=1$.",
        "Evaluate $f(1)=-2(3)(-3)=18$. The maximum output is 18.",
      ],
    },
    moreExamples: [
      {
        title: "Determine a quadratic from its vertex",
        question:
          "A quadratic has vertex $(3,5)$ and passes through $(5,17)$. Find $f(0)$.",
        steps: [
          "Write $f(x)=a(x-3)^2+5$. The given point yields $17=4a+5$, so $a=3$.",
          "Now $f(0)=3(-3)^2+5=32$.",
        ],
      },
    ],
    pitfall:
      "Writing $(x-r)(x-s)$ silently chooses $a=1$. Keep the multiplier until a point or a leading coefficient fixes it.",
    check: {
      question: "The roots of $4x^2+bx-12=0$ sum to $3$. Find $b$.",
      solution: "$-b/4=3$ gives $b=-12$.",
    },
    moreChecks: [
      {
        question:
          "A quadratic has vertex $(-1,2)$ and passes through $(1,-6)$. Does it open up or down, and what is $a$?",
        solution: "$-6=a(1+1)^2+2$ gives $a=-2$. It opens down.",
      },
    ],
    skill: "Quadratics",
  },
  {
    slug: "lines-and-parabolas",
    skillCode: "ALG.NONLINEAR_SYSTEMS",
    title: "Where lines and parabolas meet",
    intro:
      "An intersection is an ordered pair that satisfies both equations. Substitution turns a graph question into a quadratic you can solve or analyze.",
    sections: [
      {
        title: "Set the two outputs equal",
        text: "At an intersection the same input produces the same height on both graphs. If $y=f(x)$ is quadratic and $y=mx+b$ is linear, solve $f(x)-(mx+b)=0$. Each real root gives an intersection input. Substitute that input into the line to find its output.",
      },
      {
        title: "Recognize tangency",
        text: "A tangent line meets a parabola at one point when the intersection equation has a repeated root. Use a zero discriminant or turn the equation into a perfect square. The repeated root can be away from the vertex when the line has nonzero slope.",
      },
      {
        title: "Use a graph to check the count",
        text: "For the parabola $y=x^2$, raising or lowering a horizontal line changes the number of intersections. The line $y=1$ cuts the curve twice, $y=0$ touches it once, and $y=-1$ misses it. The same three counts are possible for sloping lines.",
        figure: {
          src: "/textbook/quadratic-intersections.png",
          width: 1000,
          height: 640,
          alt: "Parabola y = x squared meeting y = 1 at x = −1 and 1, touching y = 0 at the origin, and staying above y = −1.",
          caption: "Count shared points to count real solutions to the system.",
        },
      },
    ],
    example: {
      title: "Find both intersection points",
      question: "Where do $y=x^2-3x+2$ and $y=x+2$ intersect?",
      steps: [
        "Equating the outputs gives $x^2-3x+2=x+2$, or $x(x-4)=0$.",
        "The two inputs are $0$ and $4$. Using the line gives heights $2$ and $6$.",
        "Report the points $(0,2)$ and $(4,6)$. Each pair satisfies both original equations.",
      ],
    },
    moreExamples: [
      {
        title: "Move a line until it just touches",
        question: "For which $b$ is $y=4x+b$ tangent to $y=x^2+1$?",
        steps: [
          "Set the outputs equal and rearrange to get $x^2-4x+1-b=0$.",
          "Complete the square to obtain $(x-2)^2=b+3$. A single real input requires $b+3=0$.",
          "Thus $b=-3$. The point of tangency is $(2,5)$.",
        ],
      },
    ],
    pitfall:
      "The roots of the intersection equation give the input coordinates. If the question asks for points, supply the corresponding outputs too.",
    check: {
      question: "How many points do $y=x^2+4$ and $y=3$ share?",
      solution:
        "The minimum of the parabola is 4, so the line lies below it. There are zero intersections.",
    },
    moreChecks: [
      {
        question: "Find the intersection inputs of $y=x^2$ and $y=3x+4$.",
        solution: "$x^2-3x-4=(x-4)(x+1)=0$, giving $x=4$ or $x=-1$.",
      },
    ],
    skill: "Quadratics",
  },
  {
    slug: "quadratic-models",
    skillCode: "FUNC.QUADRATIC_MODELING",
    title: "Quadratic models and optimization",
    intro:
      "A quadratic model can describe height, area, or revenue. Decide what an input and an output mean before choosing between a root, a vertex, or an endpoint.",
    sections: [
      {
        title: "Translate a constraint into one variable",
        text: "When a rectangle has fixed perimeter $P$, its sides satisfy $2L+2W=P$. Express the length as $L=P/2-W$ and substitute into area to get $A(W)=W(P/2-W)$. Multiplying two quantities that vary linearly with the same input creates the quadratic term.",
      },
      {
        title: "Find the best feasible input",
        text: "For $ax^2+bx+c$, the vertex input is $-b/(2a)$. A negative $a$ gives a maximum over the whole real line. For a restricted interval, compare the vertex if it lies inside the interval and the included endpoints. If the input counts whole items, evaluate the feasible integers on either side of the vertex.",
      },
      {
        title: "Interpret roots and units",
        text: "For height as a function of time, setting the height equal to zero finds times at ground level. The vertex gives the peak time and peak height. A negative-time solution may fall outside the modeled event. Attach units to both coordinates before deciding which number answers the question.",
      },
    ],
    example: {
      title: "Maximize a fenced area",
      question:
        "A gardener has 24 meters of fence for three sides of a rectangle against a wall. What dimensions maximize the area?",
      steps: [
        "Let $w$ be the length of each of the two sides perpendicular to the wall. The third side is $24-2w$, so $0<w<12$.",
        "Area is $A=w(24-2w)=-2(w-6)^2+72$. The vertex is feasible at $w=6$.",
        "The third side is 12 meters. The maximum area is 72 square meters for a 6-by-12-meter garden.",
      ],
    },
    moreExamples: [
      {
        title: "Distinguish peak time from landing time",
        question:
          "A ball has modeled height $h(t)=-5t^2+20t+25$ meters, with $t$ in seconds after launch. When does it peak and when does it land?",
        steps: [
          "The vertex input is $-20/(2\\cdot(-5))=2$ seconds. Its height is $h(2)=45$ meters.",
          "At landing, $0=-5(t-5)(t+1)$. The roots are $5$ and $-1$.",
          "Only $t=5$ lies after launch, so the ball lands 5 seconds after launch.",
        ],
      },
    ],
    pitfall:
      "When the vertex falls outside the allowed domain, an endpoint can be optimal. Check the domain before reporting the vertex value.",
    check: {
      question:
        "A revenue model is $R(n)=-2(n-8)^2+150$ dollars for integer $0\\le n\\le6$. Which $n$ earns the most?",
      solution:
        "Revenue increases as $n$ approaches 8 from the left. The feasible input closest to 8 is 6, giving $R(6)=142$ dollars.",
    },
    moreChecks: [
      {
        question:
          "A model is $P(n)=-(n-4.5)^2+30$ with whole-number inputs from 0 to 10. Which inputs maximize $P$?",
        solution:
          "The integers 4 and 5 are equally close to 4.5. Both give $30-0.25=29.75$.",
      },
    ],
    skill: "Quadratics",
  },
];
