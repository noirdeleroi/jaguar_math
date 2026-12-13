import type { Chapter } from "./sat-textbook";

export const numberLessons: Chapter[] = [
  {
    slug: "signed-integers",
    skillCode: "NUM.INTEGER_OPS",
    title: "Adding, subtracting, and multiplying signed numbers",
    intro:
      "Picture a number line with zero as street level. A negative position tells you where you are, while a signed change tells you how far to move.",
    sections: [
      {
        title: "Follow the change",
        text: "Adding a negative moves left. Subtracting reverses the direction of a change, so removing a fall of 4 moves you up 4. Write $a-b=a+(-b)$ to make the motion explicit.",
      },
      {
        title: "Track signs in products",
        text: "Each negative factor reverses the sign of a nonzero product. Pair negative factors before multiplying the magnitudes. Division follows the same sign rule.",
      },
    ],
    example: {
      question:
        "A lift starts on level $-3$, descends two levels three times, then rises 5 levels. Where does it stop?",
      steps: [
        "Three descents give $3(-2)=-6$, taking the lift to $-9$.",
        "The rise gives $-9+5=-4$. The net change was one level down.",
      ],
    },
    pitfall:
      "Subtracting a negative reverses a direction. Adding two negative numbers keeps both moves to the left.",
    check: {
      question: "Evaluate $-12/3-(-7)$.",
      solution: "The quotient is $-4$. Adding 7 brings the result to 3.",
    },
  },
  {
    slug: "fractions-and-mixed-numbers",
    skillCode: "NUM.FRACTIONS",
    title: "Calculating with fractions and mixed numbers",
    intro:
      "A denominator names the size of a piece. You can count pieces together once they have the same size.",
    sections: [
      {
        title: "Rename before adding",
        text: "Convert $2\\tfrac13$ into seven thirds by counting six thirds in the two wholes. To add fourths, rename both fractions in twelfths. Multiply numerator and denominator by the same factor to preserve each value.",
      },
      {
        title: "Divide by counting portions",
        text: "The quotient $a/b$ asks how many portions of size $b$ fit into $a$. Multiplying by the reciprocal of a nonzero divisor counts those portions, including partial ones.",
      },
    ],
    example: {
      question:
        "You have $2\\tfrac14$ cups of flour and use $\\tfrac34$ cup per batch. How many batches can you make?",
      steps: [
        "Rename the total as $9/4$ cups. Each batch takes three of those fourths.",
        "Compute $(9/4)(4/3)=3$. Three batches use all nine fourths.",
      ],
    },
    pitfall:
      "Only the divisor is inverted when dividing fractions. Check your result by multiplying it by the portion size.",
    check: {
      question: "What is $1\\tfrac12-\\tfrac23$?",
      solution: "Use sixths. The difference is $9/6-4/6=5/6$.",
    },
  },
  {
    slug: "decimal-operations",
    skillCode: "NUM.DECIMALS",
    title: "Decimal operations and place value",
    intro:
      "A decimal point marks the boundary between units and tenths. Use that boundary to keep track of what each digit counts.",
    sections: [
      {
        title: "Align matching places",
        text: "Write $3.4$ as $3.40$ when subtracting hundredths. The trailing zero lets you regroup a tenth as ten hundredths without changing the value.",
      },
      {
        title: "Scale a product or quotient",
        text: "In $0.3(0.04)$ the factors count tenths and hundredths, so the product counts thousandths. In division, scale both numbers by the same power of ten to make the divisor a whole number.",
      },
    ],
    example: {
      question:
        "A roll of ribbon is 4.8 meters long. How many 0.16-meter strips fit?",
      steps: [
        "Scale both lengths by 100 to work in centimeters. The quotient becomes $480/16$.",
        "There are 30 strips. Multiplying $30(0.16)$ returns 4.8 meters.",
      ],
    },
    pitfall:
      "Moving only the divisor’s decimal point changes the quotient. Record both scaled values.",
    check: {
      question: "Calculate $2.5(0.06)+0.4$.",
      solution:
        "The product is 150 thousandths, or 0.15. Add 0.40 to obtain 0.55.",
    },
  },
  {
    slug: "estimation-and-bounds",
    skillCode: "NUM.ESTIMATION",
    title: "Estimating answers and checking bounds",
    intro:
      "A quick estimate can catch a misplaced zero. When a decision depends on a cutoff, choose rounding directions that give a reliable bound.",
    sections: [
      {
        title: "Choose friendly numbers",
        text: "For $398/19.8$, use $400/20$ to predict an answer near 20. Compare the estimate with the size and units of your exact answer before accepting it.",
      },
      {
        title: "Make a conservative decision",
        text: "Rounding every positive cost up gives a ceiling on the total. If that ceiling fits the budget, the actual costs fit too. If the ceiling exceeds the budget, refine the estimate before deciding.",
      },
    ],
    example: {
      question:
        "Can 17 notebooks costing 2.89 dollars each fit a 50-dollar budget before tax?",
      steps: [
        "Rounding to 3 gives a ceiling of 51 dollars, too loose to decide.",
        "Round up to 2.90 instead. The ceiling is $17(2.90)=49.30$, so the budget covers them.",
      ],
    },
    pitfall:
      "Rounding to the nearest value can move either way. Pick a direction when you need a guarantee.",
    check: {
      question: "Is $49.8(6.02)$ greater than 250?",
      solution:
        "Both factors exceed 49 and 6 respectively. Their product exceeds $49(6)=294$, so yes.",
    },
  },
  {
    slug: "classifying-real-numbers",
    skillCode: "NUM.REAL_NUMBERS",
    title: "Comparing rational and irrational numbers",
    intro:
      "Numbers can look different and still belong to the same set. A fraction, an integer, and a repeating decimal can all represent rational values.",
    sections: [
      {
        title: "Test for a ratio of integers",
        text: "A rational number has a terminating or eventually repeating decimal. For $x=0.272727\\ldots$, subtracting $x$ from $100x$ leaves $99x=27$, so $x=3/11$.",
      },
      {
        title: "Order roots without rounding",
        text: "Squaring preserves order for nonnegative numbers. Compare a positive square root with a positive decimal by squaring both. For negative numbers, the one with larger magnitude sits farther left.",
      },
    ],
    example: {
      question: "Which is larger, $\\sqrt{7}$ or $2.65$?",
      steps: [
        "Both are positive. Compare 7 with $2.65^2=7.0225$.",
        "The decimal is larger. It equals $53/20$, while the square root of the nonsquare integer 7 is irrational.",
      ],
    },
    pitfall:
      "A long calculator display gives too few digits to prove that a decimal never repeats.",
    check: {
      question:
        "Classify $\\sqrt{49}/2$ and place it between consecutive integers.",
      solution: "It equals $7/2=3.5$, a rational number between 3 and 4.",
    },
  },
  {
    slug: "function-notation",
    skillCode: "FUNC.CONCEPT",
    title: "Understanding inputs, outputs, and function notation",
    intro:
      "Think of a function as a lookup rule. Once you choose an allowed input, you must be able to report exactly one output.",
    sections: [
      {
        title: "Test the input column",
        text: "Two inputs may produce the same output. Trouble arises when one input points to two different outputs. On a graph a vertical line through that input would meet two points.",
      },
      {
        title: "Read the parentheses",
        text: "The notation $f(3)$ asks for the output at 3. To find $f(a+1)$, replace every occurrence of the input with the entire expression $a+1$, keeping parentheses around it.",
      },
    ],
    example: {
      question: "For $f(x)=x^2-2x$, how does $f(4)$ compare with $f(-2)$?",
      steps: [
        "Compute $f(4)=16-8=8$. For the other input, $f(-2)=4+4=8$.",
        "Both inputs produce 8. Each input still has exactly one output, so this is consistent with a function.",
      ],
    },
    pitfall:
      "In $f(x+1)$ the change happens before evaluation. In $f(x)+1$ it happens afterward.",
    check: {
      question: "If $g(x)=3x-1$, find $g(a+2)$.",
      solution: "Substitute the whole input. This gives $3(a+2)-1=3a+5$.",
    },
  },
];

