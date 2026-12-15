import type { Chapter } from "./sat-textbook";

export const quadraticsChapters: Chapter[] = [
  {
    slug: "quadratics",
    skillCode: "FUNC.QUADRATIC",
    relatedVideoSkills: ["FUNC.GRAPH_FEATURES"],
    title: "Reading a parabola",
    related: ["quadratic-forms", "building-a-quadratic", "average-rate-of-change"],
    intro: "Find the vertex, the axis of symmetry and the zeros of a parabola. Use its symmetry to predict a missing output.",
    sections: [
      {
        title: "What would line up if you folded the graph?",
        text: "The graph of $y=x^2-1$ is a U-shaped curve called a parabola. Fold it along the vertical line $x=0$. The two sides match because opposite inputs have equal squares. Try moving the highlighted points farther from the fold. Their heights still match.",
        diagram: "mirrorPoints",
      },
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
      title: "Find a mirror pair",
      question: "If $f(x)=x^2-1$, what are $f(-2)$ and $f(2)$?",
      steps: [
        "Square the whole input in each case. Both $(-2)^2$ and $2^2$ equal 4.",
        "Subtract 1 from each square. Both outputs are 3.",
        "The points $(-2,3)$ and $(2,3)$ are equally far from the axis $x=0$. Their midpoint lies on that axis.",
      ],
    },
    moreExamples: [
      {
        title: "Recover an axis from a table",
        question:
          "A quadratic takes the values $f(-1)=8$, $f(1)=0$, and $f(3)=0$. Where is its axis of symmetry, and what is $f(5)$?",
        steps: [
          "The equal outputs at $1$ and $3$ put the axis at $x=(1+3)/2=2$.",
          "The input $-1$ is three units left of the axis. Its reflection is three units right, at $5$.",
          "Reflected inputs have equal outputs, so $f(5)=8$.",
        ],
      },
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
    lesson: {
      quick: {
        question: "For $f(x)=x^2-1$, which input gives the same output as 2 but lies on the other side of the axis?",
        choices: [
          { text: "$0$", feedback: "Zero lies on the fold itself." },
          { text: "$1$", feedback: "One is only one unit from the axis." },
          { text: "$3$", feedback: "Three is the output at 2. Look for an input." },
          { text: "$-2$", correct: true, feedback: "Both inputs are two units from zero and square to 4." },
        ],
      },
      review: [
        {
          question: "An upward-opening parabola has vertex $(3,-2)$. What is its minimum output?",
          choices: [
            { text: "$3$", feedback: "Three is the input at the bottom." },
            { text: "$-2$", correct: true, feedback: "The lowest point has vertical coordinate $-2$." },
            { text: "$2$", feedback: "Keep the sign of the vertical coordinate." },
            { text: "$-3$", feedback: "Use the second coordinate of the vertex." },
          ],
        },
        {
          question: "A parabola has zeros at 2 and 6. Where is its axis?",
          choices: [
            { text: "$x=4$", correct: true, feedback: "The midpoint is $(2+6)/2=4$, and the axis is vertical." },
            { text: "$x=2$", feedback: "Two is one of the roots." },
            { text: "$x=8$", feedback: "Divide that sum by 2 to find the midpoint." },
            { text: "$y=4$", feedback: "This would be a horizontal line." },
          ],
        },
        {
          question: "Which point shows a zero of a function?",
          choices: [
            { text: "$(0,3)$", feedback: "This is a vertical intercept with output 3." },
            { text: "$(1,2)$", feedback: "The output here is 2." },
            { text: "$(3,0)$", correct: true, feedback: "At input 3 the output is zero, so the point lies on the horizontal axis." },
            { text: "$(2,3)$", feedback: "Read the second coordinate. It needs to be zero." },
          ],
        },
      ],
      takeaways: [
        "The vertex is the turning point. The axis is the vertical line through it.",
        "Two distinct inputs with equal outputs have their midpoint on the axis.",
        "For equal input steps, quadratic outputs have constant nonzero second differences.",
      ],
    },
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
    related: ["quadratics", "factoring-quadratics", "completing-the-square"],
    intro: "Switch between standard, factored and vertex forms to read three different features of the same graph.",
    sections: [
      {
        title: "Which part of the equation answers your question?",
        text: "Take $y=x^2-4x+3$. Factoring gives $y=(x-1)(x-3)$, while completing the square gives $y=(x-2)^2-1$. Switch forms below. The curve stays put because every input still gives the same output.",
        diagram: "formFeatures",
      },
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
      title: "Read three clues from one curve",
      question: "What are the vertical intercept, zeros and vertex of $y=x^2-4x+3$?",
      steps: [
        "Set $x=0$ in standard form. The constant 3 remains, giving $(0,3)$.",
        "In $(x-1)(x-3)$, either factor can be zero. The two roots are 1 and 3.",
        "In $(x-2)^2-1$, the square is smallest at 2. The vertex is $(2,-1)$.",
      ],
    },
    moreExamples: [
      {
        title: "Read a translated parabola",
        question: "For $g(x)=-2(x+3)^2+8$, find the maximum and both zeros.",
        steps: [
          "The negative coefficient makes the curve open down. Its maximum is $8$ when $x=-3$.",
          "Set $g(x)=0$ and isolate the square to get $(x+3)^2=4$.",
          "Thus $x+3=2$ or $x+3=-2$. The zeros are $-1$ and $-5$, each two units from $-3$.",
        ],
      },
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
    lesson: {
      quick: {
        question: "Which form lets you read the roots 1 and 3 directly?",
        choices: [
          { text: "$(x-1)(x-3)$", correct: true, feedback: "Each factor gives one root when it equals zero." },
          { text: "$(x-2)^2-1$", feedback: "This shows the vertex directly. Look for a product with no extra term." },
          { text: "$x^2-4x+3$", feedback: "The constant gives the vertical intercept. Look for factors." },
          { text: "$x(x-4)+3$", feedback: "The added 3 keeps this from being a single product." },
        ],
      },
      review: [
        {
          question: "What is the vertical intercept of $y=2x^2+x+5$?",
          choices: [
            { text: "$(5,0)$", feedback: "Set the input to zero for a vertical intercept." },
            { text: "$(0,2)$", feedback: "Two multiplies a term that vanishes at zero." },
            { text: "$(0,5)$", correct: true, feedback: "Only the constant 5 survives when $x=0$." },
            { text: "$(0,1)$", feedback: "One is the linear coefficient. Its term vanishes at zero." },
          ],
        },
        {
          question: "What is the vertex of $y=(x+3)^2+2$?",
          choices: [
            { text: "$(3,2)$", feedback: "Solve $x+3=0$ for the input." },
            { text: "$(-3,2)$", correct: true, feedback: "The square vanishes at $-3$, leaving 2." },
            { text: "$(-3,-2)$", feedback: "The outside term adds 2." },
            { text: "$(2,-3)$", feedback: "The input that makes the square vanish goes first." },
          ],
        },
        {
          question: "Which rule has a maximum?",
          choices: [
            { text: "$x^2+1$", feedback: "Its positive leading coefficient gives a minimum." },
            { text: "$4-x^2$", correct: true, feedback: "Subtracting a square keeps every output at or below 4." },
            { text: "$2x^2$", feedback: "The multiplier 2 is positive, so this opens upward." },
            { text: "$(x-4)^2$", feedback: "A horizontal shift keeps the upward opening." },
          ],
        },
      ],
      takeaways: [
        "Standard form shows the vertical intercept through its constant term.",
        "Factored form shows the input values that give zero.",
        "Vertex form shows the turning point. Set the expression inside the square to zero to find its input.",
      ],
    },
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
    related: ["quadratic-forms", "completing-the-square", "equivalent-expressions"],
    intro: "See where the middle term comes from, then use a product of factors to find the roots of an equation.",
    sections: [
      {
        title: "How do the pieces fit into one rectangle?",
        text: "A rectangle with sides $x+2$ and $x+3$ can be split into four pieces. The two strips have areas $2x$ and $3x$. Together they give the middle term $5x$. The corner contributes $2\\times3=6$. The picture uses positive lengths, and the algebraic identity holds for every real $x$.",
        diagram: "factorTiles",
      },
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
      title: "Work backward from the pieces",
      question: "Solve $x^2+5x+6=0$.",
      steps: [
        "Look for two numbers with product 6 and sum 5. The pair 2 and 3 works.",
        "Rewrite the equation as $(x+2)(x+3)=0$. A product is zero only if at least one factor is zero.",
        "Solve $x+2=0$ or $x+3=0$. The roots are $-2$ and $-3$.",
      ],
    },
    moreExamples: [
      {
        title: "Factor by grouping",
        question: "Solve $6x^2+x-2=0$.",
        steps: [
          "The target product is $6(-2)=-12$ and the sum is $1$. Choose $4$ and $-3$.",
          "Rewrite as $6x^2+4x-3x-2=0$. Group to get $2x(3x+2)-(3x+2)=0$.",
          "The product $(2x-1)(3x+2)$ vanishes at $x=1/2$ or $x=-2/3$.",
        ],
      },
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
    lesson: {
      quick: {
        question: "Which pair adds to 5 and multiplies to 6?",
        choices: [
          { text: "1 and 6", feedback: "Their product works, but their sum is 7." },
          { text: "1 and 4", feedback: "Their sum works, but their product is 4." },
          { text: "2 and 3", correct: true, feedback: "The sum is 5 and the product is 6." },
          { text: "$-2$ and $-3$", feedback: "The product is positive 6, but their sum is negative 5." },
        ],
      },
      review: [
        {
          question: "What makes the factor $x+4$ zero?",
          choices: [
            { text: "$-4$", correct: true, feedback: "Adding 4 to $-4$ gives zero." },
            { text: "$4$", feedback: "Positive 4 would make the factor equal 8." },
            { text: "$0$", feedback: "At zero the factor still equals 4." },
            { text: "$1/4$", feedback: "A reciprocal undoes multiplication. Here we need to undo addition." },
          ],
        },
        {
          question: "Which pair solves $(x-1)(x-5)=0$?",
          choices: [
            { text: "$-1,-5$", feedback: "Solve each subtraction separately." },
            { text: "$0,5$", feedback: "At zero neither factor is zero." },
            { text: "$1,-5$", feedback: "The second factor needs positive 5." },
            { text: "$1,5$", correct: true, feedback: "The first factor vanishes at 1 and the second at 5." },
          ],
        },
        {
          question: "What is the first useful step for $x^2=3x$ if you want to keep every solution?",
          choices: [
            { text: "Divide by $x$", feedback: "Division by $x$ loses the possible solution zero." },
            { text: "Subtract $3x$ from both sides", correct: true, feedback: "Now $x^2-3x=0$ factors as $x(x-3)=0$." },
            { text: "Set $3x=0$ only", feedback: "The product rule needs a product equal to zero first." },
            { text: "Replace $x^2$ with $2x$", feedback: "Squaring multiplies $x$ by itself." },
          ],
        },
      ],
      takeaways: [
        "Put zero on one side before applying the zero-product property.",
        "For $x^2+bx+c$, the two constants in the factors add to $b$ and multiply to $c$.",
        "Check by expanding the factors and by substituting the roots.",
      ],
    },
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
    related: ["quadratic-forms", "factoring-quadratics", "quadratic-formula"],
    intro: "Build a perfect square by filling a missing corner. Use the result to find a vertex or solve an equation.",
    sections: [
      {
        title: "Why halve the middle coefficient?",
        text: "Start with a square of area $x^2$. Split $4x$ into two equal strips of area $2x$ and place one on each side of the square. The gap is 2 units wide and 2 units tall. Fill it to see why adding 4 makes a square of side $x+2$.",
        diagram: "squareTiles",
      },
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
      title: "Fill the corner and keep the value",
      question: "Rewrite $x^2+4x+1$ in vertex form.",
      steps: [
        "Half of 4 is 2. Square 2 to find the missing corner area of 4.",
        "Add and subtract 4 so the total stays the same. Group the first three terms as $(x^2+4x+4)-4+1$.",
        "The result is $(x+2)^2-3$. At $x=-2$ the square is zero, so the minimum is $-3$.",
      ],
    },
    moreExamples: [
      {
        title: "Find a minimum exactly",
        question: "Find the vertex of $y=2x^2-12x+11$.",
        steps: [
          "Factor the first two terms to get $2(x^2-6x)+11$. Half of $-6$ is $-3$, whose square is $9$.",
          "Use $x^2-6x=(x-3)^2-9$. Then $y=2(x-3)^2-18+11=2(x-3)^2-7$.",
          "The vertex is $(3,-7)$. The positive multiplier makes $-7$ the minimum.",
        ],
      },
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
    lesson: {
      quick: {
        question: "What fills the gap in $x^2+4x+\\square=(x+2)^2$?",
        choices: [
          { text: "$2$", feedback: "Two is the side length of the missing square." },
          { text: "$4$", correct: true, feedback: "The missing square has area $2\\times2=4$." },
          { text: "$8$", feedback: "Multiply the two equal side lengths." },
          { text: "$16$", feedback: "Halve the coefficient before squaring it." },
        ],
      },
      review: [
        {
          question: "Which number completes the square in $x^2+6x$?",
          choices: [
            { text: "$3$", feedback: "Three is half the coefficient. Square it next." },
            { text: "$6$", feedback: "The coefficient itself describes the two strips together." },
            { text: "$36$", feedback: "You squared the full coefficient. Split it in half first." },
            { text: "$9$", correct: true, feedback: "Half of 6 is 3 and $3^2=9$." },
          ],
        },
        {
          question: "Which expression equals $x^2+8x$?",
          choices: [
            { text: "$(x+4)^2-16$", correct: true, feedback: "Expanding gives $x^2+8x+16-16$." },
            { text: "$(x+4)^2$", feedback: "The square adds a constant 16 that still needs to be removed." },
            { text: "$(x-4)^2-16$", feedback: "The middle term would be negative." },
            { text: "$(x+8)^2-64$", feedback: "The middle term would be $16x$." },
          ],
        },
        {
          question: "Adding 9 inside $2(x^2+6x)$ increases the whole expression by how much?",
          choices: [
            { text: "$9$", feedback: "The outside factor multiplies the new term too." },
            { text: "$11$", feedback: "The outside 2 multiplies the group." },
            { text: "$18$", correct: true, feedback: "The extra amount is $2\\times9=18$." },
            { text: "$3$", feedback: "Three is the side of the added square before scaling." },
          ],
        },
      ],
      takeaways: [
        "With a leading coefficient of 1, halve the coefficient of $x$ and square the result.",
        "Balance the addition by subtracting the same amount in an expression, or adding it to both sides of an equation.",
        "If a multiplier sits outside the group, include it when calculating the adjustment.",
      ],
    },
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
    leadVideo: {
      title: "SAT quadratic solution sets | SAT Prep Askerra",
      url: "https://www.youtube.com/watch?v=NeLsDUFgN4A",
    },
    related: ["factoring-quadratics", "completing-the-square", "lines-and-parabolas"],
    intro: "How far can you lift a parabola before it loses its last real root? Use the discriminant to find a missing coefficient or an entire range of possible values.",
    sections: [
      {
        title: "What can the graph tell you before you solve?",
        text: "For $ax^2+bx+c=0$ with $a\\ne0$, the discriminant $D=b^2-4ac$ is the number under the square root in the quadratic formula. Compare three curves of the form $y=x^2+c$. Raising the curve brings its two zeros together, then lifts it clear of the horizontal axis.",
        diagram: "discriminant",
      },
      {
        title: "Identify signed coefficients",
        text: "Write $ax^2+bx+c=0$ first. In $3x^2-5x+1=0$, the coefficients are $3,-5,1$. Use parentheses around a negative coefficient when substituting. This keeps $b^2$ positive even when $b$ is negative.",
      },
      {
        title: "Count real roots before solving",
        text: "The discriminant is $D=b^2-4ac$. A positive $D$ gives two distinct real roots, zero gives one repeated real root, and a negative $D$ gives no real roots. On the graph of the quadratic these cases correspond to crossing the horizontal axis twice, touching it once, or missing it.",
      },
      {
        title: "Find the boundary between cases",
        text: "A parameter is a number held fixed while you solve for $x$. In $x^2-4x+k=0$, the discriminant is $16-4k$. It vanishes at $k=4$, where the graph just touches the axis. Below 4 there are two roots and above 4 there are none. If a parameter multiplies $x^2$, first check whether it can be zero. In that case the equation is no longer quadratic.",
      },
      {
        title: "Recover a coefficient from two roots",
        text: "Roots $r$ and $s$ give the factored form $a(x-r)(x-s)$. Expanding gives $ax^2-a(r+s)x+ars$. The linear coefficient is $-a(r+s)$ and the constant is $ars$. Keep the leading factor even when both roots are known.",
      },
      {
        title: "Keep the whole numerator together",
        text: "The solutions are $x=\\frac{-b\\pm\\sqrt{D}}{2a}$. The denominator divides both terms in the numerator. If a question asks for the distance between two real roots, subtract the solutions. The shared midpoint cancels, leaving $\\sqrt{D}/|a|$.",
      },
    ],
    example: {
      title: "Count roots without solving",
      question: "How many real roots does $x^2-4=0$ have?",
      steps: [
        "Read the signed coefficients. Here $a=1$, $b=0$ because the linear term is missing, and $c=-4$.",
        "Compute $D=0^2-4(1)(-4)=16$. A positive discriminant gives two distinct real roots.",
        "Check directly. Both $2$ and $-2$ square to 4.",
      ],
    },
    moreExamples: [
      {
        title: "Find the exact roots",
        question: "Solve $3x^2-5x+1=0$.",
        steps: [
          "Compute $D=(-5)^2-4(3)(1)=13$. There are two real roots.",
          "Substitute into the formula to get $x=(5\\pm\\sqrt{13})/6$.",
          "Both roots are positive. As a check, their sum is $10/6=5/3$, which equals $-b/a$.",
        ],
      },
      {
        title: "Choose a parameter for one solution",
        question:
          "For what $k$ does $2x^2+8x+k=0$ have exactly one real solution?",
        steps: [
          "A repeated root requires $8^2-4(2)k=0$. This gives $64-8k=0$, hence $k=8$.",
          "Substituting gives $2(x+2)^2=0$. The single solution is $-2$.",
        ],
      },
      {
        title: "Find the first integer beyond a threshold",
        question: "What is the least integer $k$ for which $x^2+6x+k=0$ has no real roots?",
        steps: [
          "Require $D=36-4k<0$. Subtract 36 and divide by negative 4, reversing the inequality to get $k>9$.",
          "The least integer is 10. At 9 the equation is $(x+3)^2=0$, which still has one real root.",
          "At 10 the left side is $(x+3)^2+1$, always positive. That confirms the answer.",
        ],
      },
      {
        title: "Use the sum of the roots",
        question: "A quadratic $2x^2+bx-12$ has zeros 3 and $-2$. Find $b$.",
        steps: [
          "Write $2(x-3)(x+2)$. The leading factor keeps the coefficient of $x^2$ equal to 2.",
          "Expand to get $2x^2-2x-12$. The missing coefficient is $-2$.",
        ],
      },
    ],
    pitfall:
      "The symbol $\\pm$ produces two candidates when the radical is positive. Keep the radical exact if the problem asks for an exact value.",
    lesson: {
      quick: {
        question: "Which value of $c$ makes $x^2+c=0$ have exactly one real solution?",
        choices: [
          { text: "$-1$", feedback: "Both 1 and negative 1 would work." },
          { text: "$0$", correct: true, feedback: "Only zero squares to zero. The graph touches the axis once." },
          { text: "$1$", feedback: "A square plus 1 is always positive." },
          { text: "$4$", feedback: "A real square cannot equal negative 4." },
        ],
      },
      review: [
        {
          question: "For $x^2-4x+k=0$, the discriminant is $16-4k$. Which $k$ gives no real roots?",
          choices: [
            { text: "$0$", feedback: "The discriminant stays positive at 16." },
            { text: "$3$", feedback: "This gives 4, so there are two real roots." },
            { text: "$4$", feedback: "This makes the discriminant zero, giving one root." },
            { text: "$5$", correct: true, feedback: "The discriminant becomes negative 4, ruling out real roots." },
          ],
        },
        {
          question: "If $D=20-4k$, when does the quadratic have two distinct real roots?",
          choices: [
            { text: "$k<5$", correct: true, feedback: "Below 5 the discriminant is positive." },
            { text: "$k=5$", feedback: "Equality makes the roots coincide." },
            { text: "$k>5$", feedback: "Above 5 the discriminant is negative." },
            { text: "$k\\le5$", feedback: "The endpoint gives only one distinct root." },
          ],
        },
        {
          question: "The roots of $x^2+bx+6=0$ are 2 and 3. What is $b$?",
          choices: [
            { text: "$5$", feedback: "The sum is 5. The linear coefficient is its opposite here." },
            { text: "$6$", feedback: "Six is the product of the roots and the constant term." },
            { text: "$-5$", correct: true, feedback: "Expanding the two factors gives x squared minus 5x plus 6." },
            { text: "$-6$", feedback: "Use the sum for the linear coefficient." },
          ],
        },
      ],
      takeaways: [
        "Find the repeated-root boundary, then test which side gives the required sign. Check any value that removes the squared term.",
        "Put the equation in standard form and include each coefficient’s sign.",
        "Positive, zero and negative discriminants give two, one and zero distinct real roots, respectively.",
        "Use $x=\\frac{-b\\pm\\sqrt{D}}{2a}$ to find the roots. Divide the whole numerator by $2a$.",
      ],
    },
    check: {
      question: "How many real solutions does $5x^2+2x+1=0$ have?",
      solution: "$D=2^2-4(5)(1)=-16$, so there are no real solutions.",
    },
    moreChecks: [
      { question: "If $D=16$, how many distinct real roots are there?", solution: "Two. The square root is nonzero, so the plus and minus choices differ." },
      { question: "What is $b$ in $2x^2-5x+3=0$?", solution: "$-5$. The coefficient of $x$ is negative 5." },
      { question: "Which value of $D$ means the graph touches the horizontal axis once?", solution: "$0$. The radical vanishes, so both formula branches give the same root." },
      { question: "If $a=3$, what is the denominator in the quadratic formula?", solution: "$6$. Use $2a=2(3)=6$." },
      {
        question:
          "For which $c$ does $x^2-6x+c=0$ have two distinct real roots?",
        solution: "Require $36-4c>0$. Dividing by 4 gives $c<9$.",
      },
    ],
    skill: "Quadratics with unknown parameters",
  },
  {
    slug: "building-a-quadratic",
    skillCode: null,
    relatedVideoSkills: ["FUNC.QUADRATIC_FORMS"],
    title: "Building a quadratic from clues",
    related: ["quadratics", "quadratic-forms", "factoring-quadratics"],
    intro: "Use roots or a vertex to choose a quadratic form, then find the multiplier that fits one more point.",
    sections: [
      {
        title: "Do two roots fix the whole curve?",
        text: "Every rule $y=a(x-1)(x-3)$ with $a\\ne0$ has zeros at 1 and 3. Change $a$ from 1 to 2. Each nonzero output doubles, but the zeros stay fixed. A point away from the horizontal axis can tell you which curve to use.",
        diagram: "rootScale",
      },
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
      title: "Use a point between the roots",
      question: "The zeros are 1 and 3. The graph passes through $(2,-2)$. Find the equation.",
      steps: [
        "Use the roots to write $y=a(x-1)(x-3)$. Leave $a$ unknown.",
        "Substitute the extra point. This gives $-2=a(2-1)(2-3)=-a$.",
        "So $a=2$ and $y=2(x-1)(x-3)$. Checking $x=2$ gives $-2$ as required.",
      ],
    },
    moreExamples: [
      {
        title: "Use roots and a vertical intercept",
        question:
          "A parabola has zeros at $-2$ and $4$ and passes through $(0,16)$. What is its maximum output?",
        steps: [
          "Use $f(x)=a(x+2)(x-4)$. Substitution gives $16=-8a$, so $a=-2$ and the parabola opens downward.",
          "The midpoint of the roots gives the vertex input $x=1$.",
          "Evaluate $f(1)=-2(3)(-3)=18$. The maximum output is 18.",
        ],
      },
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
    lesson: {
      quick: {
        question: "Changing $a$ from 1 to 2 in $a(x-1)(x-3)$ leaves which feature unchanged?",
        choices: [
          { text: "The minimum output", feedback: "The minimum changes from $-1$ to $-2$." },
          { text: "The two zeros", correct: true, feedback: "Multiplying zero by either number gives zero." },
          { text: "The vertical intercept", feedback: "At zero the value changes from 3 to 6." },
          { text: "The output at 2", feedback: "The output at 2 doubles in magnitude." },
        ],
      },
      review: [
        {
          question: "Which factor gives a root of $-4$?",
          choices: [
            { text: "$x+4$", correct: true, feedback: "At $x=-4$ the sum is zero." },
            { text: "$x-4$", feedback: "This vanishes at positive 4." },
            { text: "$4x$", feedback: "This vanishes at zero." },
            { text: "$x+1$", feedback: "This vanishes at negative 1." },
          ],
        },
        {
          question: "Which point helps determine $a$ in $y=a(x-1)(x-3)$?",
          choices: [
            { text: "$(1,0)$", feedback: "The factor $x-1$ is zero, which hides the multiplier." },
            { text: "$(3,0)$", feedback: "The factor $x-3$ is zero here." },
            { text: "$(2,-2)$", correct: true, feedback: "At 2 the factors multiply to $-1$, so the height determines $a$." },
            { text: "Either root alone", feedback: "Both roots are already built into the factors." },
          ],
        },
        {
          question: "Which form uses the vertex $(2,5)$ directly?",
          choices: [
            { text: "$a(x+2)^2+5$", feedback: "The square vanishes at negative 2." },
            { text: "$a(x-5)^2+2$", feedback: "The vertex coordinates are reversed." },
            { text: "$a(x-2)^2-5$", feedback: "This puts the vertex below the horizontal axis." },
            { text: "$a(x-2)^2+5$", correct: true, feedback: "At $x=2$ the square vanishes, leaving 5." },
          ],
        },
      ],
      takeaways: [
        "Build a factor $x-r$ for each known root $r$.",
        "With a known vertex $(h,k)$, start from $a(x-h)^2+k$.",
        "Keep $a$ unknown until an independent clue fixes it.",
      ],
    },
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
    related: ["building-linear-models", "quadratic-formula", "nonlinear-equations-and-systems"],
    intro: "Find shared points of a line and a parabola, and explain how moving the line changes the number of solutions.",
    sections: [
      {
        title: "What happens when the line slides down?",
        text: "Compare the parabola $y=x^2$ with the line $y=2x$. The graphs meet at two points. Keep the slope at 2 and lower the line one unit at a time. The crossings merge into a single point of contact, called a tangent point, before disappearing.",
        diagram: "lineContacts",
      },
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
      title: "Find both coordinates",
      question: "Where do $y=x^2$ and $y=2x$ meet?",
      steps: [
        "At the same input, the outputs must match. Write $x^2=2x$.",
        "Subtract $2x$ and factor. The equation $x(x-2)=0$ gives $x=0$ or $x=2$.",
        "Use $y=2x$ for the heights. The two points are $(0,0)$ and $(2,4)$.",
      ],
    },
    moreExamples: [
      {
        title: "Find both intersection points",
        question: "Where do $y=x^2-3x+2$ and $y=x+2$ intersect?",
        steps: [
          "Equating the outputs gives $x^2-3x+2=x+2$, or $x(x-4)=0$.",
          "The two inputs are $0$ and $4$. Using the line gives heights $2$ and $6$.",
          "Report the points $(0,2)$ and $(4,6)$. Each pair satisfies both original equations.",
        ],
      },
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
    lesson: {
      quick: {
        question: "If a shared input is 2 and the line is $y=2x$, which point is the intersection there?",
        choices: [
          { text: "$(4,2)$", feedback: "Write the input first." },
          { text: "$(2,2)$", feedback: "The height is twice the input." },
          { text: "$(2,4)$", correct: true, feedback: "Substituting 2 gives $y=4$, so the point is $(2,4)$." },
          { text: "$(2,0)$", feedback: "Zero is the line’s height at input zero." },
        ],
      },
      review: [
        {
          question: "What equation finds the intersections of $y=x^2$ and $y=x+2$?",
          choices: [
            { text: "$x^2=0$", feedback: "That finds where the parabola meets the horizontal axis." },
            { text: "$x^2=x+2$", correct: true, feedback: "Both expressions must give the same height at an intersection." },
            { text: "$x+2=0$", feedback: "That finds a zero of the line alone." },
            { text: "$x^2=2$", feedback: "The line’s output also depends on $x$." },
          ],
        },
        {
          question: "How many times does a tangent line meet a parabola?",
          choices: [
            { text: "Once", correct: true, feedback: "A tangent touches at one point, corresponding to a repeated root." },
            { text: "Twice", feedback: "Two crossings would give distinct roots." },
            { text: "Never", feedback: "A tangent has a point of contact." },
            { text: "Infinitely often", feedback: "The line and the parabola have different shapes." },
          ],
        },
        {
          question: "Which horizontal line misses $y=x^2$?",
          choices: [
            { text: "$y=4$", feedback: "At both 2 and $-2$ the height is 4." },
            { text: "$y=0$", feedback: "The curve touches this line at its vertex." },
            { text: "$y=1$", feedback: "The curve reaches 1 at two inputs." },
            { text: "$y=-1$", correct: true, feedback: "Every real square is nonnegative, so the curve cannot reach this line." },
          ],
        },
      ],
      takeaways: [
        "Set the two expressions for $y$ equal to find shared inputs.",
        "A repeated root means one point of contact. It can occur away from the vertex.",
        "Substitute every real solution back to find its height.",
      ],
    },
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
    related: ["quadratics", "quadratic-forms", "building-linear-models"],
    intro: "Turn a real constraint into a quadratic and find the best answer that the situation allows.",
    sections: [
      {
        title: "Same fence, different gardens",
        text: "You have 12 meters of fence for all four sides of a rectangle. Opposite sides match, so one length and one width add to 6 meters. Make the width $w$ and the length $6-w$. Compare two layouts. Both use the whole fence, but they enclose different areas.",
        diagram: "fenceArea",
      },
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
      title: "Find the largest area",
      question: "Which rectangle gives the most area with 12 meters of fence?",
      steps: [
        "Multiply the sides. The area in square meters is $A(w)=w(6-w)=6w-w^2$.",
        "Rewrite it as $A(w)=9-(w-3)^2$. A square is never negative, so the area can reach at most 9.",
        "At $w=3$ the other side is also 3. The square uses 12 meters of fence and encloses 9 square meters.",
      ],
    },
    moreExamples: [
      {
        title: "Maximize a fenced area",
        question:
          "A gardener has 24 meters of fence for three sides of a rectangle against a wall. What dimensions maximize the area?",
        steps: [
          "Let $w$ be the length of each of the two sides perpendicular to the wall. The third side is $24-2w$, so $0<w<12$.",
          "Area is $A=w(24-2w)=-2(w-6)^2+72$. The vertex is feasible at $w=6$.",
          "The third side is 12 meters. The maximum area is 72 square meters for a 6-by-12-meter garden.",
        ],
      },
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
    lesson: {
      quick: {
        question: "A rectangle has perimeter 12 m. If its width is 2 m, what is its length?",
        choices: [
          { text: "10 m", feedback: "The perimeter includes each side twice." },
          { text: "4 m", correct: true, feedback: "One width and one length total 6 meters. Subtract 2 to get 4." },
          { text: "6 m", feedback: "Six is the sum of a width and a length." },
          { text: "8 m", feedback: "Eight is the total length of both remaining sides." },
        ],
      },
      review: [
        {
          question: "What is the area of a 3 m by 3 m garden?",
          choices: [
            { text: "6 m²", feedback: "Adding the side lengths gives half the perimeter." },
            { text: "12 m²", feedback: "Twelve is the perimeter in meters." },
            { text: "3 m²", feedback: "Multiply the two dimensions to find area." },
            { text: "9 m²", correct: true, feedback: "Three rows of three square meters make 9 square meters." },
          ],
        },
        {
          question: "What is the maximum output of $A(w)=9-(w-3)^2$ for $0<w<6$?",
          choices: [
            { text: "$3$", feedback: "Three is the input at the peak." },
            { text: "$6$", feedback: "Six is the sum of the two side lengths." },
            { text: "$9$", correct: true, feedback: "The subtracted square is zero at 3, leaving 9." },
            { text: "$12$", feedback: "Subtracting a square cannot raise the value above 9." },
          ],
        },
        {
          question: "A model peaks at 8, but only inputs from 0 through 6 are allowed. Which input is closest to 8?",
          choices: [
            { text: "$6$", correct: true, feedback: "Six is the largest allowed value and lies closest to 8." },
            { text: "$8$", feedback: "The peak itself is outside the allowed interval." },
            { text: "$0$", feedback: "Zero is the farthest allowed endpoint." },
            { text: "$7$", feedback: "Seven is closer, but the interval ends at 6." },
          ],
        },
      ],
      takeaways: [
        "Use the constraint to express both quantities with one variable.",
        "A downward-opening parabola reaches its peak at the vertex if that input is allowed.",
        "Check the allowed interval, whole-number limits and units before reporting the optimum.",
      ],
    },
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
