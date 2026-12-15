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
    related: ["geometric-series", "recursive-rules", "exponential-versus-linear"],
    intro: "Tell whether a pattern grows by adding or multiplying, then find a term or a total.",
    sections: [
      {
        title: "How many steps reach the fourth term?",
        text: "Start with 3 counters. You could add 2 counters each round or double the whole collection. After three rounds you have reached the fourth term, because the starting collection already counts as term 1. Switch the rule and compare the gaps between terms.",
        diagram: "sequenceSteps",
      },
      {
        title: "Move from one term to the next",
        text: "Arithmetic sequences add a constant difference. Geometric sequences multiply by a constant ratio. A recursive rule needs a starting term, while an explicit rule can jump straight to term $n$. For first term $a_1$, the arithmetic rule is $a_n=a_1+(n-1)d$ with difference $d$. The geometric rule is $a_n=a_1r^{n-1}$ with ratio $r$.",
      },
      {
        title: "Sum a geometric pattern",
        text: "Let $S=1+r+\\cdots+r^{n-1}$. Subtracting $rS$ from $S$ cancels the middle terms, leaving $(1-r)S=1-r^n$. Multiply the resulting sum by the first term for a series starting elsewhere. For $r\\ne1$, divide by $1-r$ to get the sum. If $r=1$, all terms are equal, so multiply the first term by $n$.",
      },
    ],
    example: {
      title: "Find the fourth term in two patterns",
      question: "Both sequences start at 3. One adds 2 each time and the other doubles. Find the fourth term of each.",
      steps: [
        "Adding gives $3,5,7,9$. Three equal jumps of 2 give $3+3(2)=9$.",
        "Doubling gives $3,6,12,24$. Three factors of 2 give $3\\cdot2^3=24$.",
        "A term is one entry. If you wanted the sum of the first four terms of the doubling sequence, you would add $3+6+12+24=45$.",
      ],
    },
    moreExamples: [{
      title: "Separate a daily distance from a running total",
      question: "A runner covers 2 km on day one and doubles the distance daily for four days. What are the day-four distance and the total?",
      steps: [
        "The recursive rule is $a_1=2$ and $a_n=2a_{n-1}$. Day four gives $2\\cdot2^3=16$ km.",
        "Adding the four terms gives $2+4+8+16=30$ km.",
      ],
    }],
    pitfall: "If the first term is numbered 1, reaching term $n$ takes $n-1$ changes.",
    lesson: {
      quick: {
        question: "How many changes take you from term 1 to term 4?",
        choices: [
          { text: "$4$", feedback: "The starting term is already there." },
          { text: "$3$", correct: true, feedback: "The jumps are from 1 to 2, 2 to 3 and 3 to 4." },
          { text: "$2$", feedback: "Two changes reach term 3." },
          { text: "$1$", feedback: "One change reaches term 2." },
        ],
      },
      review: [
        {
          question: "What comes next in the arithmetic sequence $4,7,10,\\ldots$?",
          choices: [
            { text: "$11$", feedback: "The gap from 4 to 7 is 3." },
            { text: "$20$", feedback: "Use addition with the same gap each time." },
            { text: "$14$", feedback: "The starting value differs from the step size." },
            { text: "$13$", correct: true, feedback: "Add the common difference of 3 to 10." },
          ],
        },
        {
          question: "What is the common ratio in $5,10,20,40$?",
          choices: [
            { text: "$2$", correct: true, feedback: "Each term divided by the previous term gives 2." },
            { text: "$5$", feedback: "5 is the starting term." },
            { text: "$10$", feedback: "Divide consecutive terms to find the multiplier." },
            { text: "$4$", feedback: "From 5 to 20 takes two steps." },
          ],
        },
        {
          question: "The first three terms are 2, 4 and 8. What is their sum?",
          choices: [
            { text: "$8$", feedback: "That is just the third term." },
            { text: "$6$", feedback: "Include the third term too." },
            { text: "$14$", correct: true, feedback: "Adding $2+4+8$ gives 14." },
            { text: "$16$", feedback: "Doubling again predicts another term." },
          ],
        },
      ],
      takeaways: [
        "Arithmetic sequences have a constant difference. Geometric sequences multiply by a fixed ratio.",
        "From term 1 to term $n$ there are $n-1$ steps.",
        "A sequence lists terms. A series adds them.",
      ],
    },
    check: {
      question: "For the arithmetic sequence $7,10,13,\\ldots$, find term 8 and the sum of the first eight terms.",
      solution: "The eighth term is $7+7(3)=28$. Pairing first with last gives four pairs of 35, so the sum is 140.",
    },
  },
  {
    slug: "binomial-coefficients",
    title: "Finding one term in a binomial expansion",
    skillCode: "ALG.BINOMIAL_THEOREM",
    related: ["permutations-and-combinations", "polynomial-operations", "organized-counting"],
    intro: "Find a single coefficient by counting which factors supply the variable.",
    sections: [
      {
        title: "Where does the 3 in front of x come from?",
        text: "Write $(1+x)^3$ as three copies of $(1+x)$. Each product takes one choice from each copy. To get a single $x$, take $x$ from one copy and 1 from the other two. The three rows show the three possible positions. Switch to $x^2$ and look for the single 1 in each row.",
        diagram: "binomialChoices",
      },
      {
        title: "Choose from the factors",
        text: "Think of $(a+b)^n$ as $n$ identical factors. To make $a^{n-k}b^k$, choose the $k$ factors that contribute $b$. The number of ways is the binomial coefficient $\\binom{n}{k}$. For a quick count, $\\binom{n}{k}=n!/[k!(n-k)!]$. A factorial multiplies the whole numbers from 1 up to its input, with $0!=1$.",
      },
      {
        title: "Include constants and signs",
        text: "For $(a+cb)^n$, each of the $k$ selected factors contributes its own copy of $c$. A negative $c$ produces alternating signs as $k$ changes.",
      },
    ],
    example: {
      title: "Count the ways to make a square",
      question: "What is the coefficient of $x^2$ in $(1+x)^3$?",
      steps: [
        "A square requires picking $x$ from two factors and 1 from the remaining factor.",
        "The 1 can come from the first, second or third factor. Each choice gives the product $x^2$.",
        "Combine the three matching products to get $3x^2$. The coefficient is 3.",
      ],
    },
    moreExamples: [{
      title: "Include the sign and numerical factor",
      question: "Find the coefficient of $x^3$ in $(1-2x)^5$.",
      steps: [
        "Choose three factors to supply $-2x$. There are $\\binom{5}{3}=10$ choices.",
        "Each choice contributes $(-2)^3x^3=-8x^3$. The coefficient is $-80$.",
      ],
    }],
    pitfall: "A binomial coefficient counts choices. Constants in the original expression can change the final coefficient.",
    lesson: {
      quick: {
        question: "How many factors must supply $x$ to make $x^2$ in $(1+x)^3$?",
        choices: [
          { text: "$0$", feedback: "Choosing all ones gives a constant." },
          { text: "$1$", feedback: "One copy of $x$ gives the first power." },
          { text: "$2$", correct: true, feedback: "Two copies multiply to give $x^2$." },
          { text: "$3$", feedback: "Three copies produce $x^3$." },
        ],
      },
      review: [
        {
          question: "What is the coefficient of $x$ in $(1+x)^4$?",
          choices: [
            { text: "$4$", correct: true, feedback: "Any one of the four factors can supply $x$." },
            { text: "$1$", feedback: "Each product contributes 1, but there are several products." },
            { text: "$6$", feedback: "Six counts choices of two factors." },
            { text: "$0$", feedback: "There are ways to choose exactly one $x$." },
          ],
        },
        {
          question: "What product comes from choosing $-2x$ twice?",
          choices: [
            { text: "$-4x^2$", feedback: "The two minus signs cancel." },
            { text: "$4x$", feedback: "Multiply the two variables as well." },
            { text: "$-2x^2$", feedback: "Both copies contribute a factor of $-2$." },
            { text: "$4x^2$", correct: true, feedback: "The numbers multiply to 4 and the variables give $x^2$." },
          ],
        },
        {
          question: "What is the constant term in $(2+x)^3$?",
          choices: [
            { text: "$2$", feedback: "Choose 2 from all three factors." },
            { text: "$8$", correct: true, feedback: "The constant product is $2\\cdot2\\cdot2=8$." },
            { text: "$6$", feedback: "The three copies of 2 multiply." },
            { text: "$3$", feedback: "3 counts the factors." },
          ],
        },
      ],
      takeaways: [
        "The desired exponent tells you how many factors supply the variable.",
        "Count the selections with a binomial coefficient.",
        "Multiply by all constants contributed by the selected and remaining factors.",
      ],
    },
    check: {
      question: "Find the coefficient of $x^2$ in $(2+x)^4$.",
      solution: "Choose two of the four factors for $x$. The other two each supply 2, giving $6\\cdot4=24$.",
    },
  },
  {
    slug: "unit-circle-and-inverse-trig",
    title: "Unit-circle coordinates and inverse trig",
    skillCode: "TRIG.INVERSE",
    relatedVideoSkills: ["TRIG.UNIT_CIRCLE"],
    related: ["exact-unit-circle-values", "composition-and-inverses", "degrees-and-radians"],
    intro: "Read sine and cosine from a point and explain why an inverse function selects one angle.",
    sections: [
      {
        title: "Can two angles have the same cosine?",
        text: "Start on the positive horizontal axis of a circle of radius 1. Turn 60° up or 60° down. The two points line up vertically, so both have horizontal coordinate $1/2$. That coordinate is the cosine. To turn a cosine back into a single angle, arccosine chooses from the upper semicircle, including the endpoints.",
        diagram: "inverseCircle",
      },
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
      title: "Recover an angle from its cosine",
      question: "Find $\\arccos(\\cos(-\\pi/3))$.",
      steps: [
        "The angle $-\\pi/3$ is a 60° clockwise turn. Its horizontal coordinate is $1/2$.",
        "Both $-\\pi/3$ and $\\pi/3$ give that same cosine. Arccosine returns a value from 0 to $\\pi$.",
        "The angle in that interval is $\\pi/3$. Its cosine is indeed $1/2$.",
      ],
    },
    moreExamples: [{
      title: "Choose the principal angle for sine",
      question: "Find $\\sin(5\\pi/6)$ and then $\\arcsin(\\sin(5\\pi/6))$.",
      steps: [
        "The reference angle is $\\pi/6$ in quadrant II. Its sine is $1/2$.",
        "Arcsine chooses $\\pi/6$, the angle in its output range with sine $1/2$.",
      ],
    }],
    pitfall: "An inverse trig function can return a different angle with the same trig value as the original angle.",
    lesson: {
      quick: {
        question: "Which coordinate gives the cosine on the unit circle?",
        choices: [
          { text: "The vertical one", feedback: "The vertical coordinate gives sine." },
          { text: "The radius", feedback: "The radius stays 1 for every angle." },
          { text: "The angle", feedback: "The angle determines the point." },
          { text: "The horizontal one", correct: true, feedback: "The first coordinate of the point is cosine." },
        ],
      },
      review: [
        {
          question: "What do 60° and $-60^\\circ$ share?",
          choices: [
            { text: "The same sine", feedback: "Their heights have opposite signs." },
            { text: "The same cosine", correct: true, feedback: "Reflecting across the horizontal axis leaves the horizontal coordinate unchanged." },
            { text: "The same endpoint", feedback: "One point is above the axis and one below." },
            { text: "The same quadrant", feedback: "One lies in quadrant I and the other in IV." },
          ],
        },
        {
          question: "Which angle can arccosine return?",
          choices: [
            { text: "$\\pi/3$", correct: true, feedback: "This angle lies between 0 and $\\pi$." },
            { text: "$-\\pi/3$", feedback: "Arccosine returns a nonnegative angle." },
            { text: "$3\\pi/2$", feedback: "This is beyond $\\pi$." },
            { text: "$2\\pi$", feedback: "A full turn exceeds the output range." },
          ],
        },
        {
          question: "What is $\\arcsin(0)$?",
          choices: [
            { text: "$\\pi$", feedback: "The sine is zero there, but the angle is outside the arcsine range." },
            { text: "$\\pi/2$", feedback: "The sine here is 1." },
            { text: "$0$", correct: true, feedback: "Zero has sine zero and lies in the allowed interval." },
            { text: "$-\\pi/2$", feedback: "The sine here is $-1$." },
          ],
        },
      ],
      takeaways: [
        "A unit-circle point is $(\\cos\\theta,\\sin\\theta)$.",
        "Inverse trig functions choose one angle from a specified interval.",
        "Arcsine uses the right semicircle. Arccosine uses the upper semicircle.",
      ],
    },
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
    related: ["unit-circle-and-inverse-trig", "exact-unit-circle-values", "verifying-trig-identities"],
    intro: "Use a trig identity to simplify an equation, then find every solution in one turn.",
    sections: [
      {
        title: "Which heights square to 1?",
        text: "On the unit circle, sine is height. A height of 1 and a height of $-1$ both have square 1. That means $\\sin^2 x=1$ has two solutions in one full turn. Switch between the top and bottom of the circle to read the two angles.",
        diagram: "sineSolutions",
      },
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
      title: "Rewrite the equation before finding angles",
      question: "Solve $1-\\cos^2 x=1$ for $0\\le x<2\\pi$.",
      steps: [
        "Use $\\sin^2 x+\\cos^2 x=1$. Subtracting $\\cos^2 x$ shows that the left side equals $\\sin^2 x$.",
        "Both $\\sin x=1$ and $\\sin x=-1$ work. These are the top and bottom points of the circle.",
        "Their angles are $\\pi/2$ and $3\\pi/2$. At each point cosine is zero, so the original left side equals 1.",
      ],
    },
    moreExamples: [{
      title: "Keep both signs when solving a squared equation",
      question: "Solve $1-\\sin^2 x=1/4$ for $0\\le x<2\\pi$.",
      steps: [
        "The left side is $\\cos^2 x$, so $\\cos x$ can equal $1/2$ or $-1/2$.",
        "Using reference angle $\\pi/3$ gives $\\pi/3,2\\pi/3,4\\pi/3,5\\pi/3$.",
      ],
    }],
    pitfall: "Taking a square root can yield positive and negative candidates. Check both against the original equation.",
    lesson: {
      quick: {
        question: "Which sine values satisfy $\\sin^2 x=1$?",
        choices: [
          { text: "$1$ and $-1$", correct: true, feedback: "Both values give 1 when squared." },
          { text: "Only $1$", feedback: "A negative height can also square to 1." },
          { text: "Only $-1$", feedback: "The positive height works too." },
          { text: "Only $0$", feedback: "Zero squared stays zero." },
        ],
      },
      review: [
        {
          question: "Which expression equals $1-\\sin^2 x$?",
          choices: [
            { text: "$\\sin^2 x$", feedback: "The two squared functions add to 1." },
            { text: "$\\cos x$", feedback: "Keep the square on cosine." },
            { text: "$\\cos^2 x$", correct: true, feedback: "Subtract $\\sin^2 x$ from both sides of the Pythagorean identity." },
            { text: "$-\\cos^2 x$", feedback: "The squared cosine stays positive or zero." },
          ],
        },
        {
          question: "Where is $\\sin x=-1$ in one turn from 0 up to $2\\pi$?",
          choices: [
            { text: "$0$", feedback: "At the starting point the height is zero." },
            { text: "$\\pi/2$", feedback: "This is the top of the circle." },
            { text: "$\\pi$", feedback: "The leftmost point has height zero." },
            { text: "$3\\pi/2$", correct: true, feedback: "A three-quarter turn reaches the bottom of the circle." },
          ],
        },
        {
          question: "If $\\cos^2 x=1/4$, which values can $\\cos x$ take?",
          choices: [
            { text: "$\\pm1/4$", feedback: "Take the square root of the fraction." },
            { text: "$\\pm1/2$", correct: true, feedback: "Both $1/2$ and $-1/2$ square to $1/4$." },
            { text: "Only $1/2$", feedback: "The negative root works too." },
            { text: "$\\pm2$", feedback: "Cosine stays between $-1$ and 1." },
          ],
        },
      ],
      takeaways: [
        "Use an identity to express an equation in a simpler form.",
        "When a square equals a positive number, consider both signs.",
        "Use the given interval to decide which angles belong in the answer.",
      ],
    },
    check: {
      question: "Solve $2\\sin^2 x=\\sin x$ on $[0,\\pi]$.",
      solution: "Factor to get $\\sin x(2\\sin x-1)=0$. The solutions are $0,\\pi/6,5\\pi/6,\\pi$.",
    },
  },
  {
    slug: "periodic-motion",
    title: "Modeling periodic motion with sine and cosine",
    skillCode: "TRIG.MODELING",
    relatedVideoSkills: ["TRIG.GRAPHS", "TRIG.TRANSFORMATIONS"],
    related: ["sine-cosine-tangent-graphs", "shifting-trig-graphs", "degrees-and-radians"],
    intro: "Turn a repeating height into a sine or cosine model using the high point, low point and cycle time.",
    sections: [
      {
        title: "How high is the center of the wheel?",
        text: "A seat on a turning wheel reaches 10 meters at the top and 2 meters at the bottom. The center is halfway between those heights, 6 meters above the ground. The seat travels 4 meters above and below that center. This distance is the amplitude. Follow the seat and its matching point on the height graph.",
        diagram: "wheelHeight",
      },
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
      title: "Build a height rule from one turn",
      question: "A wheel turns once every 12 seconds. A seat starts at 10 meters and drops to 2 meters halfway around. Write a model for its height in meters.",
      steps: [
        "The midline is $(10+2)/2=6$. The amplitude is $(10-2)/2=4$.",
        "The seat starts at its maximum, so use cosine. A full turn in 12 seconds gives an angular rate of $2\\pi/12=\\pi/6$ radians per second.",
        "The model is $h(t)=6+4\\cos(\\pi t/6)$. At 6 seconds, cosine is $-1$ and the height is $6-4=2$ meters.",
      ],
    },
    moreExamples: [{
      title: "Model a larger wheel",
      question: "A wheel seat ranges from 2 to 18 meters and completes a turn in 40 seconds. Write its height if it starts at the top.",
      steps: [
        "The midline is 10 meters and the amplitude is 8 meters.",
        "The rate is $2\\pi/40=\\pi/20$. A model is $h(t)=10+8\\cos(\\pi t/20)$.",
      ],
    }],
    pitfall: "Amplitude measures the distance from the midline to the peak. The entire peak-to-trough change is twice as large.",
    lesson: {
      quick: {
        question: "A seat moves between 2 and 10 meters. Where is the midline?",
        choices: [
          { text: "4 m", feedback: "4 meters is the amplitude." },
          { text: "6 m", correct: true, feedback: "The average of the two heights is 6 meters." },
          { text: "8 m", feedback: "8 meters is the full change." },
          { text: "10 m", feedback: "10 meters is the top height." },
        ],
      },
      review: [
        {
          question: "The highest point is 10 meters and the center is at 6 meters. What is the amplitude?",
          choices: [
            { text: "16 m", feedback: "Measure the difference from the center." },
            { text: "10 m", feedback: "That is the maximum height." },
            { text: "6 m", feedback: "That is the midline height." },
            { text: "4 m", correct: true, feedback: "The seat rises $10-6=4$ meters above the center." },
          ],
        },
        {
          question: "A seat starts at the top and completes one turn in 12 seconds at a steady rate. When does it first reach the bottom?",
          choices: [
            { text: "6 seconds", correct: true, feedback: "Half a turn takes half of 12 seconds." },
            { text: "3 seconds", feedback: "A quarter-turn reaches the center height." },
            { text: "12 seconds", feedback: "The seat returns to the top then." },
            { text: "24 seconds", feedback: "This would be two full turns." },
          ],
        },
        {
          question: "Which basic function starts at its maximum when $t=0$?",
          choices: [
            { text: "$\\sin t$", feedback: "Sine starts at zero." },
            { text: "$-\\cos t$", feedback: "The negative sign puts the start at the minimum." },
            { text: "$\\cos t$", correct: true, feedback: "Cosine starts at 1, its highest value." },
            { text: "$-\\sin t$", feedback: "Changing the sign of zero still gives zero." },
          ],
        },
      ],
      takeaways: [
        "Average the maximum and minimum to find the midline.",
        "Half the total change in height is the amplitude.",
        "One full cycle takes one period. The time from a high point to the next low point is half a period.",
      ],
    },
    check: {
      question: "A wheel takes 40 seconds per turn and moves at a steady rate. A seat starts at its highest point of 18 meters. When does it first reach its lowest point of 2 meters?",
      solution: "Half a turn takes 20 seconds. The cosine is then $-1$, giving 2 meters.",
    },
  },
  {
    slug: "non-right-triangles",
    title: "Solving triangles with the sine and cosine laws",
    skillCode: "TRIG.LAW_SINES_COSINES",
    related: ["lines-angles-and-triangles", "pythagorean-distance", "exact-unit-circle-values"],
    intro: "Match sides to opposite angles and use the given information to choose the sine law or cosine law.",
    sections: [
      {
        title: "Which side goes with angle A?",
        text: "Stand at vertex $A$ and look across the triangle. The side that never touches $A$ is $BC$, called side $a$. The same convention pairs $B$ with $b=AC$. Switch between the two pairs. The larger angle faces the longer side, which gives you a check on any calculated length.",
        diagram: "oppositePairs",
      },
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
      title: "Start with a complete opposite pair",
      question: "In a triangle, $A=30^\\circ$, $B=45^\\circ$ and $a=4$. Find the side $b$ opposite $B$.",
      steps: [
        "Use the known pair $a$ and $A$. By the sine law, $b/\\sin45^\\circ=4/\\sin30^\\circ$.",
        "The right side is $4/(1/2)=8$. Multiply by $\\sin45^\\circ=\\sqrt2/2$ to get $b=4\\sqrt2$.",
        "The result is about 5.66. This is longer than 4, as expected because 45° is larger than 30°.",
      ],
    },
    moreExamples: [{
      title: "Use two sides and the angle between them",
      question: "Two paths of lengths 5 and 8 meet at a 60-degree angle. How far apart are their other ends?",
      steps: [
        "The unknown side lies opposite the given angle. Use $c^2=25+64-2(5)(8)\\cos60^\\circ$.",
        "Since the cosine is $1/2$, the result is $c^2=49$, so the distance is 7.",
      ],
    }],
    pitfall: "An angle given beside two side lengths must be the angle between them to use this version of the cosine law directly.",
    lesson: {
      quick: {
        question: "In triangle $ABC$, which side is opposite angle $A$?",
        choices: [
          { text: "$AB$", feedback: "This side touches $A$." },
          { text: "$AC$", feedback: "This side starts at $A$." },
          { text: "$BC$", correct: true, feedback: "Only $BC$ connects the other two vertices." },
          { text: "$BA$", feedback: "This is the same side as $AB$." },
        ],
      },
      review: [
        {
          question: "You know $A$, $a$ and $B$. Which law directly finds $b$?",
          choices: [
            { text: "Sine law", correct: true, feedback: "The pair $A,a$ gives the ratio to use with $B,b$." },
            { text: "Pythagorean theorem", feedback: "A right angle is not guaranteed." },
            { text: "Cosine law with two known sides", feedback: "Only one side is known." },
            { text: "Triangle angle sum alone", feedback: "The angle sum can find the third angle. You still need a length relationship." },
          ],
        },
        {
          question: "You know two side lengths and the angle between them. What directly gives the third side?",
          choices: [
            { text: "Angle sum", feedback: "An angle sum alone does not determine a length." },
            { text: "Sine law with a known opposite pair", feedback: "The known angle faces the unknown side." },
            { text: "Perimeter alone", feedback: "The total perimeter has not been given." },
            { text: "Cosine law", correct: true, feedback: "The cosine law combines two sides with their included angle." },
          ],
        },
        {
          question: "Angle $B$ is larger than angle $A$ in the same triangle. Which statement follows?",
          choices: [
            { text: "$a>b$", feedback: "The larger angle has the longer opposite side." },
            { text: "$b>a$", correct: true, feedback: "Side $b$ faces the larger angle." },
            { text: "$a=b$", feedback: "Equal sides would face equal angles." },
            { text: "$b=0$", feedback: "A triangle side must have positive length." },
          ],
        },
      ],
      takeaways: [
        "Pair each lowercase side with its opposite uppercase angle.",
        "A complete side and opposite angle pair plus another angle lets you use the sine law.",
        "With two sides and their included angle, use the cosine law to find the third side.",
      ],
    },
    check: {
      question: "A side of length 4 faces a 30-degree angle. What side faces a 90-degree angle?",
      solution: "The sine law gives $4/\\sin30^\\circ=b/\\sin90^\\circ$, so $b=8$.",
    },
  },
  {
    slug: "complex-numbers-in-polar-form",
    title: "Complex numbers in the plane",
    skillCode: "PRE.COMPLEX_PLANE_ROOTS",
    relatedVideoSkills: ["PRE.COMPLEX_ARITHMETIC", "PRE.POLAR"],
    related: ["complex-arithmetic", "polar-coordinates", "exact-unit-circle-values"],
    intro: "Plot a complex number and connect multiplication by $i$ to a rotation.",
    sections: [
      {
        title: "What does multiplying by i do to a point?",
        text: "The number $2+i$ sits at $(2,1)$ in the complex plane. The real part tells you how far to go horizontally. The coefficient of $i$ gives the vertical coordinate. Multiply by $i$ and use $i^2=-1$. The new point is $(-1,2)$, exactly a quarter-turn counterclockwise from the first.",
        diagram: "complexTurn",
      },
      {
        title: "Choose coordinates for the operation",
        text: "Polar form describes a point by its distance $r$ from the origin and its direction $\\theta$ from the positive real axis. The number is $r(\\cos\\theta+i\\sin\\theta)$. To multiply, multiply the distances and add the angles. For addition, use the real and imaginary coordinates separately.",
      },
      {
        title: "Work backward to find roots",
        text: "For a square root, take the square root of the distance and halve the angle. A second argument differing by a full turn produces another root on the opposite side of the origin. The two square roots of a nonzero number are opposites. Zero has just one square root.",
      },
    ],
    example: {
      title: "Rotate and check the distance",
      question: "Find $i(2+i)$ and compare its distance from the origin with that of $2+i$.",
      steps: [
        "Distribute the factor to get $2i+i^2=-1+2i$. Its coordinates are $(-1,2)$.",
        "The original distance is $\\sqrt{2^2+1^2}=\\sqrt5$. The new distance is $\\sqrt{(-1)^2+2^2}=\\sqrt5$.",
        "Both points lie on the same circle. The rule $(a,b)\\mapsto(-b,a)$ turns the point through 90° counterclockwise.",
      ],
    },
    moreExamples: [{
      title: "Find both square roots in polar form",
      question: "Find both square roots of $-4i$.",
      steps: [
        "The distance is 4 and possible angles include $-\\pi/2$ and $3\\pi/2$.",
        "The roots have distance 2 and angles $-\\pi/4$ and $3\\pi/4$. In rectangular form these are $\\sqrt2-\\sqrt2 i$ and its negative.",
      ],
    }],
    pitfall: "Choose the angle using the quadrant. A ratio of coordinates alone can assign the wrong direction.",
    lesson: {
      quick: {
        question: "Which point represents $3-2i$?",
        choices: [
          { text: "$(3,-2)$", correct: true, feedback: "The real part is 3 and the coefficient of $i$ is $-2$." },
          { text: "$(-2,3)$", feedback: "Put the real part first." },
          { text: "$(3,2)$", feedback: "Keep the minus sign on the imaginary part." },
          { text: "$(-3,-2)$", feedback: "The real part is positive." },
        ],
      },
      review: [
        {
          question: "What is $i^2$?",
          choices: [
            { text: "$1$", feedback: "Two quarter-turns take 1 to the opposite point." },
            { text: "$i$", feedback: "A second multiplication turns the point again." },
            { text: "$-1$", correct: true, feedback: "The imaginary unit satisfies $i^2=-1$." },
            { text: "$0$", feedback: "The product of two nonzero complex numbers is nonzero." },
          ],
        },
        {
          question: "What is the distance of $3+4i$ from the origin?",
          choices: [
            { text: "$7$", feedback: "Find the straight-line distance." },
            { text: "$25$", feedback: "25 is the squared distance." },
            { text: "$1$", feedback: "The two components are perpendicular, so subtracting their lengths does not work." },
            { text: "$5$", correct: true, feedback: "The distance is $\\sqrt{9+16}=5$." },
          ],
        },
        {
          question: "How does multiplying a nonzero complex number by $i$ change its distance from the origin?",
          choices: [
            { text: "It doubles", feedback: "The magnitude of $i$ is 1." },
            { text: "It stays the same", correct: true, feedback: "The rotation changes direction while keeping the radius fixed." },
            { text: "It halves", feedback: "The scale factor is 1." },
            { text: "It becomes zero", feedback: "A rotation keeps a nonzero point away from the origin." },
          ],
        },
      ],
      takeaways: [
        "Plot $a+bi$ at $(a,b)$. Its distance from the origin is $\\sqrt{a^2+b^2}$.",
        "Multiplication by $i$ makes a counterclockwise quarter-turn.",
        "In polar form, multiply magnitudes and add angles.",
      ],
    },
    check: {
      question: "How does multiplying $3+i$ by $i$ move its point?",
      solution: "The product is $-1+3i$. Its distance is unchanged and it rotates a quarter turn counterclockwise.",
    },
  },
  {
    slug: "vectors-and-parametric-paths",
    title: "Tracing paths with vectors and parameters",
    skillCode: "PRE.PARAMETRIC",
    relatedVideoSkills: ["PRE.VECTORS"],
    related: ["vector-operations", "partitioning-line-segments", "linear-functions"],
    intro: "Follow a moving point by applying one time value to both coordinates.",
    sections: [
      {
        title: "What changes in a single second?",
        text: "A robot starts at $(1,2)$. Each second it moves 2 units right and 1 unit up. Its velocity vector $(2,1)$ describes the change in position. The parameter $t$ counts elapsed seconds. Move from one second to two and watch both coordinates change together.",
        diagram: "motionSteps",
      },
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
      title: "Find a position from time",
      question: "A robot follows $x=1+2t$ and $y=2+t$. Where is it at $t=2$?",
      steps: [
        "Use 2 for the time in both rules. The horizontal coordinate is $1+2(2)=5$.",
        "The vertical coordinate is $2+2=4$. Together these give $(5,4)$.",
        "Check by taking two steps of $(2,1)$ from the start. The total change is $(4,2)$, so $(1,2)+(4,2)=(5,4)$.",
      ],
    },
    moreExamples: [{
      title: "Trace a boat’s path without time",
      question: "A boat follows $x=2+3t$, $y=5-t$ for $0\\le t\\le2$. Describe its path.",
      steps: [
        "At the endpoints the boat is at $(2,5)$ and $(8,3)$. Its direction vector is $(3,-1)$.",
        "Using $t=(x-2)/3$ gives $y=5-(x-2)/3$ for $2\\le x\\le8$. This traces the segment toward the right.",
      ],
    }],
    pitfall: "Eliminating time can hide both the direction and the endpoints.",
    lesson: {
      quick: {
        question: "If $x=1+2t$ and $y=2+t$, where does the robot start at $t=0$?",
        choices: [
          { text: "$(2,1)$", feedback: "This pair describes the change per second." },
          { text: "$(0,0)$", feedback: "Time starts at zero but the coordinates need not." },
          { text: "$(3,3)$", feedback: "This is the position after one second." },
          { text: "$(1,2)$", correct: true, feedback: "At zero the time terms vanish, leaving $(1,2)$." },
        ],
      },
      review: [
        {
          question: "What does the vector $(3,-1)$ mean for one step?",
          choices: [
            { text: "Right 3, down 1", correct: true, feedback: "The first change is positive and the second is negative." },
            { text: "Left 3, up 1", feedback: "Both directions are reversed." },
            { text: "Right 1, down 3", feedback: "Read the horizontal change first." },
            { text: "Right 3, up 1", feedback: "A negative vertical change means down." },
          ],
        },
        {
          question: "For $x=2+3t$, what is $x$ when $t=2$?",
          choices: [
            { text: "$6$", feedback: "Add the initial position of 2." },
            { text: "$8$", correct: true, feedback: "Use $2+3(2)=8$." },
            { text: "$5$", feedback: "This is the value at one time unit." },
            { text: "$10$", feedback: "Only the term $3t$ scales with time." },
          ],
        },
        {
          question: "If a path is defined for $0\\le t\\le2$, which time is outside the trip?",
          choices: [
            { text: "$0$", feedback: "Zero is the starting time." },
            { text: "$1$", feedback: "One is between the two endpoints." },
            { text: "$3$", correct: true, feedback: "The trip ends at 2, before 3." },
            { text: "$2$", feedback: "The endpoint 2 is included." },
          ],
        },
      ],
      takeaways: [
        "The position at $t=0$ tells you the start.",
        "The coefficients of time tell you how each coordinate changes per time unit.",
        "Keep the original time limits when describing the path in terms of $x$ and $y$.",
      ],
    },
    check: {
      question: "A boat moves by the vector $(3,-1)$ per time unit along a straight path. How far does it travel in one time unit?",
      solution: "The displacement is $(3,-1)$, whose length is $\\sqrt{3^2+(-1)^2}=\\sqrt{10}$.",
    },
  },
  {
    slug: "matrix-row-operations",
    title: "Solving systems with matrix row operations",
    skillCode: "PRE.MATRICES",
    related: ["linear-systems", "linear-equations-one-variable", "equivalent-expressions"],
    intro: "Write a system as rows of numbers, eliminate one variable and check the solution in both equations.",
    sections: [
      {
        title: "What does each column stand for?",
        text: "For $x+y=5$, the row $(1,1\\mid5)$ records one copy of $x$, one copy of $y$ and a total of 5. The next equation, $x+2y=7$, has one more copy of $y$. Subtract the entire first row from the second. Both rows contain the same amount of $x$, so the difference tells you what one $y$ is worth.",
        diagram: "rowElimination",
      },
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
      title: "Subtract rows to isolate y",
      question: "Solve $x+y=5$ and $x+2y=7$ using a matrix.",
      steps: [
        "Write the rows as $(1,1\\mid5)$ and $(1,2\\mid7)$. Keep the first row.",
        "Subtract matching entries in the second row. The new row $(0,1\\mid2)$ means $y=2$.",
        "Use $x+2=5$ to find $x=3$. Check the second equation with $3+2(2)=7$.",
      ],
    },
    moreExamples: [{
      title: "Eliminate a coefficient of 2",
      question: "Solve $x+2y=7$ and $2x+3y=12$ by elimination.",
      steps: [
        "The augmented rows are $(1,2\\mid7)$ and $(2,3\\mid12)$. Subtract twice row one from row two.",
        "Row two becomes $(0,-1\\mid-2)$, so $y=2$. Row one then gives $x=3$.",
      ],
    }],
    pitfall: "Apply every row operation to the constant column as well.",
    lesson: {
      quick: {
        question: "Which equation does $(1,2\\mid7)$ represent when the columns are $x$, then $y$?",
        choices: [
          { text: "$2x+y=7$", feedback: "The coefficient of 2 belongs to the second column." },
          { text: "$x+7y=2$", feedback: "The total comes after the bar." },
          { text: "$x+2y=7$", correct: true, feedback: "One copy of $x$ plus two of $y$ gives 7." },
          { text: "$x+y=7$", feedback: "The second coefficient is 2." },
        ],
      },
      review: [
        {
          question: "What does $(0,1\\mid2)$ tell you?",
          choices: [
            { text: "$x=2$", feedback: "There are zero copies of $x$." },
            { text: "$y=0$", feedback: "The zero belongs to the coefficient of $x$." },
            { text: "$x+y=2$", feedback: "The $x$ term has vanished." },
            { text: "$y=2$", correct: true, feedback: "The row says $0x+y=2$." },
          ],
        },
        {
          question: "Which row operation always preserves the solutions?",
          choices: [
            { text: "Swap two rows", correct: true, feedback: "Swapping the order keeps both equations intact." },
            { text: "Erase a row", feedback: "You may lose a necessary condition." },
            { text: "Multiply a row by zero", feedback: "A zero multiplier can erase useful information." },
            { text: "Change only the total", feedback: "Changing only the right side changes the equation." },
          ],
        },
        {
          question: "What does a row $(0,0\\mid5)$ mean?",
          choices: [
            { text: "Every pair works", feedback: "No values make zero equal 5." },
            { text: "No solution", correct: true, feedback: "The row requires $0=5$, which is impossible." },
            { text: "$x=5$", feedback: "The coefficient of $x$ is zero." },
            { text: "$y=5$", feedback: "The coefficient of $y$ is zero too." },
          ],
        },
      ],
      takeaways: [
        "Use a consistent variable order in every row.",
        "Include the right-hand constant in every operation.",
        "Read the simplest row first, then substitute into the others.",
      ],
    },
    check: {
      question: "What does a final row $(0,0\\mid0)$ mean in a system of two equations and two unknowns?",
      solution: "It contributes no additional constraint. If the only other row gives a valid line, every point on that line is a solution.",
    },
  },
  {
    slug: "recognizing-conics",
    title: "Recognizing conics from their equations",
    skillCode: "PRE.CONICS",
    related: ["circles", "quadratic-forms", "reading-graph-features"],
    intro: "Recognize a conic by its squared terms and use the equation to locate points on its axes.",
    sections: [
      {
        title: "What can one minus sign change?",
        text: "In $x^2/9+y^2/4=1$, both terms are nonnegative. Neither can exceed 1, so $x$ stays between $-3$ and 3 and $y$ stays between $-2$ and 2. Change the plus to a minus. Now $x^2/9$ must be at least 1. The graph splits into two branches, one on each side of the gap.",
        diagram: "conicSigns",
      },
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
      title: "Find the ends of the two axes",
      question: "Where does $x^2/9+y^2/4=1$ meet the coordinate axes?",
      steps: [
        "On the horizontal axis, $y=0$. Solve $x^2/9=1$ to get $x=\\pm3$. The points are $(-3,0)$ and $(3,0)$.",
        "On the vertical axis, $x=0$. Solve $y^2/4=1$ to get $y=\\pm2$. The points are $(0,-2)$ and $(0,2)$.",
        "The horizontal radius is longer, so this ellipse stretches farther left and right.",
      ],
    },
    moreExamples: [{
      title: "Locate a shifted ellipse",
      question: "Find the center and horizontal endpoints of $(x-1)^2/9+(y+2)^2/4=1$.",
      steps: [
        "Both terms are positive, so this is an ellipse centered at $(1,-2)$.",
        "Set $y=-2$. Then $(x-1)^2=9$ gives $x=-2$ or $x=4$. The endpoints are $(-2,-2)$ and $(4,-2)$.",
      ],
    }],
    pitfall: "The denominators are squared semiaxis lengths. Take square roots before measuring out from the center.",
    lesson: {
      quick: {
        question: "Which shape is $x^2/9+y^2/4=1$?",
        choices: [
          { text: "A straight line", feedback: "Both variables are squared." },
          { text: "An ellipse", correct: true, feedback: "The squared terms add and the denominators differ." },
          { text: "A parabola", feedback: "A standard parabola has just one squared variable." },
          { text: "A hyperbola", feedback: "The squared terms would have opposite signs." },
        ],
      },
      review: [
        {
          question: "How far from the center does $x^2/16+y^2/9=1$ extend horizontally?",
          choices: [
            { text: "4 units", correct: true, feedback: "At $y=0$, the equation gives $x^2=16$ and a distance of 4." },
            { text: "16 units", feedback: "16 is the squared distance." },
            { text: "3 units", feedback: "3 is the vertical distance." },
            { text: "8 units", feedback: "8 is the full width from left to right." },
          ],
        },
        {
          question: "Which equation describes a circle?",
          choices: [
            { text: "$x^2-y^2=9$", feedback: "The minus sign produces a hyperbola." },
            { text: "$y=x^2$", feedback: "This is a parabola." },
            { text: "$x^2+4y^2=4$", feedback: "The two squared terms have different coefficients." },
            { text: "$x^2+y^2=9$", correct: true, feedback: "The squared terms have the same positive coefficient and the radius is 3." },
          ],
        },
        {
          question: "Which way does $x^2/9-y^2/4=1$ open?",
          choices: [
            { text: "Up only", feedback: "There are two branches." },
            { text: "Up and down", feedback: "The positive term uses $x$." },
            { text: "Left and right", correct: true, feedback: "The equation requires $|x|\\ge3$, so the branches run left and right." },
            { text: "It is closed", feedback: "The difference of squares gives an open hyperbola." },
          ],
        },
      ],
      takeaways: [
        "Two added positive square terms in standard form give an ellipse. Equal denominators give a circle.",
        "For a hyperbola in standard form with right side 1, the positive term indicates the opening direction.",
        "Take square roots of the ellipse’s denominators to get distances from the center.",
      ],
    },
    check: {
      question: "Which way does $(y-1)^2/9-(x+2)^2/4=1$ open?",
      solution: "This hyperbola opens up and down. The positive squared term is vertical and reaches 1 when $y=1\\pm3$ at $x=-2$.",
    },
  },
];