export const linearLessons: Chapter[] = [
  {
    slug: "linear-word-problems",
    skillCode: "ALG.LINEAR_EQ_CONTEXT",
    title: "Writing a linear equation from a story",
    intro:
      "Separate the starting amount from the change per unit. The unknown tells you how many times that change occurs.",
    sections: [
      {
        title: "Choose a variable with units",
        text: "If a tank drains each minute, let $t$ count minutes. Multiplying liters per minute by minutes produces liters, so you can combine the result with the starting volume.",
      },
      {
        title: "Translate the ending condition",
        text: "Write an expression for the amount after $t$ minutes. Decreasing quantities use a negative rate. Set your expression equal to the target amount and check the answer against any time or capacity limits.",
      },
    ],
    example: {
      question:
        "A tank starts with 92 liters and drains at 3.5 liters each minute. When will 29 liters remain?",
      steps: [
        "The amount is $92-3.5t$. Set it equal to 29. The total drained must be $92-29=63$ liters.",
        "Divide $63/3.5=18$ minutes. At that time the tank still contains 29 liters.",
      ],
    },
    pitfall:
      "A target amount remaining differs from the amount removed. Label both before dividing.",
    check: {
      question:
        "A gym charges 15 dollars to join and 8 per visit. How many visits cost 71 dollars in total?",
      solution:
        "Subtract the joining fee to get 56 dollars for visits. Dividing by 8 gives 7 visits.",
    },
    skill: "Linear equations in one variable",
  },
  {
    slug: "compound-inequalities",
    skillCode: "ALG.COMPOUND_INEQUALITIES",
    title: "Compound inequalities and interval notation",
    intro:
      "A temperature rule can require a value to meet two limits at once. An alarm might activate when either limit is broken. The connecting word determines which values to keep.",
    sections: [
      {
        title: "Intersect conditions joined by “and”",
        text: "Keep the overlap. In $2<x\\le5$, every allowed number is above 2 and at most 5. Parentheses exclude an endpoint and brackets include it, giving $(2,5]$.",
      },
      {
        title: "Combine alternatives joined by “or”",
        text: "Keep every value satisfying either condition. For $x<1$ or $x\\ge4$, shade two rays. The gap contains the numbers that satisfy neither condition.",
      },
    ],
    example: {
      question: "Solve $-3\\le 5-2x<9$.",
      steps: [
        "Subtract 5 across the chain to get $-8\\le-2x<4$.",
        "Dividing by $-2$ reverses both signs. Write $4\\ge x>-2$ in increasing order as $(-2,4]$.",
      ],
    },
    pitfall:
      "Reversing both signs also changes which endpoint comes first. Test each boundary in the original inequality.",
    check: {
      question:
        "Write the solution of $x+1<0$ or $2x\\ge6$ in interval notation.",
      solution:
        "The rays are $x<-1$ and $x\\ge3$, giving $(-\\infty,-1)\\cup[3,\\infty)$.",
    },
    skill: "Linear inequalities in one or two variables",
  },
  {
    slug: "matching-tables-and-graphs",
    skillCode: "FUNC.MULTIPLE_REPRESENTATIONS",
    title: "Matching a story, table, graph, and equation",
    intro:
      "Different representations highlight different information. To connect them, follow one input and its output through all four versions.",
    sections: [
      {
        title: "Label the axes and columns",
        text: "In a story about distance over time, put time on the horizontal axis and distance on the vertical axis. A table row then becomes a point with those coordinates.",
      },
      {
        title: "Check a starting value and a rate",
        text: "For a linear pattern, recover the change in output per input unit from two rows. Use the equation to predict another row and compare the graph’s intercept with the starting amount.",
      },
    ],
    example: {
      question:
        "A tank holds 14 liters after 2 minutes and 26 after 5. It fills at a constant rate. Which line describes it?",
      steps: [
        "The rate is $(26-14)/(5-2)=4$ liters per minute. Go back two minutes from 14 to find 6 liters at time zero.",
        "The equation is $V=6+4t$. Its graph starts at $(0,6)$ and contains both given points.",
      ],
    },
    pitfall:
      "The first row may occur after the process starts. Look for the input zero before reading an intercept.",
    check: {
      question:
        "A line passes through $(1,7)$ and $(3,11)$. What table row belongs at zero?",
      solution:
        "The rate is 2 per input. Step back from 7 to get the row $(0,5)$.",
    },
    skill: "Linear functions",
  },
  {
    slug: "average-rate-of-change",
    skillCode: "FUNC.RATE_CHANGE",
    title: "Average rate of change over an interval",
    intro:
      "A changing rate can be summarized by a single constant rate that gives the same total change over the interval.",
    sections: [
      {
        title: "Compare the endpoints",
        text: "Subtract the starting output from the ending output. Divide by the corresponding change in input. On a graph this quotient is the slope of the line joining the two endpoints.",
      },
      {
        title: "Keep the units and sign",
        text: "A change in meters divided by a change in seconds gives meters per second. A negative rate means the ending value is lower, even if the quantity increased during part of the interval.",
      },
    ],
    example: {
      question:
        "A ball’s height is $h(t)=12t-2t^2$ meters. Find its average rate of change from 1 to 4 seconds.",
      steps: [
        "The heights are $h(1)=10$ and $h(4)=16$. The net change is 6 meters over 3 seconds.",
        "Divide to get 2 meters per second. The ball reaches a peak during the interval, so its speed varies along the way.",
      ],
    },
    pitfall:
      "Divide by elapsed time. The ending time alone works only when timing starts at zero.",
    check: {
      question: "Find the average rate of change of $x^2$ from $-2$ to 3.",
      solution:
        "The outputs are 4 and 9. Their difference is 5 over an input change of 5, giving 1.",
    },
    skill: "Linear functions",
  },
  {
    slug: "comparing-functions",
    skillCode: "FUNC.COMPARE",
    title: "Comparing functions given in different forms",
    intro:
      "When one model is a table and another is an equation, choose one feature to compare. Starting value, rate, and output at a given input can lead to different winners.",
    sections: [
      {
        title: "Put rates on the same scale",
        text: "Find the table’s output change divided by its input change. Convert both rates to matching units. For a linear equation the coefficient of the input gives that rate directly.",
      },
      {
        title: "Compare outputs at the same input",
        text: "Evaluate both rules at a common time. If the faster model starts lower, solve an equality to see when it catches up. Check whether that input belongs to both domains.",
      },
    ],
    example: {
      question:
        "Plan A costs $A(n)=12+3n$ dollars. Linear plan B costs 18 dollars at 2 visits and 26 at 4. Which is cheaper at 5 visits?",
      steps: [
        "Plan B rises by 8 over 2 visits, so its rate is 4. Its starting cost is $18-2(4)=10$.",
        "At 5 visits, A costs 27 and B costs 30. A saves 3 dollars even though it starts higher.",
      ],
    },
    pitfall:
      "A larger output at one input says little about the rate. Compare changes over equal intervals.",
    check: {
      question: "When do these plans have the same cost?",
      solution: "Solve $12+3n=10+4n$. At 2 visits each costs 18 dollars.",
    },
    skill: "Linear functions",
  },
  {
    slug: "building-linear-models",
    skillCode: "FUNC.LINEAR_MODELING",
    title: "Building a linear model from measurements",
    intro:
      "A linear model assumes the same change per unit throughout the interval of interest. Use the situation to decide how far that assumption can reasonably extend.",
    sections: [
      {
        title: "Estimate the rate",
        text: "From two measurements, divide the change in the response by the change in the input. With many noisy measurements, a trend line can represent the overall pattern better than a line through two unusual points.",
      },
      {
        title: "Interpret the intercept",
        text: "Substitute a known pair into $y=mx+b$ to recover the starting value. Check whether the input zero is meaningful and whether the model predicts impossible outputs beyond the measured interval.",
      },
    ],
    example: {
      question:
        "A candle measures 17 cm after 2 hours and 11 cm after 5 hours. Model its height while it burns steadily.",
      steps: [
        "The slope is $(11-17)/(5-2)=-2$ cm per hour. Use $17=-2(2)+b$ to get $b=21$.",
        "The model is $h=21-2t$. It predicts zero height at 10.5 hours, so predictions beyond that point lose physical meaning.",
      ],
    },
    pitfall:
      "A steady decrease needs a negative slope even when both measured heights are positive.",
    check: {
      question: "When will this candle reach 8 cm?",
      solution:
        "Solve $8=21-2t$ to get $t=6.5$ hours. This lies inside the model’s physical range.",
    },
    skill: "Linear functions",
  },
];

