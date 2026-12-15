import type { Chapter } from "./sat-textbook";

export const inequalitySystems: Chapter = {
  slug: "systems-of-inequalities",
  title: "Systems of inequalities",
  skill: "Systems of inequalities",
  skillCode: null,
  leadVideo: {
    title: "Graphing systems of inequalities and checking solutions | Khan Academy",
    url: "https://www.youtube.com/watch?v=YjT3QYfoy4Q",
  },
  relatedVideoSkills: ["ALG.LINEAR_INEQUALITIES"],
  related: ["linear-systems", "compound-inequalities"],
  intro: "Can a point sit on one boundary and still satisfy both rules? Draw each allowed region, then look for the points they share.",
  sections: [
    {
      title: "One region for each rule",
      text: "The first rule, $y\\ge x$, allows points on or above the rising line. The second, $y<4-x$, allows points strictly below the falling line. Switch between the rules, then select Both. The green overlap shows where both tests pass.",
      diagram: "sharedRegion",
    },
    {
      title: "Does the edge count?",
      text: "Replace the inequality sign with an equals sign to draw the boundary. Use a solid line for $\\le$ or $\\ge$ because equality is allowed. Use a dashed line for $<$ or $>$ because equality fails. Where a solid edge meets a dashed one, the dashed rule still excludes that point.",
    },
    {
      title: "Which side should you shade?",
      text: "Pick a point away from the boundary and substitute it. For $2x+y\\le 6$, the origin gives $0\\le6$, so shade the side containing the origin. If the line goes through the origin, try $(0,1)$ or another point off the line. The test also works for vertical boundaries like $x>3$.",
    },
    {
      title: "Find the last allowed whole number",
      text: "A budget and a seat limit can both cap the same quantity. Fix the known quantity and solve each restriction separately. Use the tighter upper bound and check whether equality is allowed. If $n<7$, the largest whole number is 6.",
    },
  ],
  example: {
    title: "Test two points on the solid edge",
    question: "Do $(1,1)$ and $(2,2)$ satisfy both $y\\ge x$ and $y<4-x$?",
    steps: [
      "Both points have equal coordinates, so both pass the first test.",
      "At $(1,1)$, the second test gives $1<3$. This point belongs to the overlap.",
      "At $(2,2)$, it gives $2<2$, which is false. The two lines meet here, but the meeting point is excluded.",
    ],
  },
  moreExamples: [{
    title: "Pack a van",
    question: "A van holds 12 crates and carries at most 55 kg. Four 6 kg crates are already inside. How many more 4 kg crates can fit?",
    steps: [
      "Let $n$ count the extra crates. Space requires $4+n\\le12$, so $n\\le8$.",
      "Weight requires $24+4n\\le55$, so $n\\le7.75$. The largest feasible whole number is 7.",
      "Seven extras give 11 crates and 52 kg. Eight would weigh 56 kg, over the limit.",
    ],
  }],
  pitfall: "A point can satisfy one inequality perfectly and fail the other. Test every rule, especially when the point lies on an edge.",
  lesson: {
    quick: {
      question: "How should you draw the boundary for $y<4-x$?",
      choices: [
        { text: "Solid, shade above", feedback: "That would include equality and larger values." },
        { text: "Dashed, shade above", feedback: "The dashed edge is right. Smaller heights lie below it." },
        { text: "Dashed, shade below", correct: true, feedback: "The strict sign excludes the edge and allows smaller heights." },
        { text: "Solid, shade below", feedback: "A solid edge would include points with y equal to 4 minus x." },
      ],
    },
    review: [
      {
        question: "Which point satisfies both $x\\ge2$ and $y<3$?",
        choices: [
          { text: "$(2,1)$", correct: true, feedback: "Equality is allowed for x, and 1 is below 3." },
          { text: "$(1,2)$", feedback: "Its first coordinate is less than 2." },
          { text: "$(3,3)$", feedback: "The second coordinate must be strictly below 3." },
          { text: "$(2,4)$", feedback: "Its height is above the allowed region." },
        ],
      },
      {
        question: "If $y\\ge x$ and $y<4-x$, which whole values of $y$ work at $x=1$?",
        choices: [
          { text: "0 and 1", feedback: "Zero is below the lower edge at 1." },
          { text: "1, 2 and 3", feedback: "Three sits on the excluded upper edge." },
          { text: "Only 2", feedback: "The lower edge at 1 is included." },
          { text: "1 and 2", correct: true, feedback: "The height must be at least 1 and strictly below 3." },
        ],
      },
      {
        question: "A whole number $n$ satisfies $n\\le10$ and $2n<16$. What is its greatest possible value?",
        choices: [
          { text: "$6$", feedback: "Seven also satisfies both rules." },
          { text: "$7$", correct: true, feedback: "Twice 7 is 14. The next number would give 16, which is excluded." },
          { text: "$8$", feedback: "Twice 8 equals 16. The rule requires less." },
          { text: "$10$", feedback: "Ten meets the first cap but exceeds the second." },
        ],
      },
    ],
    takeaways: [
      "Mark each edge solid or dashed before shading.",
      "A solution must be in every allowed region.",
      "For a whole-number maximum, check the candidate and the next integer.",
    ],
  },
  check: {
    question: "For $x\\ge0$, $y\\ge x$ and $2x+y<10$, what is the greatest integer $x$ for which a solution exists?",
    solution: "The smallest allowed height is $y=x$. That gives $3x<10$. The point $(3,3)$ works, and at $x=4$ even the smallest total is 12. The maximum is 3.",
  },
};

