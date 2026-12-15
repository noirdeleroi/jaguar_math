import type { Chapter } from "./sat-textbook";

export const commonBase: Chapter = {
  slug: "exponential-equations-common-base",
  title: "Exponential equations with a common base",
  skill: "Exponential equations with a common base",
  skillCode: null,
  leadVideo: {
    title: "Solving exponential equations using exponent properties | Khan Academy",
    url: "https://www.youtube.com/watch?v=etl9KKf6se0",
  },
  relatedVideoSkills: ["ALG.EXPONENT_RULES", "ALG.RATIONAL_EXPONENTS"],
  related: ["powers-and-roots", "rational-exponents", "exponential-growth-and-decay"],
  intro: "Squaring 4 and raising 2 to the fourth power both give 16. Can you use that connection to find a missing exponent? Start by counting the factors of 2 inside each power.",
  sections: [
    {
      title: "Count the same kind of factor",
      text: "Start with $4^x=8$. One group of 4 contains two factors of 2, so $4^x=(2^2)^x=2^{2x}$. The other side is $2^3$. Select Rewrite to see both powers in base 2, then Match to find the exponent. A fractional answer is possible.",
      diagram: "commonBase",
    },
    {
      title: "Why matching exponents works",
      text: "For a fixed base greater than 1, larger exponents always give larger values. For a base strictly between 0 and 1, the values always decrease. Either way, equal outputs require equal exponents. Base 1 is an exception because every power of 1 equals 1.",
    },
    {
      title: "Translate fractions and roots",
      text: "A reciprocal reverses the sign of the exponent. For example, $1/25=5^{-2}$. A root divides the exponent, so $\\sqrt{5}=5^{1/2}$. Combining these moves gives $1/\\sqrt{5}=5^{-1/2}$. Check that a negative exponent with base 5 gives a positive number below 1.",
    },
    {
      title: "Isolate the power before matching",
      text: "In $3\\cdot2^t=48$, the 3 multiplies the power. Divide by 3 first to get $2^t=16$. Now the right side is $2^4$, so $t=4$. Check by substituting into the original equation.",
    },
  ],
  example: {
    title: "A fraction of a group",
    question: "What value of $x$ makes $4^x=8$?",
    steps: [
      "Write both sides with base 2. The equation becomes $2^{2x}=2^3$.",
      "Match the exponents to get $2x=3$, so $x=3/2$.",
      "Check the fractional power. $4^{3/2}=(\\sqrt{4})^3=2^3=8$.",
    ],
  },
  moreExamples: [{
    title: "Keep the entire exponent together",
    question: "Solve $9^{x-1}=1/27$.",
    steps: [
      "Use $9=3^2$ and $1/27=3^{-3}$. The left side becomes $3^{2(x-1)}$.",
      "Equate exponents. From $2x-2=-3$ we get $x=-1/2$.",
      "At this value the original exponent is $-3/2$. The reciprocal of $(\\sqrt{9})^3$ is indeed $1/27$.",
    ],
  }],
  pitfall: "In a power of a power, multiply the exponents. The rule for adding exponents applies when you multiply two powers with the same base.",
  lesson: {
    quick: {
      question: "Which power of 2 equals 8?",
      choices: [
        { text: "$2^2$", feedback: "Two factors of 2 give 4." },
        { text: "$2^3$", correct: true, feedback: "Three factors give 2 times 2 times 2, or 8." },
        { text: "$2^4$", feedback: "A fourth factor doubles 8 to 16." },
        { text: "$2^8$", feedback: "Eight is the target value. Count the factors needed to reach it." },
      ],
    },
    review: [
      {
        question: "Which expression equals $1/9$?",
        choices: [
          { text: "$3^2$", feedback: "That gives 9. Take its reciprocal." },
          { text: "$-3^2$", feedback: "A minus sign in front gives a negative number." },
          { text: "$3^{-1}$", feedback: "This gives one third. You need a second factor of one third." },
          { text: "$3^{-2}$", correct: true, feedback: "The negative exponent takes the reciprocal of 3 squared." },
        ],
      },
      {
        question: "If $2^{x+1}=16$, what is $x$?",
        choices: [
          { text: "$3$", correct: true, feedback: "The whole exponent is 4, so subtract 1 to find x." },
          { text: "$4$", feedback: "Four is the value of x plus 1." },
          { text: "$5$", feedback: "Undo the extra 1 by subtracting it." },
          { text: "$8$", feedback: "Dividing 16 by 2 does not count the factors of 2." },
        ],
      },
      {
        question: "Which exponent belongs on 3 when you rewrite $9^{x+1}$ in base 3?",
        choices: [
          { text: "$2x+1$", feedback: "Multiply both parts inside the parentheses by 2." },
          { text: "$x+3$", feedback: "A power raised to a power calls for multiplication." },
          { text: "$2x+2$", correct: true, feedback: "Two times the whole exponent gives 2x plus 2." },
          { text: "$x+1$", feedback: "Changing 9 to 3 introduces an extra factor of 2 in the exponent." },
        ],
      },
    ],
    takeaways: [
      "Isolate the power and find a positive base other than 1 that works on both sides.",
      "Use negative exponents for reciprocals and fractional exponents for roots.",
      "Match whole exponents and check your answer in the original equation.",
    ],
  },
  check: {
    question: "A game starts you with 5 points. The total doubles every 3 rounds. At the end of which round will the total first reach 80?",
    solution: "Solve $5\\cdot2^{r/3}=80$. Divide by 5 to get $2^{r/3}=16=2^4$. Four doubling periods take $4(3)=12$ rounds.",
  },
};