export const expressionLessons: Chapter[] = [
  {
    slug: "evaluating-expressions",
    skillCode: "ALG.EXPRESSIONS",
    title: "Simplifying expressions and substituting values",
    intro:
      "An expression describes a calculation. Simplifying first can reduce the number of times a negative input has to be copied.",
    sections: [
      {
        title: "Collect matching variable parts",
        text: "Terms like $3x^2$ and $-5x^2$ count the same quantity and combine to $-2x^2$. A term in $x$ counts a different quantity. Distribute a leading minus across every term inside parentheses.",
      },
      {
        title: "Substitute the complete input",
        text: "Replace each variable by its value in parentheses. This preserves the sign when a negative input is squared and keeps multiplication visible beside a coefficient.",
      },
    ],
    example: {
      question: "Evaluate $2(x^2-3x)-(x^2+x)$ at $x=-2$.",
      steps: [
        "Distribute and collect terms to get $2x^2-6x-x^2-x=x^2-7x$.",
        "Substitute to obtain $(-2)^2-7(-2)=4+14=18$.",
      ],
    },
    pitfall:
      "A negative outside parentheses changes every sign inside, including the sign of the last term.",
    check: {
      question: "Simplify $4a-2(a-3)$ and evaluate at $a=-5$.",
      solution: "The expression becomes $2a+6$. Substituting gives $-10+6=-4$.",
    },
    skill: "Equivalent expressions",
  },
  {
    slug: "simplifying-radicals",
    skillCode: "ALG.RADICALS",
    title: "Simplifying and combining square roots",
    intro:
      "A square root can hide a whole-number factor. Exposing that factor makes it easier to spot terms that belong together.",
    sections: [
      {
        title: "Extract a perfect square",
        text: "For nonnegative factors, $\\sqrt{ab}=\\sqrt a\\sqrt b$. Look for the largest square factor you recognize. For example, $72=36(2)$ gives $\\sqrt{72}=6\\sqrt2$.",
      },
      {
        title: "Combine like roots",
        text: "Once the radicands match, treat each root as a common unit. Three copies of $\\sqrt5$ plus two more make $5\\sqrt5$. Roots with different simplified radicands stay separate.",
      },
    ],
    example: {
      question: "Simplify $\\sqrt{48}+2\\sqrt{12}-\\sqrt{27}$.",
      steps: [
        "Extract squares to get $4\\sqrt3+4\\sqrt3-3\\sqrt3$. The middle coefficient includes the original factor 2.",
        "Combine the coefficients to obtain $(4+4-3)\\sqrt3=5\\sqrt3$.",
      ],
    },
    pitfall:
      "The product rule for roots does not split addition. For instance $\\sqrt{9+16}=5$, while $3+4=7$.",
    check: {
      question: "Simplify $\\sqrt{18}\\sqrt{8}$.",
      solution:
        "Multiply inside the root to get $\\sqrt{144}=12$. Equivalently, multiply $3\\sqrt2$ by $2\\sqrt2$.",
    },
    skill: "Equivalent expressions",
  },
  {
    slug: "rational-exponents",
    skillCode: "ALG.RATIONAL_EXPONENTS",
    title: "Reading fractional and negative exponents",
    intro:
      "A fractional exponent gives two instructions. The denominator tells you which root to take, and the numerator tells you which power to apply.",
    sections: [
      {
        title: "Read the root first",
        text: "For a positive base, $a^{m/n}=(\\sqrt[n]{a})^m$. Taking the root first often keeps the numbers small. In the real numbers, an even root requires a nonnegative radicand.",
      },
      {
        title: "Handle a negative exponent",
        text: "A minus in the exponent asks for a reciprocal. Move the power across the fraction bar and make the exponent positive before evaluating the root. Zero has no reciprocal.",
      },
    ],
    example: {
      question: "Evaluate $81^{-3/4}$ without a calculator.",
      steps: [
        "Write the expression as $1/81^{3/4}$. The fourth root of 81 is 3 because $3^4=81$.",
        "Cube 3 to get 27. The reciprocal gives $1/27$, consistent with a negative exponent on a base above 1.",
      ],
    },
    pitfall:
      "Swapping numerator and denominator changes the root. Read the fraction aloud as a power over a root index.",
    check: {
      question: "Evaluate $32^{2/5}$.",
      solution: "The fifth root of 32 is 2. Squaring gives 4.",
    },
    skill: "Equivalent expressions",
  },
  {
    slug: "solving-radical-equations",
    skillCode: "ALG.RADICAL_EQUATIONS",
    title: "Solving radical equations and checking roots",
    intro:
      "Squaring can turn an equation with a root into a polynomial. It also makes opposite numbers equal after squaring, so every candidate needs a check.",
    sections: [
      {
        title: "Isolate the radical",
        text: "Move other terms across first. For $\\sqrt{A}=B$, both $A$ and $B$ must be nonnegative. These restrictions can eliminate candidates before you substitute.",
      },
      {
        title: "Return to the original signs",
        text: "Square both sides and solve the resulting equation. Substitute the candidates into the original equation so that a negative value on the right cannot slip through.",
      },
    ],
    example: {
      question: "Solve $\\sqrt{x+6}=x$.",
      steps: [
        "Squaring gives $x+6=x^2$. Factor $x^2-x-6=(x-3)(x+2)$ to get 3 and $-2$.",
        "At 3, both sides equal 3. At $-2$, the left side is 2 and the right side is negative. Only 3 works.",
      ],
    },
    pitfall:
      "Checking a candidate in the squared equation cannot detect an error introduced by squaring.",
    check: {
      question: "Solve $\\sqrt{2x+3}=x$.",
      solution:
        "The squared equation gives $(x-3)(x+1)=0$. The root must equal a nonnegative number, so only $x=3$ works.",
    },
    skill:
      "Nonlinear equations in one variable and systems of equations in two variables",
  },
  {
    slug: "polynomial-operations",
    skillCode: "ALG.POLYNOMIAL_OPS",
    title: "Adding, subtracting, and multiplying polynomials",
    intro:
      "A polynomial organizes terms by their powers. Addition combines matching powers while multiplication creates new ones.",
    sections: [
      {
        title: "Align by degree",
        text: "Write polynomials in descending order and leave room for missing powers. When subtracting a polynomial, distribute the minus through the entire second expression before combining terms.",
      },
      {
        title: "Distribute every product",
        text: "Multiply each term of one factor by each term of the other. Coefficients multiply and exponents on the same base add. A product of two nonzero polynomials has degree equal to the sum of their degrees.",
      },
    ],
    example: {
      question: "Expand $(2x-3)(x^2+x-4)$.",
      steps: [
        "The $2x$ row gives $2x^3+2x^2-8x$. The $-3$ row gives $-3x^2-3x+12$.",
        "Combine columns to get $2x^3-x^2-11x+12$. At zero both the product and the expansion give 12.",
      ],
    },
    pitfall:
      "Each term must meet every term of the other factor. Two terms times three terms produce six products before collecting.",
    check: {
      question: "Subtract $x^2-2x+5$ from $3x^2+1$.",
      solution: "Distribute the minus to get $3x^2+1-x^2+2x-5=2x^2+2x-4$.",
    },
    skill: "Equivalent expressions",
  },
  {
    slug: "factor-and-remainder-theorems",
    skillCode: "ALG.POLYNOMIAL_ZEROS",
    title: "Testing polynomial factors with remainders",
    intro:
      "You can test a proposed linear factor by evaluating the polynomial at one number. The result gives the exact remainder.",
    sections: [
      {
        title: "Read the division identity",
        text: "Dividing by $x-r$ gives $P(x)=(x-r)Q(x)+R$, where the remainder is constant. Substituting $x=r$ makes the product vanish, leaving $P(r)=R$.",
      },
      {
        title: "Turn a zero into a condition",
        text: "If $P(r)=0$, division leaves no remainder and $x-r$ is a factor. When a coefficient is unknown, that zero gives an equation for it.",
      },
    ],
    example: {
      question: "For what $k$ is $x+2$ a factor of $P(x)=x^3+kx+12$?",
      steps: [
        "The divisor vanishes at $-2$. Evaluate $P(-2)=-8-2k+12=4-2k$.",
        "Set the remainder equal to zero. Solving gives $k=2$, and $-8-4+12=0$ confirms it.",
      ],
    },
    pitfall:
      "For a divisor written with a plus sign, use the input that makes the entire divisor zero.",
    check: {
      question: "Find the remainder when $x^3-4x+1$ is divided by $x-3$.",
      solution:
        "Evaluate at 3 to get $27-12+1=16$. The nonzero remainder rules out the factor.",
    },
    skill:
      "Nonlinear equations in one variable and systems of equations in two variables",
  },
  {
    slug: "rational-expression-operations",
    skillCode: "ALG.RATIONAL_EXPRESSIONS",
    title: "Simplifying and adding rational expressions",
    intro:
      "A rational expression behaves like a fraction whose denominator can depend on a variable. Record the forbidden inputs before changing its form.",
    sections: [
      {
        title: "Cancel complete factors",
        text: "Factor the numerator and denominator. A shared nonzero factor divides out, but an original denominator of zero still excludes that input. For example, $(x^2-1)/(x-1)$ simplifies to $x+1$ for $x\\ne1$.",
      },
      {
        title: "Build a shared denominator",
        text: "To add fractions, multiply each by the missing factors over themselves. Put the numerators together and factor again to see whether the result simplifies.",
      },
    ],
    example: {
      question: "Simplify $1/x+2/(x+1)$.",
      steps: [
        "Exclude 0 and $-1$. The common denominator is $x(x+1)$. The new numerators are $x+1$ and $2x$.",
        "The result is $(3x+1)/(x(x+1))$. At $x=1$ both forms give 2.",
      ],
    },
    pitfall:
      "Cancellation requires a factor of the entire numerator. A term joined by addition cannot be canceled on its own.",
    check: {
      question: "Simplify $(x^2-4)/(x^2+2x)$ and list exclusions.",
      solution:
        "Factoring gives $[(x-2)(x+2)]/[x(x+2)]$. The result is $(x-2)/x$ with $x\\ne0,-2$.",
    },
    skill: "Equivalent expressions",
  },
  {
    slug: "reading-graph-features",
    skillCode: "FUNC.GRAPH_FEATURES",
    title: "Reading intercepts, turning points, and end behavior",
    intro:
      "Trace a graph from left to right. Describe what happens to the output as the input increases, keeping the two coordinates distinct.",
    sections: [
      {
        title: "Locate landmarks",
        text: "An input where the graph meets the horizontal axis is a zero. The vertical intercept is the output at zero. At a local peak the output is at least as large as nearby values. Report the point or its height according to the question.",
      },
      {
        title: "Follow intervals and tails",
        text: "Give increasing and decreasing intervals using input values. Look separately at the far left and far right for end behavior. Matching heights at equal distances from a line suggest an axis of symmetry.",
      },
    ],
    example: {
      question:
        "The graph of $y=4-x^2$ has a peak at $(0,4)$. Where is it positive and where is it falling?",
      steps: [
        "Solve $4-x^2=0$ to get $x=\\pm2$. Between these zeros the graph lies above the axis, so it is positive on $(-2,2)$.",
        "The graph falls to the right of the peak, on $(0,\\infty)$. It keeps falling after it crosses the axis.",
      ],
    },
    pitfall:
      "A descending graph can still have positive values. Direction and height answer different questions.",
    check: {
      question:
        "What are the axis of symmetry and the two tail directions for this graph?",
      solution:
        "The graph mirrors across $x=0$. Both tails go down without bound as the magnitude of the input grows.",
    },
    skill: "Nonlinear functions",
  },
  {
    slug: "function-transformations",
    skillCode: "FUNC.TRANSFORMATIONS",
    title: "Shifting, stretching, and reflecting a graph",
    intro:
      "Track a familiar point to see how a transformed function changes. Horizontal operations change the input needed to reach that point. Vertical operations act on its height.",
    sections: [
      {
        title: "Undo the inside change",
        text: "For $g(x)=f(2(x-3))$, an original input $u$ appears where $2(x-3)=u$. Solving gives $x=3+u/2$. The graph compresses horizontally and shifts right.",
      },
      {
        title: "Apply the outside change",
        text: "In $-2f(x)+5$, each output is doubled, reflected across the horizontal axis, then raised by 5. Follow the written operation order when mapping a point.",
      },
    ],
    example: {
      question:
        "The point $(4,3)$ lies on $f$. Find its image on $g(x)=-2f(x-1)+5$.",
      steps: [
        "The inside must equal 4. Solve $x-1=4$ to get 5.",
        "The output becomes $-2(3)+5=-1$. The image is $(5,-1)$.",
      ],
    },
    pitfall:
      "An inside subtraction moves points right because the new input must compensate for that subtraction.",
    check: {
      question: "Where does $(6,2)$ move on $y=f(3x)+4$?",
      solution:
        "Solve $3x=6$ and add 4 to the height. The new point is $(2,6)$.",
    },
    skill: "Nonlinear functions",
  },
  {
    slug: "composing-functions",
    skillCode: "FUNC.COMPOSITION",
    title: "Composing functions in the right order",
    intro:
      "A composition connects two rules by feeding the output of one directly into the other. The units of that intermediate result tell you whether the order makes sense.",
    sections: [
      {
        title: "Start inside",
        text: "In $(f\\circ g)(x)=f(g(x))$, run $g$ first. Substitute its whole result for the input of $f$. If $f$ squares its input, the entire inner expression belongs inside the square.",
      },
      {
        title: "Check the intermediate value",
        text: "An input must be allowed by the first rule and its result must be allowed by the second. For $\\sqrt{g(x)}$, this adds the restriction $g(x)\\ge0$.",
      },
    ],
    example: {
      question:
        "A store takes 20% off and then subtracts a 5-dollar coupon. How much is an item originally priced at 60 dollars?",
      steps: [
        "Write $D(p)=0.8p$ and $C(p)=p-5$. The rule is $C(D(p))=0.8p-5$.",
        "At 60 dollars the customer pays $48-5=43$. Reversing the order would give $0.8(55)=44$.",
      ],
    },
    pitfall:
      "The symbol between the function names indicates composition. Multiplying the two outputs gives a different operation.",
    check: {
      question:
        "For $f(x)=\\sqrt x$ and $g(x)=x-4$, what is the domain of $f(g(x))$?",
      solution:
        "The square root receives $x-4$. Requiring $x-4\\ge0$ gives $[4,\\infty)$.",
    },
  },
  {
    slug: "polynomial-graphs",
    skillCode: "FUNC.POLYNOMIAL",
    title: "Polynomial graphs, multiplicity, and end behavior",
    intro:
      "Factored form locates the zeros of a polynomial. The number of times each factor occurs helps you sketch how the graph meets the axis.",
    sections: [
      {
        title: "Distinguish touching from crossing",
        text: "Near a zero, the other nonzero factors keep their signs. An odd power of the vanishing factor changes sign across that zero. An even power keeps its sign, so the graph touches the axis and turns back.",
      },
      {
        title: "Read the leading term",
        text: "Far from the origin the highest power dominates. For even degree the tails point the same way. For odd degree they point opposite ways. A negative leading coefficient puts the right tail down.",
      },
    ],
    example: {
      question: "Sketch the key features of $p(x)=-(x+2)^2(x-1)$.",
      steps: [
        "At $-2$ the factor is squared, so the graph touches. At 1 it crosses. At zero the height is 4.",
        "The leading term is $-x^3$. The left tail rises and the right tail falls. The graph stays above the axis on either side of $-2$ nearby.",
      ],
    },
    pitfall:
      "A repeated zero can still be a crossing. Check whether its multiplicity is odd or even.",
    check: {
      question: "How does $(x-3)^3(x+1)$ behave at 3 and at the two ends?",
      solution:
        "The triple root makes it cross at 3. Its positive fourth-degree leading term sends both ends up.",
    },
    skill: "Nonlinear functions",
  },
  {
    slug: "exponential-versus-linear",
    skillCode: "FUNC.EXPONENTIAL",
    title: "Recognizing exponential and linear growth",
    intro:
      "An increase of 10 each week and an increase of 10 percent each week can look identical at first. Their next changes reveal how the rules differ.",
    sections: [
      {
        title: "Test equal input steps",
        text: "A linear model adds a fixed amount. An exponential model multiplies by a fixed positive factor. Compare successive differences and ratios only when the input spacing stays the same and the ratios are defined.",
      },
      {
        title: "Recover the one-step factor",
        text: "If a positive quantity quadruples every two years under exponential growth, the annual factor satisfies $b^2=4$. Use the positive root $b=2$. A two-year factor applies to two years at a time.",
      },
    ],
    example: {
      question:
        "A population has values 80, 120, and 180 at months 0, 1, and 2. Predict month 3 under the matching model.",
      steps: [
        "The differences are 40 and 60. Both ratios are 1.5, so an exponential model is $P(t)=80(1.5)^t$.",
        "Multiply 180 by 1.5 to get 270. The increase from month 2 to month 3 is 90.",
      ],
    },
    pitfall:
      "A growth factor of 1.5 represents a 50% increase. The initial 100% is already included.",
    check: {
      question:
        "An amount falls from 200 to 128 over two equal periods by the same percent each period. Find the factor.",
      solution:
        "The two-period factor is $128/200=0.64$. Its positive square root is 0.8, a 20% decrease each period.",
    },
    skill: "Nonlinear functions",
  },
];