export const calculusReadings: Chapter[] = [
  {
    slug: "limits-and-continuity",
    title: "Limits, holes, and continuity",
    skillCode: "CALC.CONTINUITY",
    relatedVideoSkills: ["PRE.LIMIT_INTUITION", "CALC.LIMITS"],
    related: ["approaching-a-limit", "evaluating-limits", "piecewise-rules"],
    intro: "Decide whether changing a single value will make a graph continuous.",
    sections: [
      {
        title: "Which height fills the gap?",
        text: "Imagine tracing the line $y=x+1$ from either side of $x=2$. Both paths reach height 3. A filled dot at height 5 puts the function value off that path. Move the dot down to the open circle. The two paths and the value now meet. This kind of break is called removable.",
        diagram: "continuityFix",
      },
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
      title: "Repair one value",
      question: "Let $f(x)=x+1$ except that $f(2)=5$. How can you make it continuous at 2?",
      steps: [
        "The left and right limits both equal $2+1=3$.",
        "The actual value is 5. It fails the requirement $f(2)=\\lim_{x\\to2}f(x)$.",
        "Set $f(2)=3$. Changing this one output leaves all nearby values alone.",
      ],
    },
    moreExamples: [{
      title: "Fill a hole after factoring",
      question: "What value at $x=3$ makes $f(x)=(x^2-9)/(x-3)$ continuous?",
      steps: [
        "For $x\\ne3$, factor and cancel to get $f(x)=x+3$.",
        "The nearby values approach 6 from both sides. Define $f(3)=6$ to fill the hole.",
      ],
    }],
    pitfall: "Cancellation describes nearby values. It does not change the domain of the original expression.",
    lesson: {
      quick: {
        question: "Both sides approach 3. Which value of $f(2)$ makes the function continuous at 2?",
        choices: [
          { text: "2", feedback: "Two is the input. Look for the height the graph approaches." },
          { text: "3", correct: true, feedback: "All three heights now agree at 3." },
          { text: "5", feedback: "The original dot sits two units above the hole." },
          { text: "0", feedback: "Zero would put the point on the horizontal axis." },
        ],
      },
      review: [
        {
          question: "What does a filled point at $(2,5)$ tell you?",
          choices: [
            { text: "The limit is 5", feedback: "Nearby heights determine the limit." },
            { text: "There is a hole at 5", feedback: "A filled dot includes the point." },
            { text: "$f(5)=2$", feedback: "Read input first, output second." },
            { text: "$f(2)=5$", correct: true, feedback: "At input 2 the actual output is 5." },
          ],
        },
        {
          question: "Can one new point fix a jump from height 1 to height 4?",
          choices: [
            { text: "No", correct: true, feedback: "One point cannot make the unequal one-sided limits agree." },
            { text: "Yes, at 1", feedback: "That matches only the left side." },
            { text: "Yes, at 4", feedback: "That matches only the right side." },
            { text: "Yes, halfway", feedback: "The midpoint matches neither side." },
          ],
        },
        {
          question: "A limit exists at $x=1$ but $f(1)$ is undefined. What is missing for continuity?",
          choices: [
            { text: "A negative slope", feedback: "Continuous graphs can rise or fall." },
            { text: "A horizontal tangent", feedback: "A sloping line can be continuous." },
            { text: "A value equal to the limit", correct: true, feedback: "Assign the limiting value to fill the hole." },
            { text: "A zero nearby", feedback: "Crossing the horizontal axis is optional." },
          ],
        },
      ],
      takeaways: [
        "Compare the left and right limits first.",
        "For continuity, the function must take the common limiting value.",
        "A jump between different heights cannot be repaired by moving one dot.",
      ],
    },
    check: {
      question: "Can assigning a value at zero make $|x|/x$ continuous there?",
      solution: "No. Its left-hand limit is $-1$ and its right-hand limit is 1. One assigned value cannot make them agree.",
    },
  },
  {
    slug: "derivatives-and-rates",
    title: "From average rate to derivative",
    skillCode: "CALC.DERIVATIVE_CONCEPT",
    relatedVideoSkills: ["CALC.DERIVATIVE_RULES", "CALC.DERIVATIVE_FUNCTIONS"],
    related: ["average-rate-of-change", "approaching-a-limit", "derivatives-of-common-functions"],
    intro: "See how the slope between two points becomes the instantaneous rate as the gap shrinks.",
    sections: [
      {
        title: "What can a smaller time interval tell us?",
        text: "A toy car has position $s(t)=t^2$ meters at time $t$ seconds. Connect the point at 1 second to a later point. This line through two points is a secant. Its slope gives the average velocity. Bring the second point closer to the first. The slopes approach the tangent slope at 1 second, the car’s instantaneous velocity.",
        diagram: "secantZoom",
      },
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
      title: "Shrink the time gap",
      question: "Find the velocity at $t=1$ for $s(t)=t^2$.",
      steps: [
        "From 1 to 2 seconds the position changes from 1 to 4 meters. The average velocity is $(4-1)/(2-1)=3$ meters per second.",
        "From 1 to 1.5 seconds the average is $(2.25-1)/0.5=2.5$. For a general time step $h\\ne0$, the slope is $((1+h)^2-1)/h=2+h$.",
        "As $h$ approaches zero, $2+h$ approaches 2. The velocity at 1 second is 2 meters per second.",
      ],
    },
    moreExamples: [{
      title: "Check a velocity with the power rule",
      question: "A cart's position in meters is $s(t)=t^2+3t$ after $t$ seconds. Find its speed at 2 seconds.",
      steps: [
        "From 2 to $2+h$, its position changes by $7h+h^2$. Dividing by $h$ gives $7+h$.",
        "The limit is 7 meters per second. The derivative rule confirms $s'(t)=2t+3$ and $s'(2)=7$.",
      ],
    }],
    pitfall: "The derivative has units of output per unit of input. Position and velocity have different units.",
    lesson: {
      quick: {
        question: "A car moves from position 1 meter to 4 meters in 1 second. What is its average velocity?",
        choices: [
          { text: "1 m/s", feedback: "One meter is the initial position." },
          { text: "4 m/s", feedback: "Subtract the initial position first." },
          { text: "5 m/s", feedback: "Use the difference of the positions." },
          { text: "3 m/s", correct: true, feedback: "The change is 3 meters in one second." },
        ],
      },
      review: [
        {
          question: "Which line gives the instantaneous slope at a smooth point?",
          choices: [
            { text: "The tangent", correct: true, feedback: "The tangent gives the limiting slope at that point." },
            { text: "The vertical axis", feedback: "The vertical axis has no finite slope." },
            { text: "Any horizontal line", feedback: "A horizontal line has slope zero only." },
            { text: "Any secant", feedback: "A secant measures a rate across an interval." },
          ],
        },
        {
          question: "What does $2+h$ approach as $h$ approaches zero?",
          choices: [
            { text: "0", feedback: "Only the added part shrinks to zero." },
            { text: "3", feedback: "Three is the value when $h=1$." },
            { text: "2", correct: true, feedback: "The remaining constant is 2." },
            { text: "1", feedback: "The expression stays close to 2 for small steps." },
          ],
        },
        {
          question: "What is the derivative of $t^2$?",
          choices: [
            { text: "$t$", feedback: "Bring down the exponent as a factor." },
            { text: "$2t$", correct: true, feedback: "Multiply by 2 and lower the exponent to 1." },
            { text: "$2$", feedback: "That is the derivative of $2t$." },
            { text: "$t^3$", feedback: "Differentiating a positive integer power lowers the exponent." },
          ],
        },
      ],
      takeaways: [
        "A secant slope measures an average rate.",
        "The limit of secant slopes gives the tangent slope when the derivative exists.",
        "Divide the output units by the input units.",
      ],
    },
    check: {
      question: "For $g(x)=3x^4-2x+9$, find the tangent slope at 1.",
      solution: "The derivative is $12x^3-2$. Evaluating at 1 gives a slope of 10.",
    },
  },
  {
    slug: "derivatives-and-extrema",
    title: "Finding maxima and minima with derivatives",
    skillCode: "CALC.DERIVATIVE_APPLICATIONS",
    relatedVideoSkills: ["CALC.GRAPH_ANALYSIS"],
    related: ["derivatives-and-rates", "concavity-and-sign-charts", "quadratic-models"],
    intro: "Use the sign of the slope to spot a turning point, then compare heights to find the overall winner.",
    sections: [
      {
        title: "Where does the climb end?",
        text: "Trace the hill $f(x)=4-(x-2)^2$ on $[0,4]$. Moving right, the height rises until $x=2$ and then falls. The derivative records this as positive, zero, then negative. Switch from checking the peak to checking the endpoints. You need all three heights to identify both extremes on this interval.",
        diagram: "peakSearch",
      },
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
      title: "Compare three candidates",
      question: "Find the absolute maximum and minimum of $4-(x-2)^2$ on $[0,4]$.",
      steps: [
        "The derivative is $-2(x-2)$. Its only zero is at $x=2$, and it exists everywhere.",
        "The interior candidate gives $f(2)=4$. The endpoints give $f(0)=0$ and $f(4)=0$.",
        "The maximum value is 4 at $x=2$. The minimum value is 0 at both endpoints.",
      ],
    },
    moreExamples: [{
      title: "Maximize a rectangle’s area",
      question: "A rectangle has perimeter 20. What side lengths maximize its area?",
      steps: [
        "If one side is $x$, the other is $10-x$. The area is $A(x)=10x-x^2$ on $0\\le x\\le10$, allowing degenerate endpoints for comparison.",
        "The derivative $10-2x$ changes from positive to negative at 5. Both endpoints give zero area, while $A(5)=25$. The maximum occurs for a 5-by-5 square.",
      ],
    }],
    pitfall: "A zero derivative alone does not prove a turning point. For example, $x^3$ keeps increasing through zero.",
    lesson: {
      quick: {
        question: "A smooth graph rises and then falls. What occurs at the turn?",
        choices: [
          { text: "A local maximum", correct: true, feedback: "The nearby heights are lower on both sides." },
          { text: "A local minimum", feedback: "A minimum has the opposite pattern." },
          { text: "A jump", feedback: "A smooth graph stays connected here." },
          { text: "A vertical line", feedback: "The tangent at this smooth peak is horizontal." },
        ],
      },
      review: [
        {
          question: "Which sign change in the derivative indicates a local minimum?",
          choices: [
            { text: "Positive to negative", feedback: "This describes a peak." },
            { text: "Positive to positive", feedback: "The graph keeps rising." },
            { text: "Negative to positive", correct: true, feedback: "The graph falls and then rises." },
            { text: "Negative to negative", feedback: "The graph keeps falling." },
          ],
        },
        {
          question: "Which extra inputs must you check for an absolute maximum on $[0,4]$ after finding interior candidates?",
          choices: [
            { text: "Only 0", feedback: "The other endpoint can be highest." },
            { text: "Both 0 and 4", correct: true, feedback: "Either endpoint can give the largest value." },
            { text: "Only 4", feedback: "The left endpoint can also win." },
            { text: "Neither endpoint", feedback: "A maximum can occur at an endpoint." },
          ],
        },
        {
          question: "The candidate heights are 0, 4 and 0. What is the maximum value?",
          choices: [
            { text: "0", feedback: "Zero is the lowest height." },
            { text: "2", feedback: "Two is the input at the peak in the example." },
            { text: "8", feedback: "Compare the given heights directly." },
            { text: "4", correct: true, feedback: "Four is the greatest of the three outputs." },
          ],
        },
      ],
      takeaways: [
        "Check where the derivative vanishes or fails to exist inside the domain.",
        "A change from rising to falling signals a local maximum.",
        "For absolute extremes on a closed interval, compare function values at candidates and endpoints.",
      ],
    },
    check: {
      question: "Find the absolute maximum of $f(x)=x^2-2x$ on $[0,3]$.",
      solution: "The derivative vanishes at 1. The values at 0, 1, and 3 are 0, $-1$, and 3, so the maximum is 3 at the right endpoint.",
    },
  },
  {
    slug: "integrals-and-accumulation",
    title: "Accumulating change with a definite integral",
    skillCode: "CALC.INTEGRAL_CONCEPT",
    related: ["fundamental-theorem", "basic-integration", "average-rate-of-change"],
    intro: "Turn a rate graph into an amount and track how gains and losses combine.",
    sections: [
      {
        title: "What does a rectangle of water flow measure?",
        text: "A pump adds 3 liters per minute for 2 minutes. The rectangle on the rate graph is 2 minutes wide and 3 liters per minute tall. Multiplying gives 6 liters. Now drain 2 liters in the next minute. That rectangle sits below the time axis and counts as a loss. Adding the signed areas gives the net change.",
        diagram: "signedFlow",
      },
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
      title: "Track the tank level",
      question: "A tank starts with 10 liters. It gains 3 liters per minute for 2 minutes and then loses 2 liters in 1 minute. How much is left?",
      steps: [
        "The first rectangle contributes $3\\cdot2=6$ liters.",
        "The second contributes $(-2)\\cdot1=-2$ liters. Together they give a net change of $6-2=4$ liters.",
        "Add the initial amount to get $10+4=14$ liters.",
      ],
    },
    moreExamples: [{
      title: "Estimate a changing flow rate",
      question: "Water enters at $r(t)=2t$ liters per minute for three minutes. Compare a left sum with the actual change.",
      steps: [
        "For three intervals of width 1, the left heights are 0, 2, and 4. The estimate is 6 liters.",
        "The rate graph is a triangle of base 3 and height 6, so its exact area is 9 liters. The increasing rate makes the left estimate low.",
      ],
    }],
    pitfall: "A rate graph's height is a rate. The width supplies the time needed to turn it into an amount.",
    lesson: {
      quick: {
        question: "A pump adds 3 liters per minute for 2 minutes. How much enters?",
        choices: [
          { text: "2 L", feedback: "Two is the number of minutes." },
          { text: "3 L", feedback: "Three liters enter in one minute." },
          { text: "6 L", correct: true, feedback: "Two minutes at 3 liters each gives 6 liters." },
          { text: "5 L", feedback: "Multiply the rate by the duration." },
        ],
      },
      review: [
        {
          question: "Which contribution represents a loss of 2 liters?",
          choices: [
            { text: "$-2$ L", correct: true, feedback: "A loss has a negative sign and size 2." },
            { text: "$2$ L", feedback: "A positive amount represents a gain." },
            { text: "$0$ L", feedback: "Zero would leave the level unchanged." },
            { text: "$-1$ L", feedback: "This represents a smaller loss." },
          ],
        },
        {
          question: "A tank gains 6 liters and loses 2. What is its net change?",
          choices: [
            { text: "8 L", feedback: "Adding both sizes counts the loss as a gain." },
            { text: "$-4$ L", feedback: "The gain is larger than the loss." },
            { text: "2 L", feedback: "Include the 6 liters that entered." },
            { text: "4 L", correct: true, feedback: "Combine the signed changes to get $6-2=4$." },
          ],
        },
        {
          question: "The initial amount is 10 liters and the net change is 4 liters. What is the final amount?",
          choices: [
            { text: "4 L", feedback: "Include the water already in the tank." },
            { text: "14 L", correct: true, feedback: "The final amount is $10+4=14$ liters." },
            { text: "10 L", feedback: "Ten was the starting amount." },
            { text: "6 L", feedback: "The change is positive, so add it." },
          ],
        },
      ],
      takeaways: [
        "Multiply a constant rate by the time spent at that rate.",
        "Areas below the time axis count negatively for net change.",
        "Add net change to the initial amount to find the final amount.",
      ],
    },
    check: {
      question: "A tank starts with 20 liters, gains 8 liters and loses 3 liters. What is its net change and final amount?",
      solution: "The net signed change is 5 liters, giving a final amount of 25 liters.",
    },
  },
  {
    slug: "fundamental-theorem",
    title: "Antiderivatives and the fundamental theorem",
    skillCode: "CALC.FTC",
    relatedVideoSkills: ["CALC.INTEGRATION"],
    related: ["integrals-and-accumulation", "basic-integration", "derivatives-and-rates"],
    intro: "Connect the area collected so far with the rate at which that area is growing.",
    sections: [
      {
        title: "How can the same graph give two answers?",
        text: "Suppose water flows in at $f(t)=2t$ liters per minute. Let $A(x)$ be the liters collected from minute 0 to minute $x$. The shaded triangle gives the total $A(x)$. Its right edge shows the current rate $A'(x)$. Switch views at minute 3. The area and the edge use different units because they answer different questions.",
        diagram: "areaRate",
      },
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
      title: "Read area and rate at minute 3",
      question: "If $A(x)=\\int_0^x 2t\\,dt$, find $A(3)$ and $A'(3)$.",
      steps: [
        "At 3 minutes the rate is $2(3)=6$ liters per minute. This is the height of the triangle.",
        "Its base is 3 minutes, so $A(3)=\\frac12(3)(6)=9$ liters. The antiderivative $t^2$ confirms $3^2-0^2=9$.",
        "The fundamental theorem gives $A'(x)=2x$. At minute 3 the total is growing at 6 liters per minute.",
      ],
    },
    moreExamples: [{
      title: "Start the accumulation at 1",
      question: "For $A(x)=\\int_1^x 3t^2\\,dt$, find $A(2)$ and $A'(2)$.",
      steps: [
        "An antiderivative is $t^3$, so $A(2)=2^3-1^3=7$.",
        "The rate of accumulation at 2 is the integrand there: $A'(2)=3(2)^2=12$.",
      ],
    }],
    pitfall: "When using an antiderivative for a definite integral, subtract its value at the lower endpoint even when that endpoint is zero.",
    lesson: {
      quick: {
        question: "Which part of the rate graph gives the total collected from 0 to 3?",
        choices: [
          { text: "The endpoint height", feedback: "Height tells you the current rate." },
          { text: "The shaded area", correct: true, feedback: "Area combines the rate with elapsed time." },
          { text: "The slope of the line", feedback: "Slope tells you how fast the rate changes." },
          { text: "The length of the base", feedback: "The base measures time alone." },
        ],
      },
      review: [
        {
          question: "If $A(x)=\\int_0^x 2t\\,dt$, what is $A'(x)$?",
          choices: [
            { text: "$x^2$", feedback: "This is the total $A(x)$." },
            { text: "2", feedback: "This differentiates the rate itself." },
            { text: "0", feedback: "The lower bound stays fixed but the upper bound moves." },
            { text: "$2x$", correct: true, feedback: "The derivative returns the rate evaluated at the moving endpoint." },
          ],
        },
        {
          question: "What is the integral from 2 to 2 of a continuous function?",
          choices: [
            { text: "2", feedback: "Two is an endpoint." },
            { text: "1", feedback: "The interval has no width." },
            { text: "0", correct: true, feedback: "Equal bounds give zero width and zero area." },
            { text: "The height at 2", feedback: "A height alone gives no area." },
          ],
        },
        {
          question: "If $F'=f$, $F(5)=12$ and $F(1)=4$, what is $\\int_1^5 f(x)\\,dx$?",
          choices: [
            { text: "8", correct: true, feedback: "Use upper minus lower, $12-4=8$." },
            { text: "16", feedback: "Subtract the lower value." },
            { text: "12", feedback: "Account for the lower endpoint too." },
            { text: "$-8$", feedback: "Use the upper value first." },
          ],
        },
      ],
      takeaways: [
        "An antiderivative is a function whose derivative gives the integrand.",
        "To compute a definite integral, evaluate an antiderivative at the upper bound and subtract its value at the lower bound.",
        "For a continuous rate and a variable upper bound $x$, the derivative of the accumulated total is the rate at $x$.",
      ],
    },
    check: {
      question: "If $B(x)=\\int_4^x (t+1)\\,dt$, what are $B(4)$ and $B'(4)$?",
      solution: "The integral over zero width is 0. Its derivative at 4 is $4+1=5$.",
    },
  },
];