export const nonlinearMatches: Chapter = {
  slug: "matching-nonlinear-graphs",
  title: "Matching nonlinear graphs, equations and tables",
  skill: "Matching nonlinear graphs, equations and tables",
  skillCode: null,
  leadVideo: {
    title: "Matching functions to their graphs | Khan Academy",
    url: "https://www.youtube.com/watch?v=EwEbZI57P1o",
  },
  relatedVideoSkills: ["FUNC.GRAPH_FEATURES", "FUNC.POLYNOMIAL", "FUNC.RATIONAL"],
  related: ["nonlinear-functions", "quadratic-forms", "polynomial-graphs", "rational-functions"],
  intro: "Two curves can pass through the same point and behave very differently everywhere else. Use one feature to narrow the choices and a second feature to settle the match.",
  sections: [
    {
      title: "Start with the shape and intercepts",
      text: "The curve below opens upward and crosses the horizontal axis at 1 and 3. If it is a quadratic, those zeros tell us it has the form $a(x-1)(x-3)$. Select Table to see the values, then Rule to find the missing multiplier.",
      diagram: "matchCurve",
    },
    {
      title: "Read a table in equal steps",
      text: "With evenly spaced inputs, a constant nonzero second difference points to a quadratic model. A constant ratio between consecutive nonzero outputs suggests an exponential model. If the input gaps vary, first compare changes over equal intervals. A short table can fit more than one rule.",
      table: {
        headers: ["Input", "Square", "Power of 2"],
        rows: [["0", "0", "1"], ["1", "1", "2"], ["2", "4", "4"], ["3", "9", "8"]],
        caption: "Both rules give 4 at input 2. At input 3 the square gives 9 while the power of 2 gives 8.",
      },
    },
    {
      title: "Read a polynomial at its zeros",
      text: "A factor $x+2$ gives a zero at $-2$. A factor $(x-1)^2$ gives a zero at 1. If the other factors are nonzero there, the graph crosses at the first zero and turns back at the second. Odd multiplicities change the sign and even multiplicities preserve it.",
    },
    {
      title: "Look for missing inputs",
      text: "The rule $y=1/(x-2)+3$ has a vertical asymptote at $x=2$ and approaches $y=3$ far to either side. A denominator of zero always rules out an input. If its factor cancels completely and the simplified rule is finite there, the graph has a hole at that input instead.",
    },
    {
      title: "Use the ends to break a tie",
      text: "Far from zero, the highest power controls a polynomial. A positive leading term of even degree sends both ends up. A positive leading term of odd degree sends the left end down and the right end up. A negative leading coefficient reverses those directions.",
    },
  ],
  example: {
    title: "Find the vertical scale",
    question: "A parabola crosses at $x=1$ and $x=3$ and passes through $(0,6)$. What is its equation?",
    steps: [
      "Start with $y=a(x-1)(x-3)$. Each listed zero makes one factor vanish.",
      "At $x=0$, the output is $6=a(-1)(-3)=3a$. Therefore $a=2$.",
      "The rule is $y=2(x-1)(x-3)$. At the midpoint $x=2$ it gives $-2$, the height of the vertex.",
    ],
  },
  moreExamples: [{
    title: "Distinguish two matching outputs",
    question: "A table contains $(1,2)$ and $(2,4)$. Could the rule be $2x$ or $2^x$? What if the next row is $(3,8)$?",
    steps: [
      "Both candidates fit the first two rows. The linear rule adds 2 per step and the exponential rule doubles.",
      "At 3 the linear rule predicts 6 and the exponential rule predicts 8. Only $2^x$ fits all three rows among these choices.",
    ],
  }],
  pitfall: "A zero determines a factor, but it leaves the vertical scale open. Use a point away from the zeros to check that scale.",
  lesson: {
    quick: {
      question: "Which factor must a polynomial have if its graph crosses at $x=3$?",
      choices: [
        { text: "$x+3$", feedback: "This factor vanishes at negative 3." },
        { text: "$3x$", feedback: "This vanishes at zero." },
        { text: "$x-3$", correct: true, feedback: "Substitute 3 to make this factor zero." },
        { text: "$x-1$", feedback: "This gives a zero at 1." },
      ],
    },
    review: [
      {
        question: "As $x$ goes from 0 to 1 to 2, the outputs are 3, 6 and 12. Which rule fits?",
        choices: [
          { text: "$3\\cdot2^x$", correct: true, feedback: "It starts at 3 and doubles at every step." },
          { text: "$3+3x$", feedback: "That gives 9 at input 2." },
          { text: "$2\\cdot3^x$", feedback: "That starts at 2." },
          { text: "$3x^2$", feedback: "At zero this gives zero." },
        ],
      },
      {
        question: "Where is the vertical asymptote of $y=1/(x+4)$?",
        choices: [
          { text: "$x=4$", feedback: "At 4 the denominator equals 8." },
          { text: "$y=0$", feedback: "That is the horizontal asymptote." },
          { text: "$x=0$", feedback: "At zero the denominator equals 4." },
          { text: "$x=-4$", correct: true, feedback: "Negative 4 makes the denominator zero and the numerator stays 1." },
        ],
      },
      {
        question: "The rules $x^2$ and $2^x$ both give 4 at input 2. Which output at input 3 would favor $x^2$?",
        choices: [
          { text: "$8$", feedback: "Eight is the value of 2 cubed." },
          { text: "$9$", correct: true, feedback: "Three squared is 9, so this row separates the rules." },
          { text: "$4$", feedback: "Four was the shared output at input 2." },
          { text: "$6$", feedback: "Six is twice 3. A square multiplies 3 by itself." },
        ],
      },
    ],
    takeaways: [
      "Use zeros to find factors and a nonzero output to check scale.",
      "Compare differences and ratios only over equal input steps.",
      "Check excluded inputs and the direction of each end before accepting a rule.",
    ],
  },
  check: {
    question: "A cubic touches the axis at $-1$, crosses at 2 and passes through $(0,4)$. Find the rule.",
    solution: "The touch uses two factors, so write $y=a(x+1)^2(x-2)$. At zero we get $4=-2a$, so $a=-2$. The rule is $y=-2(x+1)^2(x-2)$.",
  },
};