export const solutionCounts: Chapter = {
  slug: "unknown-coefficients-and-solution-counts",
  title: "Unknown coefficients and solution counts",
  skill: "Unknown coefficients and solution counts",
  skillCode: null,
  leadVideo: {
    title: "Infinitely many solutions vs. no solution | Mr. T Chung’s Math Prep",
    url: "https://www.youtube.com/watch?v=D6pR9h5xDFw",
  },
  relatedVideoSkills: ["ALG.SYSTEMS_LINEAR", "ALG.LINEAR_EQ_1VAR"],
  related: ["parallel-and-perpendicular-lines", "solving-for-a-whole-expression"],
  intro: "A question asks which value of k makes a system impossible. Instead of hunting for x and y, decide what the two lines would have to look like.",
  sections: [
    {
      title: "How many points do the lines share?",
      text: "Keep $y=x+1$ fixed. The second line is $y=kx+b$. Change its slope from $-1$ to $1$. With the intercept still at 3, the lines are parallel. Now match the intercept too. Every point on one line is also on the other.",
      diagram: "solutionCount",
    },
    {
      title: "Read what survives cancellation",
      text: "In $ax+b=cx+d$, subtract $cx$ and $b$ to get $(a-c)x=d-b$. If $a\\ne c$, division gives exactly one value of $x$. If the coefficients match, the left side becomes zero. A true statement like $0=0$ holds for every real input. A contradiction like $0=5$ never holds.",
    },
    {
      title: "Compare whole rows",
      text: "For two linear equations that each describe a line, try scaling one entire equation to match the variable terms in the other. If the constants match too, the lines coincide. If only the constants differ, the lines are parallel and distinct. When the variable terms are not proportional, the lines cross once. This works for vertical lines too.",
    },
    {
      title: "Check the special value first",
      text: "Dividing by an expression such as $k-2$ silently assumes $k\\ne2$. Test $k=2$ in the original equation first. It may be the very value the question asks for.",
    },
  ],
  example: {
    title: "Force a contradiction",
    question: "For which $k$ does $3x+1=kx+7$ have no solution?",
    steps: [
      "Rearrange to $(3-k)x=6$. A nonzero coefficient would give one solution.",
      "Set $3-k=0$, so $k=3$. Substitution gives $0=6$, which is impossible.",
    ],
  },
  moreExamples: [{
    title: "Make every point work",
    question: "Which $k$ and $b$ give infinitely many solutions to $2x-3y=5$ and $kx+9y=b$?",
    steps: [
      "Multiply the first row by $-3$ to turn $-3y$ into $9y$.",
      "The entire row becomes $-6x+9y=-15$. Both equations describe the same line when $k=-6$ and $b=-15$.",
      "If $k=-6$ but $b$ differs from $-15$, the same left side would have to equal two different numbers. That gives no solution.",
    ],
  }],
  pitfall: "Matching just one coefficient tells you very little. Scale both variable terms and the constant before comparing equations.",
  lesson: {
    quick: {
      question: "How many solutions do $y=x+1$ and $y=x+3$ share?",
      choices: [
        { text: "None", correct: true, feedback: "The lines have the same slope and different intercepts." },
        { text: "One", feedback: "A single crossing would require different slopes." },
        { text: "Two", feedback: "Distinct straight lines cannot cross twice." },
        { text: "Infinitely many", feedback: "The intercepts would also need to match." },
      ],
    },
    review: [
      {
        question: "Solving a linear equation leaves $0=0$. Which inputs work?",
        choices: [
          { text: "Only 0", feedback: "The zeros came from cancellation. No condition on x remains." },
          { text: "No inputs", feedback: "Zero does equal zero, so the statement is true." },
          { text: "Every real number", correct: true, feedback: "The equation simplifies to a true statement for every input." },
          { text: "Only 1", feedback: "Nothing in the final statement singles out 1." },
        ],
      },
      {
        question: "Which $k$ makes $kx+2=4x+9$ impossible?",
        choices: [
          { text: "$2$", feedback: "Two is the left constant. The variable terms would still differ." },
          { text: "$4$", correct: true, feedback: "The variable terms cancel and leave the false statement 2 equals 9." },
          { text: "$7$", feedback: "Seven is the gap between constants. The slopes would differ." },
          { text: "$9$", feedback: "Nine is a constant on the right. Match the x terms." },
        ],
      },
      {
        question: "Which equation describes the same line as $x+2y=6$?",
        choices: [
          { text: "$2x+4y=6$", feedback: "You doubled only the left side." },
          { text: "$2x+2y=12$", feedback: "The y coefficient also needs doubling." },
          { text: "$x+2y=12$", feedback: "Changing only the constant shifts the line." },
          { text: "$2x+4y=12$", correct: true, feedback: "Every term was multiplied by 2, so the solution set is unchanged." },
        ],
      },
    ],
    takeaways: [
      "Different slopes give one crossing. Equal slopes require an intercept check.",
      "A contradiction gives no solutions. An identity holds for all allowed inputs.",
      "Test values that make a coefficient vanish before dividing.",
    ],
  },
  check: {
    question: "For which values of $k$ do $kx+2y=4$ and $3x+6y=12$ have exactly one solution?",
    solution: "Divide the second row by 3 to get $x+2y=4$. At $k=1$ the lines coincide. Every other real value of $k$ gives one intersection, at $(0,2)$.",
  },
};

export const wholeExpression: Chapter = {
  slug: "solving-for-a-whole-expression",
  title: "Solving for a whole expression",
  skill: "Solving for a whole expression",
  skillCode: null,
  leadVideo: {
    title: "Finding a value without solving for x | Easy-way Maths",
    url: "https://www.youtube.com/watch?v=ITDUYm-8PR4",
  },
  relatedVideoSkills: ["ALG.LINEAR_EQ_1VAR", "ALG.SYSTEMS_LINEAR"],
  related: ["rearranging-formulas", "equivalent-expressions"],
  intro: "If three identical boxes and a 4 kg weight balance 25 kg, how much does one box weigh? A repeated expression can act like a box even when you cannot see what is inside.",
  sections: [
    {
      title: "Circle the requested quantity",
      text: "Suppose each box has mass $2x+1$ kilograms. Call that entire expression $B$. The balance reads $3B+4=25$. Remove the extra weight from each side and share the remaining mass equally. Stop when you know the mass of one box.",
      diagram: "expressionBoxes",
    },
    {
      title: "Look for a scale factor",
      text: "If $6x-9y=27$ and the question asks for $2x-3y$, divide every term by 3. The target is 9. A single equation can determine this combination even when it cannot determine either variable separately.",
    },
    {
      title: "Make the target with two rows",
      text: "Compare the coefficients you need with those in each row. To find a sum, try adding the equations. To find a difference, try subtracting. You can multiply a row first if that makes the coefficients line up. Always perform the identical operation on the right sides.",
    },
    {
      title: "Watch the order of subtraction",
      text: "If the result is $y-x=5$ but the target is $x-y$, multiply both sides by $-1$. The answer is $-5$. Subtracting an entire row reverses every sign in that row.",
    },
  ],
  example: {
    title: "Unpack only what you need",
    question: "If $3(2x+1)+4=25$, what is $2x+1$?",
    steps: [
      "Think of the parentheses as one box. Subtract 4 from each side to get $3(2x+1)=21$.",
      "Divide by 3. The box is worth 7. Substituting the box back gives $3(7)+4=25$.",
    ],
  },
  moreExamples: [{
    title: "Build a difference",
    question: "Given $5x+2y=26$ and $x+6y=18$, find $x-y$.",
    steps: [
      "Subtract the second equation from the first. The left side is $5x+2y-(x+6y)=4x-4y$.",
      "Subtract in the same order on the right to get $26-18=8$.",
      "Factor to get $4(x-y)=8$. Divide by 4. The requested difference is 2.",
    ],
  }],
  pitfall: "After finding the requested expression, check the wording again. If the question asks for twice that expression, one final multiplication remains.",
  lesson: {
    quick: {
      question: "If $4(x+3)=20$, what is $x+3$?",
      choices: [
        { text: "$2$", feedback: "That is x alone. The question asks for the whole group." },
        { text: "$4$", feedback: "Four counts the groups." },
        { text: "$17$", feedback: "The 3 belongs inside the group. Divide the total by 4 first." },
        { text: "$5$", correct: true, feedback: "Four equal groups total 20, so each is worth 5." },
      ],
    },
    review: [
      {
        question: "If $2x-3y=6$, what is $4x-6y$?",
        choices: [
          { text: "$3$", feedback: "Halving would make the coefficients smaller." },
          { text: "$12$", correct: true, feedback: "Both coefficients doubled, so double the right side too." },
          { text: "$6$", feedback: "The expression changed by a factor of 2." },
          { text: "$9$", feedback: "Adding 3 cannot double both variable terms." },
        ],
      },
      {
        question: "If $2x+y=7$ and $x+2y=8$, what is $x+y$?",
        choices: [
          { text: "$5$", correct: true, feedback: "Adding gives three copies of the sum equal to 15. Divide by 3." },
          { text: "$15$", feedback: "Fifteen is three times the requested sum." },
          { text: "$1$", feedback: "Subtracting the equations gives a difference." },
          { text: "$3$", feedback: "Three counts how many copies of the sum you get." },
        ],
      },
      {
        question: "You found $y-x=4$. What is $x-y$?",
        choices: [
          { text: "$4$", feedback: "Reversing a difference changes its sign." },
          { text: "$0$", feedback: "Zero would mean the variables are equal." },
          { text: "$-4$", correct: true, feedback: "Multiply both sides by negative one to reverse the difference." },
          { text: "$1/4$", feedback: "A reciprocal reverses division, not subtraction." },
        ],
      },
    ],
    takeaways: [
      "Name a repeated group and isolate it as one quantity.",
      "Scale, add or subtract entire equations to match the requested coefficients.",
      "Check the sign, scale and order of the final expression.",
    ],
  },
  check: {
    question: "If $3x+y=14$ and $x+2y=8$, find $5x$ without finding $y$.",
    solution: "Double the first row to get $6x+2y=28$. Subtract the second row to get $5x=20$. The requested value is 20.",
  },
};
