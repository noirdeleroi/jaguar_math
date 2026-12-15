import { commonBase, findingInputs, nonlinearMatches } from "./sat-textbook-advanced.ts";
import type { Chapter } from "./sat-textbook";
import { inequalitySystems, solutionCounts, wholeExpression } from "./sat-textbook-algebra.ts";

export const algebraLessons: Chapter[] = [
  {
    slug: "linear-equations-two-variables",
    title: "Linear equations in two variables",
    skill: "Linear equations in two variables",
    skillCode: "ALG.LINEAR_EQ_2VAR",
    relatedVideoSkills: ["FUNC.MULTIPLE_REPRESENTATIONS"],
    related: ["linear-functions", "linear-systems", "matching-tables-and-graphs", "parallel-and-perpendicular-lines"],
    intro: "Test an ordered pair, locate both intercepts and see why a single equation can describe a whole line.",
    sections: [
      {
        title: "Does the point lie on the line?",
        text: "Suppose $x+y=6$. Choosing $x=2$ leaves 4 for $y$, so $(2,4)$ belongs on the line. Keeping $x=2$ and changing $y$ to 5 puts the point one unit above it. Every point on the line gives a pair whose sum is exactly 6.",
        diagram: "orderedPair",
      },
      {
        title: "Move between equation and graph",
        text: "In $y=mx+b$, the slope $m$ tells you how much $y$ changes for each step right. The line crosses the vertical axis at $(0,b)$. A vertical line such as $x=4$ fixes the horizontal position and allows any height. It has undefined slope, so use the standard form $Ax+By=C$ with $B=0$ and $A\\ne0$."
      },
      {
        title: "Find intercepts and compare lines",
        text: "Set $x=0$ to find the $y$-intercept and $y=0$ to find the $x$-intercept, when they exist. Distinct nonvertical lines with the same slope are parallel. Checking an ordered pair means substituting both coordinates into the original equation.",
      },
    ],
    example: {
      title: "Build a line from its intercepts",
      question: "Where does $x+y=6$ cross each axis?",
      steps: [
        "Every point on the horizontal axis has $y=0$. That gives $x+0=6$, so mark $(6,0)$.",
        "On the vertical axis, $x=0$. Now $y=6$, so mark $(0,6)$.",
        "Draw the straight line through the two marks. Check a point between them, such as $(3,3)$, by adding its coordinates.",
      ],
    },
    moreExamples: [{
      title: "Read slope from standard form",
      question: "Find the slope and intercepts of $3x+2y=12$.",
      steps: [
        "Subtract $3x$ from both sides to get $2y=12-3x$.",
        "Divide each term by 2 to get $y=-\\tfrac32x+6$. The slope is $-3/2$.",
        "Setting $x=0$ gives $(0,6)$. Setting $y=0$ in the original equation gives $3x=12$, so the other intercept is $(4,0)$.",
      ],
    }],
    pitfall: "The coefficient of $x$ in standard form is not automatically the slope. Solve for $y$ first, or use $-A/B$ when $B\\ne0$.",
    lesson: {
      quick: {
        question: "Which point lies on $x+y=6$?",
        choices: [
          { text: "$(1,6)$", feedback: "That pair adds to 7." },
          { text: "$(4,1)$", feedback: "That sum falls one short of 6." },
          { text: "$(4,2)$", correct: true, feedback: "Substituting gives $4+2=6$." },
          { text: "$(0,0)$", feedback: "The origin gives a sum of zero." },
        ],
      },
      review: [
        {
          question: "Which coordinate must be zero on the $x$-axis?",
          choices: [
            { text: "The $y$-coordinate", correct: true, feedback: "Points along the horizontal axis have zero height." },
            { text: "The $x$-coordinate", feedback: "That describes the vertical axis." },
            { text: "Both coordinates", feedback: "Only the origin needs both coordinates to be zero." },
            { text: "Neither coordinate", feedback: "An axis fixes one coordinate." },
          ],
        },
        {
          question: "What is the slope of $y=3x+2$?",
          choices: [
            { text: "$2$", feedback: "Two is the output when $x=0$." },
            { text: "$5$", feedback: "Five is the output at $x=1$." },
            { text: "$-3$", feedback: "The coefficient is positive, so this line rises." },
            { text: "$3$", correct: true, feedback: "Each increase of 1 in $x$ adds 3 to $y$." },
          ],
        },
        {
          question: "Which equation gives a vertical line?",
          choices: [
            { text: "$y=4$", feedback: "A constant height gives a horizontal line." },
            { text: "$x=4$", correct: true, feedback: "Every point has the same horizontal position, while its height can vary." },
            { text: "$y=x$", feedback: "Both coordinates change together." },
            { text: "$y=4x$", feedback: "This line has a slope of 4." },
          ],
        },
      ],
      takeaways: [
        "An ordered pair solves an equation if substitution makes both sides equal.",
        "At the horizontal intercept set $y=0$. At the vertical intercept set $x=0$.",
        "In $y=mx+b$, the slope is $m$ and the vertical intercept is $(0,b)$.",
      ],
    },
    check: {
      question: "Does $(2,5)$ lie on $4x-y=3$?",
      solution: "Yes. Substitution gives $4(2)-5=3$.",
    },
  },
  {
    slug: "parallel-and-perpendicular-lines",
    title: "Parallel and perpendicular lines",
    skill: "Parallel and perpendicular lines",
    skillCode: null,
    leadVideo: {
      title: "Equations of parallel and perpendicular lines | Khan Academy",
      url: "https://www.youtube.com/watch?v=9hryH94KFJA",
    },
    relatedVideoSkills: ["ALG.LINEAR_EQ_2VAR"],
    related: ["linear-functions", "linear-systems", "circles"],
    intro: "Draw a new path through a gate. Should it run beside an existing path or cross it at a right angle? Use slope to choose the direction, then use the gate’s coordinates to place the line.",
    sections: [
      {
        title: "What changes when you turn the path?",
        text: "The dashed line rises 1 square for every 2 squares to the right. Its slope is rise divided by run, $1/2$. The green line passes through $(1,2)$. In the parallel view, it takes the same steps as the dashed line. Switch to perpendicular. A quarter-turn clockwise changes the step to 1 right and 2 down, so the new slope is $-2$.",
        diagram: "lineDirections",
      },
      {
        title: "Compare the slopes",
        text: "In $y=mx+b$, the slope $m$ fixes the direction and $b$ gives the height where the line crosses the vertical axis. Equal slopes and different intercepts give parallel lines. Matching both gives the very same line. If the equation is written as $Ax+By=C$ with $B\\ne0$, solve for $y$ to read the slope $-A/B$.",
      },
      {
        title: "Turn through a right angle",
        text: "For a nonzero slope, flip the fraction and change its sign. The result is the negative reciprocal. For example, $-3/4$ becomes $4/3$. Check by multiplying the two slopes. The product must be $-1$.",
      },
      {
        title: "Handle a vertical line",
        text: "The horizontal line $y=-1$ has slope zero. Its perpendicular through $(1,2)$ must run straight up and down. Every point on that line has $x=1$, so its equation is $x=1$. Vertical lines have undefined slope because the horizontal change is zero.",
      },
    ],
    example: {
      title: "Keep the direction",
      question: "Find the line through $(1,2)$ parallel to $y=\\tfrac12 x-1$.",
      steps: [
        "Keep the slope $1/2$. Write the new equation as $y=\\tfrac12 x+b$.",
        "Use the point to get $2=\\tfrac12(1)+b$, so $b=3/2$.",
        "The new line is $y=\\tfrac12 x+\\tfrac32$. Both lines rise at the same rate and cross the vertical axis at different heights.",
      ],
    },
    moreExamples: [{
      title: "Build a perpendicular from standard form",
      question: "Find the line through $(1,2)$ perpendicular to $x-2y=2$.",
      steps: [
        "Solve for $y$ to get $y=\\tfrac12 x-1$. The slope is $1/2$.",
        "Its negative reciprocal is $-2$. Write $y=-2x+b$ and substitute $(1,2)$ to get $2=-2+b$.",
        "The answer is $y=-2x+4$. Check that the line gives $y=2$ when $x=1$ and that $(1/2)(-2)=-1$.",
      ],
    }],
    pitfall: "Changing the sign alone turns $1/2$ into $-1/2$. Their product is $-1/4$, so the lines would not meet at a right angle. Flip the fraction too.",
    lesson: {
      quick: {
        question: "Which slope makes a second line parallel to $y=3x+5$?",
        choices: [
          { text: "$5$", feedback: "Five is the y-intercept. Look at the coefficient of x." },
          { text: "$3$", correct: true, feedback: "The slope stays 3, and a different intercept gives a distinct parallel line." },
          { text: "$-3$", feedback: "The sign must stay the same for parallel lines." },
          { text: "$-1/3$", feedback: "That would form a right angle." },
        ],
      },
      review: [
        {
          question: "A line has slope $1/2$. What slope would make a right angle with it?",
          choices: [
            { text: "$2$", feedback: "The reciprocal needs the opposite sign." },
            { text: "$-1/2$", feedback: "Flip the fraction as well as changing its sign." },
            { text: "$1/2$", feedback: "This keeps the original direction." },
            { text: "$-2$", correct: true, feedback: "The product ½ × (−2) is −1." },
          ],
        },
        {
          question: "Which line passes through $(3,4)$ and is perpendicular to $y=7$?",
          choices: [
            { text: "$x = 3$", correct: true, feedback: "The line must be vertical, with x fixed at 3." },
            { text: "$y = 4$", feedback: "This is a parallel horizontal line." },
            { text: "$x = 4$", feedback: "A vertical line fixes the first coordinate of the point." },
            { text: "$y = 3$", feedback: "This is horizontal and misses the point." },
          ],
        },
        {
          question: "The line $y=2x+b$ passes through $(1,5)$. What is $b$?",
          choices: [
            { text: "$2$", feedback: "Two is the slope." },
            { text: "$5$", feedback: "The point has x = 1, so its height is not the intercept." },
            { text: "$3$", correct: true, feedback: "Substituting gives 5 = 2 + b, so b = 3." },
            { text: "$7$", feedback: "Subtract 2 from the height to isolate b." },
          ],
        },
      ],
      takeaways: [
        "Parallel lines share a slope or are both vertical.",
        "For perpendicular lines with finite slopes, the product of the slopes is $-1$. A horizontal line and a vertical line are also perpendicular.",
        "After choosing the slope, use the given point to find the intercept.",
      ],
    },
    check: {
      question: "A line through $(-1,2)$ is perpendicular to $2x-3y=6$. Find its $y$-intercept.",
      solution: "The given slope is $2/3$, so the new slope is $-3/2$. Substitution gives $2=(-3/2)(-1)+b$, hence $b=1/2$.",
    },
  },
  {
    slug: "linear-functions",
    title: "Linear functions",
    skill: "Linear functions",
    skillCode: "FUNC.LINEAR",
    relatedVideoSkills: ["FUNC.RATE_CHANGE", "FUNC.LINEAR_MODELING"],
    related: ["linear-equations-two-variables", "matching-tables-and-graphs", "linear-word-problems"],
    intro: "Recognize a constant rate, find the starting value and use a linear rule to predict when a quantity reaches a target.",
    sections: [
      {
        title: "What stays constant as you move?",
        text: "For $f(x)=x+2$, the output starts at 2 and rises by 1 every time the input increases by 1. Take a longer step along the same line. Both the rise and the horizontal run grow, but their ratio stays the same. That constant ratio is the slope.",
        diagram: "slopeSteps",
      },
      {
        title: "Read the rate and starting value",
        text: "Given any two distinct inputs, find the rate of change by dividing the change in output by the change in input. Then write $f(x)=mx+b$ and substitute a known pair to find $b$. The value $b=f(0)$ may be outside the range where a real-world model makes sense.",
      },
      {
        title: "Keep track of units",
        text: "If $x$ is hours and $f(x)$ is liters, the slope is in liters per hour. A negative slope describes a decrease. The sign is part of the rate, even when a question asks separately how fast something is decreasing.",
      },
    ],
    example: {
      title: "Build a rule from a starting value",
      question: "You start with 2 points and earn 3 more each round. How many points do you have after four rounds?",
      steps: [
        "Let $r$ count completed rounds. Before playing, $r=0$ and you have 2 points.",
        "Each round adds 3. The rule is $P(r)=2+3r$.",
        "After four rounds, $P(4)=2+12=14$. The units of the slope are points per round.",
      ],
    },
    moreExamples: [{
      title: "Find when a tank runs dry",
      question: "A tank has $42$ liters after $2$ minutes and $24$ liters after $8$ minutes. Its volume decreases at a constant rate. When is it empty?",
      steps: [
        "The rate is $(24-42)/(8-2)=-3$ liters per minute.",
        "Use $42=-3(2)+b$ to find $b=48$, so $V(t)=48-3t$.",
        "Set $V(t)=0$ to get $t=16$ minutes.",
      ],
    }],
    pitfall: "Divide by the actual change in input. Two neighboring rows in a table may be several units apart.",
    lesson: {
      quick: {
        question: "For $f(x)=x+2$, what is $f(0)$?",
        choices: [
          { text: "$0$", feedback: "Zero is the input. Add the starting amount." },
          { text: "$1$", feedback: "One is the rate of change." },
          { text: "$-2$", feedback: "That is the input that would give output zero." },
          { text: "$2$", correct: true, feedback: "Replacing $x$ with zero leaves $0+2=2$." },
        ],
      },
      review: [
        {
          question: "The output rises by 6 when the input rises by 2. What is the slope?",
          choices: [
            { text: "$6$", feedback: "Six is the total rise over two units." },
            { text: "$3$", correct: true, feedback: "Each input unit accounts for $6/2=3$ of the rise." },
            { text: "$12$", feedback: "Divide the rise by the run." },
            { text: "$1/3$", feedback: "The output change belongs on top." },
          ],
        },
        {
          question: "Which rule decreases as $x$ increases?",
          choices: [
            { text: "$8-2x$", correct: true, feedback: "The coefficient of $x$ is $-2$. Each step right lowers the output by 2." },
            { text: "$8+2x$", feedback: "A positive rate makes this rule increase." },
            { text: "$2x-8$", feedback: "The starting value is negative but the rate is positive." },
            { text: "$8$", feedback: "This output stays constant." },
          ],
        },
        {
          question: "Distance is in meters and time is in seconds. What units describe change in distance per unit of time?",
          choices: [
            { text: "Seconds", feedback: "That measures time alone." },
            { text: "Meters", feedback: "That measures distance alone." },
            { text: "Meters per second", correct: true, feedback: "Divide the distance change in meters by the elapsed seconds." },
            { text: "Seconds per meter", feedback: "Put distance in the numerator and time in the denominator." },
          ],
        },
      ],
      takeaways: [
        "Slope is change in output divided by change in input.",
        "Use $f(0)$ for the starting value when zero makes sense in the situation.",
        "A negative slope represents a decrease. Keep the units with the rate.",
      ],
    },
    check: {
      question: "A linear function satisfies $f(3)=11$ and $f(7)=19$. Find $f(0)$.",
      solution: "The rate is $8/4=2$. Substituting into $f(x)=2x+b$ gives $11=6+b$, so $f(0)=5$.",
    },
  },
  {
    slug: "linear-systems",
    title: "Systems of linear equations",
    skill: "Systems of two linear equations in two variables",
    skillCode: "ALG.SYSTEMS_LINEAR",
    related: ["unknown-coefficients-and-solution-counts", "solving-for-a-whole-expression", "linear-equations-two-variables", "comparing-linear-models"],
    intro: "Find a pair that satisfies two equations at once and recognize when two lines have one, no or infinitely many points in common.",
    sections: [
      {
        title: "Where do both rules agree?",
        text: "Imagine two rules for the height of a point. One says $y=x+1$ and the other says $y=5-x$. At $x=1$ the heights disagree. Try $x=2$. The two heights become equal, so a single point satisfies both equations.",
        diagram: "lineIntersection",
      },
      {
        title: "Choose an efficient method",
        text: "Use substitution if one variable is already isolated or has a coefficient of 1. Use elimination if multiplying one or both equations makes a variable cancel. To check a proposed solution, substitute it into both original equations.",
      },
      {
        title: "Recognize special cases",
        text: "Lines with different slopes meet once. Parallel distinct lines have no common solution. Equations that describe the same line have infinitely many. Compare the constants as well as the variable coefficients when deciding whether one equation is a multiple of the other.",
      },
    ],
    example: {
      title: "Use substitution at the crossing",
      question: "Solve $y=x+1$ and $y=5-x$ together.",
      steps: [
        "Since both expressions equal the same $y$, set $x+1=5-x$.",
        "Add $x$ and subtract 1 on both sides. That gives $2x=4$, so $x=2$.",
        "Both rules now give $y=3$. The solution is the point $(2,3)$.",
      ],
    },
    moreExamples: [{
      title: "Eliminate a variable by addition",
      question: "Solve $2x+y=11$ and $3x-y=4$.",
      steps: [
        "Add the equations to eliminate $y$. This gives $5x=15$, so $x=3$.",
        "Substitute into the first equation. Then $y=11-2(3)=5$.",
        "Check the second equation. $3(3)-5=4$, so $(3,5)$ works.",
      ],
    }],
    pitfall: "Multiply the entire equation when preparing to eliminate a variable. That includes the constant on the right.",
    lesson: {
      quick: {
        question: "At $x=2$, both lines give $y=3$. What is their intersection?",
        choices: [
          { text: "$(2,3)$", correct: true, feedback: "Write the shared input first and the shared height second." },
          { text: "$(3,2)$", feedback: "The first coordinate is the input." },
          { text: "$(2,2)$", feedback: "Both heights are 3, so the second coordinate must be 3." },
          { text: "$(3,3)$", feedback: "The common input was 2." },
        ],
      },
      review: [
        {
          question: "Which pair of terms cancels when added?",
          choices: [
            { text: "$x$ and $x$", feedback: "This sum is $2x$." },
            { text: "$x$ and $y$", feedback: "These variables need not have opposite values." },
            { text: "$y$ and $-y$", correct: true, feedback: "Adding a quantity to its opposite gives zero." },
            { text: "$2x$ and $-x$", feedback: "One copy of $x$ remains." },
          ],
        },
        {
          question: "How many solutions do $y=x+1$ and $y=x+4$ share?",
          choices: [
            { text: "One", feedback: "Their heights are always 3 apart." },
            { text: "None", correct: true, feedback: "The slopes match and the intercepts differ, so the lines are parallel." },
            { text: "Two", feedback: "Two distinct lines cannot meet twice." },
            { text: "Infinitely many", feedback: "The intercepts would have to match as well." },
          ],
        },
        {
          question: "Which equation describes the same line as $x+y=4$?",
          choices: [
            { text: "$x+y=8$", feedback: "The sum has changed from 4 to 8." },
            { text: "$2x+y=4$", feedback: "Only one term was doubled." },
            { text: "$2x+2y=4$", feedback: "Both terms on the left doubled. The right side must double too." },
            { text: "$2x+2y=8$", correct: true, feedback: "Multiplying every term of the original equation by 2 preserves every solution." },
          ],
        },
      ],
      takeaways: [
        "A solution must work in both original equations.",
        "Substitute when a variable is isolated. Add or subtract equations to cancel matching terms.",
        "Distinct parallel lines never meet. Identical lines share every point.",
      ],
    },
    check: {
      question: "How many solutions do $x+3y=7$ and $2x+6y=16$ share?",
      solution: "None. Doubling the first equation gives a right side of $14$, so the lines are distinct and parallel.",
    },
  },
  solutionCounts,
  wholeExpression,
  {
    slug: "linear-inequalities",
    title: "Linear inequalities",
    skill: "Linear inequalities in one or two variables",
    skillCode: "ALG.LINEAR_INEQUALITIES",
    relatedVideoSkills: ["ALG.COMPOUND_INEQUALITIES"],
    related: ["systems-of-inequalities", "compound-inequalities", "absolute-value-distance"],
    intro: "Show a set of solutions on a number line, decide whether the endpoint counts and extend the same idea to a shaded region.",
    sections: [
      {
        title: "Does the limit itself count?",
        text: "A weight limit of at most 3 kilograms allows a bag weighing exactly 3 kilograms. A rule requiring less than 3 excludes it. On the number line, $x\\le3$ has a filled endpoint and $x<3$ has an open one. In both cases smaller numbers lie to the left.",
        diagram: "endpoint",
      },
      {
        title: "Why a negative reverses the sign",
        text: "Start with $2<5$. Multiply both numbers by $-1$ and their positions reflect across zero. Now $-2$ lies to the right of $-5$, so $-2>-5$. This reflection explains the reversal whenever you multiply or divide by a negative.",
      },
      {
        title: "Solve in one variable",
        text: "Use equation steps to isolate the variable. Multiplying or dividing both sides by a negative number reverses the inequality. Strict inequalities $<$ and $>$ exclude the endpoint. If the context counts whole items, check the largest or smallest allowed integer against the original condition.",
      },
      {
        title: "Find the region in two variables",
        text: "Replace the inequality symbol with equality to draw the boundary. Use a solid boundary when equality is allowed and a dashed boundary for a strict inequality. Test a point away from the line to decide which side to shade. In a system, keep only the overlap.",
      },
    ],
    example: {
      title: "Find the largest whole number allowed",
      question: "You have 11 dollars. A bag costs 2 dollars and each apple costs 3 dollars. How many apples can you buy with the bag?",
      steps: [
        "Let $a$ be the number of apples. The total must fit the budget, so $2+3a\\le11$.",
        "Subtract 2 and divide by 3 to get $a\\le3$. The possible counts are 0, 1, 2 and 3.",
        "Three apples and the bag cost exactly 11 dollars, so the endpoint counts.",
      ],
    },
    moreExamples: [{
      title: "Divide by a negative coefficient",
      question: "Solve $-4x+7\\ge19$.",
      steps: [
        "Subtract $7$ to get $-4x\\ge12$.",
        "Divide by $-4$ and reverse the comparison. The solution is $x\\le-3$.",
        "The boundary $-3$ works, and $-4$ gives $23\\ge19$.",
      ],
    }],
    pitfall: "Subtracting a number does not reverse the sign. Dividing by a negative number does.",
    lesson: {
      quick: {
        question: "Which value satisfies $x\\le3$?",
        choices: [
          { text: "$4$", feedback: "Four lies to the right of 3." },
          { text: "$3.1$", feedback: "Even a tenth above the limit is too large." },
          { text: "$3$", correct: true, feedback: "The equality bar includes the endpoint 3." },
          { text: "$5$", feedback: "Five exceeds the upper limit." },
        ],
      },
      review: [
        {
          question: "Which operation reverses an inequality?",
          choices: [
            { text: "Subtract 2", feedback: "Both sides shift equally to the left." },
            { text: "Add 2", feedback: "Both sides shift equally to the right." },
            { text: "Divide by 2", feedback: "Dividing by a positive number preserves order." },
            { text: "Divide by $-2$", correct: true, feedback: "A negative divisor reverses the order. For example, $2<4$ becomes $-1>-2$." },
          ],
        },
        {
          question: "What does $x+2<7$ simplify to?",
          choices: [
            { text: "$x<5$", correct: true, feedback: "Subtract 2 from both sides. The strict comparison stays the same." },
            { text: "$x>5$", feedback: "Subtraction keeps the comparison direction." },
            { text: "$x<9$", feedback: "Undo the addition by subtracting 2." },
            { text: "$x\\le5$", feedback: "The original comparison excludes equality." },
          ],
        },
        {
          question: "How should you draw the boundary of $y>x$?",
          choices: [
            { text: "Solid line", feedback: "A solid line would allow equality." },
            { text: "Dashed line", correct: true, feedback: "The points on $y=x$ are excluded, so use a dashed line." },
            { text: "Single point", feedback: "Every point with equal coordinates is on the boundary." },
            { text: "Two parallel lines", feedback: "There is a single equality defining the boundary." },
          ],
        },
      ],
      takeaways: [
        "An open endpoint excludes equality. A filled endpoint includes it.",
        "Multiplying or dividing both sides by a negative reverses the comparison.",
        "In two variables, draw the boundary and use a test point to choose the shaded side.",
      ],
    },
    check: {
      question: "Is $(2,3)$ on the solution side of $y>2x-1$?",
      solution: "No. It gives $3>3$, which is false. The strict inequality excludes the boundary.",
    },
  },
  inequalitySystems,
  {
    slug: "comparing-linear-models",
    title: "Comparing rates and break-even points",
    skill: "Systems of two linear equations in two variables",
    skillCode: "ALG.SYSTEMS_CONTEXT",
    relatedVideoSkills: ["FUNC.COMPARE"],
    related: ["linear-systems", "linear-word-problems", "linear-functions"],
    intro: "Compare a fixed fee with a per-use fee, find the point where two plans tie and decide which plan costs less after that.",
    sections: [
      {
        title: "When does the lower rate win?",
        text: "Bike rental A costs 2 dollars to start plus 3 dollars per hour. Rental B costs 6 dollars to start plus 1 dollar per hour. B starts 4 dollars behind but saves 2 dollars each hour. Compare the totals after one and three hours. Which part of each bar stays fixed?",
        diagram: "planCosts",
      },
      {
        title: "Write both totals in the same units",
        text: "Let the same variable count the same thing for both plans. A fixed sign-up fee is the constant term, and a charge per visit is the coefficient of the visit count. Convert weekly and monthly amounts to a common time interval before comparing.",
      },
      {
        title: "Interpret the crossing",
        text: "Set the models equal and solve for the input. The output at that input is the shared total cost. On either side of the crossing, subtracting one model from the other tells you which plan costs less.",
      },
      {
        title: "Handle whole visits",
        text: "A break-even input between two integers can still guide a decision. Test the adjacent whole numbers. If a plan must be strictly cheaper, an exact tie does not satisfy the condition.",
      },
    ],
    example: {
      title: "Find the hour when prices match",
      question: "When do the bike rentals cost the same, and how much do they cost then?",
      steps: [
        "For $h$ hours, write $A=2+3h$ and $B=6+h$.",
        "At a tie, $2+3h=6+h$. Removing $h$ and then 2 from both sides gives $2h=4$, so $h=2$.",
        "Substitute 2 into both rules. Each costs 8 dollars. The crossing is $(2,8)$, in hours and dollars.",
      ],
    },
    moreExamples: [{
      title: "Decide between whole numbers of visits",
      question: "Plan A costs 12 dollars plus 7 dollars per visit. Plan B costs 35 dollars plus 3 dollars per visit. Starting at how many whole visits is B cheaper?",
      steps: [
        "Set $12+7v=35+3v$. Solving $4v=23$ gives a crossing at $v=5.75$.",
        "At 5 visits the plans cost 47 and 50 dollars. At 6 visits they cost 54 and 53 dollars.",
        "B grows by 4 fewer dollars per visit. It is cheaper from 6 visits onward.",
      ],
    }],
    pitfall: "Distinguish the input at break-even from the shared dollar amount. Substitute back when the question asks for the total.",
    lesson: {
      quick: {
        question: "Plan A costs $2+3h$ dollars. What is the one-time fee?",
        choices: [
          { text: "$3$", feedback: "Three is the cost for each hour." },
          { text: "$2$", correct: true, feedback: "At zero hours the hourly term disappears, leaving the 2-dollar fee." },
          { text: "$5$", feedback: "Five includes the first hour." },
          { text: "$0$", feedback: "The fixed charge applies even before hourly costs are added." },
        ],
      },
      review: [
        {
          question: "Two rentals cost the same at $(2,8)$, with hours first and dollars second. What is the shared cost?",
          choices: [
            { text: "2 dollars", feedback: "Two measures the hours." },
            { text: "6 dollars", feedback: "The coordinates have different units. There is no need to subtract them." },
            { text: "10 dollars", feedback: "Adding hours to dollars does not give a price." },
            { text: "8 dollars", correct: true, feedback: "The second coordinate gives the total in dollars." },
          ],
        },
        {
          question: "Which equation finds the break-even time for $5+2t$ and $9+t$?",
          choices: [
            { text: "$5+2t=0$", feedback: "That asks when the first total is zero." },
            { text: "$9+t=0$", feedback: "That asks when the second total is zero." },
            { text: "$5+2t=9+t$", correct: true, feedback: "At break-even the two complete totals match." },
            { text: "$2t=t$", feedback: "This leaves out both starting fees." },
          ],
        },
        {
          question: "Plan B ties A at 4 visits and is cheaper at every larger count. What is the first whole count where B costs less?",
          choices: [
            { text: "$5$", correct: true, feedback: "Five is the next whole number after the tie." },
            { text: "$4$", feedback: "A tie gives no saving." },
            { text: "$4.5$", feedback: "Visits have to be whole numbers." },
            { text: "$6$", feedback: "Six works, but an earlier whole count also works." },
          ],
        },
      ],
      takeaways: [
        "Compare plans over the same amount of use and in the same units.",
        "Set the totals equal to find the break-even input. Substitute to find the shared cost.",
        "When only whole visits count, check the neighboring counts and distinguish a tie from a saving.",
      ],
    },
    check: {
      question: "Two lines model costs $18+2h$ and $6+5h$ dollars. At how many hours are the costs equal, and what is that cost?",
      solution: "$12=3h$ gives $h=4$. Substitution gives 26 dollars.",
    },
  },
];

export const advancedLessons: Chapter[] = [
  {
    slug: "equivalent-expressions",
    title: "Equivalent expressions",
    skill: "Equivalent expressions",
    skillCode: "ALG.EQUIVALENT_EXPRESSIONS",
    practiceTopic: "Rewrite expressions to reveal structure",
    leadVideo: { title: "Equivalent expressions on the SAT · Prepitus", url: "https://www.youtube.com/watch?v=TQHmhYSYors" },
    relatedVideoSkills: ["ALG.EXPRESSIONS", "ALG.POLYNOMIAL_OPS"],
    related: ["factoring-quadratics", "completing-the-square", "evaluating-expressions"],
    intro: "Rewrite an expression without changing its value and keep track of inputs that were excluded at the start.",
    sections: [
      {
        title: "Would cutting a rectangle change its area?",
        text: "A rectangle is 3 units tall and $x+2$ units wide. Measure it as a single piece or split it into widths $x$ and 2. You get $3(x+2)$ or $3x+6$. Both describe the same area. The distributive property makes the identity true for all real $x$, even when the lengths would not make sense.",
        diagram: "distributeArea",
      },
      {
        title: "Expand or factor with a purpose",
        text: "Expanding makes coefficients visible. Factoring highlights common factors and zeros. Useful patterns include $a^2-b^2=(a-b)(a+b)$ and $(a+b)^2=a^2+2ab+b^2$. For powers of the same base, $x^m x^n=x^{m+n}$ wherever both sides are defined.",
      },
      {
        title: "Respect domain restrictions",
        text: "Cancel common factors, never terms separated by addition. If a factor you cancel was part of the original denominator, its zeros are still excluded. Also remember that $\\sqrt{x^2}=|x|$ for real $x$.",
      },
    ],
    example: {
      title: "Expand and check",
      question: "Which expression equals $4(x+3)$ for every input?",
      steps: [
        "Distribute the height 4 across both widths. The first area is $4x$ and the second is $4(3)=12$.",
        "Adding the parts gives $4x+12$. Distribution proves the expressions are equivalent.",
        "Check at $x=2$. The original gives $4(5)=20$ and the expanded expression gives $8+12=20$. One check can catch an error, though agreement at one input alone cannot prove an identity.",
      ],
    },
    moreExamples: [{
      title: "Keep the original exclusions",
      question: "Simplify $\\frac{x^2-9}{x^2+x-6}$ on its original domain.",
      steps: [
        "Factor the top as $(x-3)(x+3)$ and the bottom as $(x+3)(x-2)$.",
        "The denominator excludes $x=-3$ and $x=2$.",
        "Cancel $x+3$ to get $\\frac{x-3}{x-2}$, with both exclusions still in place.",
      ],
    }],
    pitfall: "Even though the simplified form is defined at $x=-3$, the original is not. Keep the original restrictions.",
    lesson: {
      quick: {
        question: "Expand $3(x+2)$.",
        choices: [
          { text: "$3x+2$", feedback: "The 2 is also multiplied by 3." },
          { text: "$5x$", feedback: "The constant term represents a separate area." },
          { text: "$3x+5$", feedback: "Multiply 3 by 2 to find the second part." },
          { text: "$3x+6$", correct: true, feedback: "Both widths have height 3, so the areas add to $3x+6$." },
        ],
      },
      review: [
        {
          question: "Which expression factors $6x+9$ correctly?",
          choices: [
            { text: "$3(2x+3)$", correct: true, feedback: "Multiplying back gives $6x+9$." },
            { text: "$3(2x+9)$", feedback: "The constant would become 27." },
            { text: "$6(x+3)$", feedback: "The constant would become 18." },
            { text: "$3(x+3)$", feedback: "The coefficient of $x$ would be 3." },
          ],
        },
        {
          question: "Which input must stay excluded when simplifying $(x+2)/(x+2)$?",
          choices: [
            { text: "$2$", feedback: "The original denominator would be 4." },
            { text: "$-2$", correct: true, feedback: "The original denominator is zero at $-2$, even after the factors cancel." },
            { text: "$0$", feedback: "Zero gives a denominator of 2." },
            { text: "$1$", feedback: "One gives a denominator of 3." },
          ],
        },
        {
          question: "Two expressions agree at $x=1$. What can you conclude from that check alone?",
          choices: [
            { text: "They agree for every input", feedback: "For instance, $x$ and $x^2$ agree at 1 but differ at 2." },
            { text: "They disagree at zero", feedback: "You have not checked zero yet." },
            { text: "They agree at that input", correct: true, feedback: "One matching value verifies that case. Other inputs still need justification." },
            { text: "They have the same domain", feedback: "A single input cannot reveal all restrictions." },
          ],
        },
      ],
      takeaways: [
        "Distribute a factor to every term in the group. Factoring reverses that step.",
        "A single counterexample disproves equivalence. Use algebra to show agreement for all allowed inputs.",
        "Record excluded inputs before canceling common factors in a fraction.",
      ],
    },
    check: {
      question: "What is the coefficient of $x$ in $(2x-5)^2$?",
      solution: "The middle term is $2(2x)(-5)=-20x$, so the coefficient is $-20$.",
    },
  },
  {
    slug: "nonlinear-equations-and-systems",
    title: "Nonlinear equations and systems",
    skill: "Nonlinear equations in one variable and systems of equations in two variables",
    practiceTopic: "Systems beyond lines and parabolas",
    leadVideo: {
      title: "Solving systems of nonlinear equations | The Organic Chemistry Tutor",
      url: "https://www.youtube.com/watch?v=JPdLEaxlnZQ",
    },
    skillCode: null,
    relatedVideoSkills: ["ALG.NONLINEAR_SYSTEMS", "ALG.RADICAL_EQUATIONS"],
    related: ["circles", "absolute-value-distance", "finding-inputs-from-outputs", "exponential-equations-common-base", "quadratic-formula", "lines-and-parabolas", "rational-and-radical-equations"],
    intro: "How many places can a line meet a circle or a V-shaped graph? Use the picture to predict a count, solve for the coordinates and test each point in both original equations.",
    sections: [
      {
        title: "Why can squaring create an extra answer?",
        text: "The numbers 2 and $-2$ have the same square. That means squaring two expressions can hide a difference in sign. In $\\sqrt{x+6}=x$, the square root on the left can never be negative. Compare two candidates that survive the squared equation. Only one survives the original.",
        diagram: "rootCheck",
      },
      {
        title: "Start with form and domain",
        text: "Factor a quadratic when the factors are clear. Completing the square reveals the vertex or the number of real roots. For $ax^2+bx+c=0$, $b^2-4ac$ is positive, zero, or negative for two, one, or no real roots, respectively. Check original restrictions after clearing denominators or squaring.",
      },
      {
        title: "Move the line across two different shapes",
        text: "A solution to a system is a point shared by both graphs. Try the horizontal line $y=2$ on the circle $x^2+y^2=4$. It touches the top at one point. Switch to $y=|x|$ at the same height. The line now meets two arms of the V. Move the line down and compare what happens at height zero.",
        diagram: "systemIntersections",
      },
      {
        title: "Know when a line is tangent",
        text: "On a circle of radius $r$ centered at the origin, a horizontal line $y=k$ gives $x^2=r^2-k^2$. If $|k|<r$, there are two intersections. If $|k|=r$, the line just touches the circle. This is tangency. If $|k|>r$, no real square can equal the negative result.",
      },
      {
        title: "Look at both arms of an absolute value",
        text: "For $y=|x-h|$, use $y=x-h$ when $x\\ge h$ and $y=h-x$ when $x<h$. A solution obtained on one arm must have its input on that arm. A horizontal line below zero misses this V, while one at height zero meets only the vertex.",
      },
      {
        title: "Reduce a system to one variable",
        text: "If both equations are solved for $y$, set their right sides equal. Solve for $x$, then find the corresponding $y$ with either original equation. A repeated root may describe a tangent point. When squaring a radical equation, substitute candidate roots back because squaring can introduce extraneous answers.",
      },
    ],
    example: {
      title: "Test the candidates",
      question: "Solve $\\sqrt{x+6}=x$ over the real numbers.",
      steps: [
        "Square both sides to get $x+6=x^2$. Rearranging gives $x^2-x-6=0$.",
        "Factor as $(x-3)(x+2)=0$. The candidates are 3 and $-2$.",
        "At 3 the original reads $\\sqrt9=3$, which is true. At $-2$ it reads $\\sqrt4=-2$, which is false. Keep only 3.",
      ],
    },
    moreExamples: [{
      title: "Find a shared point",
      question: "Where do $y=x^2-2x+3$ and $y=2x-1$ meet?",
      steps: [
        "Equate the right sides to obtain $x^2-4x+4=0$.",
        "Factor to get $(x-2)^2=0$. The only $x$ is $2$.",
        "Substitute into $y=2x-1$ to get the single intersection $(2,3)$.",
      ],
    }, {
      title: "Find both points on a circle",
      question: "Where does $y=3$ meet $x^2+y^2=25$?",
      steps: [
        "Substitute 3 for $y$. The circle equation becomes $x^2+9=25$.",
        "Both $4$ and $-4$ square to 16. The intersections are $(-4,3)$ and $(4,3)$.",
        "Each point has height 3 and gives $16+9=25$. Both pass both tests.",
      ],
    }, {
      title: "Compare two parabolas",
      question: "Where do $y=x^2$ and $y=8-x^2$ intersect?",
      steps: [
        "At a shared point the two outputs agree. Set $x^2=8-x^2$, so $2x^2=8$.",
        "The inputs are $-2$ and 2. Both give 4 in either rule.",
        "Report the two points $(-2,4)$ and $(2,4)$. One shared height can belong to two different points.",
      ],
    }, {
      title: "Reject the wrong arm",
      question: "Solve the system $y=|x-1|$ and $y=2x-5$.",
      steps: [
        "For $x\\ge1$, set $x-1=2x-5$. This gives $x=4$ and $y=3$. The point $(4,3)$ works.",
        "For $x<1$, set $1-x=2x-5$. This gives $x=2$, outside that arm.",
        "At 2 the V gives 1 and the line gives $-1$. Reject this candidate. The only meeting point is $(4,3)$.",
      ],
    }],
    pitfall: "If the question asks for an intersection point, give both coordinates and verify them in both equations.",
    lesson: {
      quick: {
        question: "Why does $(-2,-2)$ fail the system $y=\\sqrt{x+6}$ and $y=x$?",
        choices: [
          { text: "It misses the line", feedback: "The coordinates are equal, so the line is satisfied." },
          { text: "The root gives positive 2", correct: true, feedback: "At negative 2 the radicand is 4. Its principal square root is 2, so the height fails." },
          { text: "The radicand is negative", feedback: "Adding 6 to negative 2 gives positive 4." },
          { text: "It passes both rules", feedback: "It passes the squared equation. Check the sign in the original radical." },
        ],
      },
      review: [
        {
          question: "How many points are shared by $y=2$ and $x^2+y^2=4$?",
          choices: [
            { text: "Zero", feedback: "The line reaches the very top of the circle." },
            { text: "Two", feedback: "The positive and negative square roots of zero are the same value." },
            { text: "Four", feedback: "Substitution leaves just one squared variable." },
            { text: "One", correct: true, feedback: "Substitution gives x squared equal to zero. Only the point (0, 2) works." },
          ],
        },
        {
          question: "Which inputs give intersections of $y=|x|$ and $y=3$?",
          choices: [
            { text: "$-3$ and $3$", correct: true, feedback: "Both numbers are three units from zero." },
            { text: "Only 3", feedback: "The left arm also reaches height 3." },
            { text: "Only 0", feedback: "The vertex has height zero." },
            { text: "No inputs", feedback: "Both arms reach every positive height." },
          ],
        },
        {
          question: "Which equation finds the shared inputs of $y=x^2$ and $y=2-x^2$?",
          choices: [
            { text: "$x^2=2$", feedback: "The second rule also subtracts x squared." },
            { text: "$x^2=0$", feedback: "This finds a zero of the first curve." },
            { text: "$x^2=2-x^2$", correct: true, feedback: "At an intersection the same input gives equal heights in both rules." },
            { text: "$x=2-x^2$", feedback: "The first curve gives x squared as its height." },
          ],
        },
      ],
      takeaways: [
        "A tangent line touches a circle once. A line through its interior cuts it twice.",
        "Test each absolute-value candidate against the input range of its arm.",
        "Check restrictions before you square an equation or clear denominators.",
        "Treat solutions of a transformed equation as candidates until they pass the original.",
        "A point solves a system when both equations are true at its coordinates.",
      ],
    },
    moreChecks: [
      { question: "Which input cannot satisfy $\\sqrt{x+6}=x$ because the right side is negative?", solution: "$-2$. At $-2$ the left side is positive 2, so the two sides disagree." },
      { question: "Which real numbers solve $x^2=9$?", solution: "Both $-3$ and 3. The two opposite numbers give the same square." },
      { question: "Which point satisfies both $y=x^2$ and $y=x$?", solution: "$(1,1)$. At input 1, both rules return 1." },
      { question: "After squaring an equation, where should you check a possible solution?", solution: "In the original equation. The original retains every sign and restriction." },
    ],
    check: {
      question: "Which real values solve $\\sqrt{x+2}=x$?",
      solution: "Squaring gives $(x-2)(x+1)=0$. The candidate $-1$ fails in the original equation, and $2$ works.",
    },
  },
  commonBase,
  {
    slug: "nonlinear-functions",
    title: "Nonlinear functions",
    skill: "Nonlinear functions",
    skillCode: null,
    relatedVideoSkills: ["FUNC.QUADRATIC", "FUNC.EXPONENTIAL"],
    related: ["finding-inputs-from-outputs", "matching-nonlinear-graphs", "quadratics", "quadratic-forms", "exponential-growth-and-decay"],
    intro: "Recognize nonlinear patterns in a table and choose a rule that makes the feature you need easy to see.",
    sections: [
      {
        title: "Do equal steps produce equal changes?",
        text: "A linear rule adds the same amount at each equal step. Compare the outputs of $x^2$ and $2^x$ at inputs 0 through 4. For the squares, the jumps grow by 2 each time. For the powers of 2, each new output is twice the previous one. Two matching points can hide a difference in the pattern.",
        diagram: "growthPatterns",
      },
      {
        title: "Read quadratic forms",
        text: "In $a(x-h)^2+k$, the vertex is $(h,k)$ and the axis of symmetry is $x=h$. A positive $a$ opens upward. Factored form $a(x-r)(x-s)$ gives zeros $r$ and $s$. Standard form $ax^2+bx+c$ makes the vertical intercept $c$ visible.",
      },
      {
        title: "Recognize exponential change",
        text: "For $f(t)=ab^t$, $a$ is the starting value and $b$ is the factor for each unit of $t$. With $a>0$, a factor above $1$ gives growth and a positive factor below $1$ gives decay. Constant differences suggest linear change, while a constant ratio between nonzero outputs at equally spaced inputs suggests exponential change.",
      },
    ],
    example: {
      title: "Look beyond the first match",
      question: "Both $x^2$ and $2^x$ give 4 when $x=2$. Do they give the same value at 3?",
      steps: [
        "The square rule gives $3^2=3\\times3=9$.",
        "The exponential rule gives $2^3=2\\times2\\times2=8$.",
        "The outputs differ by 1. A shared point at input 2 does not make the rules identical.",
      ],
    },
    moreExamples: [{
      title: "Read a minimum and find zeros",
      question: "Find the minimum and the zeros of $f(x)=2(x+1)^2-8$.",
      steps: [
        "The square is smallest when $x=-1$, so the minimum output is $-8$.",
        "For zeros, set $2(x+1)^2-8=0$ to get $(x+1)^2=4$.",
        "Use both square roots. $x+1=2$ or $x+1=-2$, giving $1$ and $-3$.",
      ],
    }],
    pitfall: "A factor of $0.92$ leaves $92\\%$ of the previous amount. The decrease is $8\\%$ per step.",
    lesson: {
      quick: {
        question: "Which sequence doubles at each step?",
        choices: [
          { text: "1, 2, 3, 4", feedback: "This adds 1 each time." },
          { text: "1, 4, 9, 16", feedback: "These are successive squares." },
          { text: "1, 2, 4, 8", correct: true, feedback: "Each output is twice the one before it." },
          { text: "2, 4, 6, 8", feedback: "This adds 2 each time." },
        ],
      },
      review: [
        {
          question: "What is $2^3$?",
          choices: [
            { text: "$6$", feedback: "This multiplies the base by the exponent." },
            { text: "$8$", correct: true, feedback: "Three factors of 2 give $2\\times2\\times2=8$." },
            { text: "$9$", feedback: "That value comes from $3^2$." },
            { text: "$5$", feedback: "The exponent counts factors, not an amount to add." },
          ],
        },
        {
          question: "For equally spaced inputs, outputs are 0, 1, 4, 9. What are the first differences?",
          choices: [
            { text: "1, 1, 1", feedback: "The jump from 1 to 4 is larger than 1." },
            { text: "2, 2, 2", feedback: "The second differences are 2. First subtract neighboring outputs." },
            { text: "0, 1, 4", feedback: "Those are the first three outputs themselves." },
            { text: "1, 3, 5", correct: true, feedback: "The jumps are $1-0=1$, $4-1=3$ and $9-4=5$." },
          ],
        },
        {
          question: "What is the minimum output of $f(x)=(x-2)^2+3$?",
          choices: [
            { text: "$3$", correct: true, feedback: "At input 2 the square vanishes. All other inputs add a positive amount to 3." },
            { text: "$2$", feedback: "Two is the input at the minimum." },
            { text: "$-2$", feedback: "The square is nonnegative and the rule adds 3." },
            { text: "$0$", feedback: "The square can reach zero, but the whole expression adds 3." },
          ],
        },
      ],
      takeaways: [
        "Check that the inputs are equally spaced before comparing differences or ratios.",
        "A quadratic has constant second differences. A positive exponential pattern has a constant ratio between consecutive outputs.",
        "Use vertex form to find a turning point and factored form to read zeros.",
      ],
    },
    check: {
      question: "In $g(t)=120(1.05)^t$, what are the initial amount and percent change per step?",
      solution: "The initial amount is $120$ at $t=0$. The factor $1.05$ represents $5\\%$ growth per step.",
    },
  },
  {
    slug: "exponential-growth-and-decay",
    title: "Exponential growth, decay, and time units",
    skill: "Growth rates across time intervals",
    leadVideo: {
      title: "Interpreting change in exponential models and changing units | Khan Academy",
      url: "https://www.youtube.com/watch?v=SM6XZj5dPQQ",
    },
    skillCode: "FUNC.EXPONENTIAL_MODELING",
    relatedVideoSkills: ["FUNC.EXPONENTIAL"],
    related: ["exponential-equations-common-base", "percentages", "nonlinear-functions", "scientific-notation"],
    intro: "If a balance grows by 10% a year, why does it grow by 21% over two years? Follow the same balance on two different clocks.",
    sections: [
      {
        title: "What changes after the first period?",
        text: "Start with 100 points. Every round, increase or decrease the current score by 20 percent. The first change is 20 points either way. For the next round you have a different starting amount. Compare the size of the second change in each direction.",
        diagram: "growthPeriods",
      },
      {
        title: "Turn a percent into a factor",
        text: "Growth by a rate $r$ per period uses factor $1+r$. Decay by $r$ uses $1-r$. For an initial 80 grams decreasing by 15% per day, the daily multiplier is $0.85$ and the mass after $t$ days is $80(0.85)^t$.",
      },
      {
        title: "Count the number of periods",
        text: "If a quantity doubles every 3 hours, then $t$ hours contain $t/3$ doubling periods. The model becomes $A(t)=A(0)2^{t/3}$. Check the exponent by substituting one entire period. At $t=3$ the exponent should be 1.",
      },
      {
        title: "Change the interval, keep the curve",
        text: "An account starts with 100 dollars and grows by 10% each year. One year multiplies the balance by 1.10. Two years multiply it by $1.10^2=1.21$. Switch to two-year steps. The same points lie on the same curve, but each step now covers two years.",
        diagram: "growthClock",
      },
      {
        title: "Convert factors before percentages",
        text: "If a positive factor $b$ applies every $p$ months, the factor for $q$ months is $b^{q/p}$. From monthly to yearly, raise the monthly factor to power 12. From yearly to monthly, take the positive twelfth root. For growth, subtract 1 from the new factor to get the rate. For decay, subtract the factor from 1.",
      },
      {
        title: "Work backward from a later value",
        text: "Divide by the growth factor once for each elapsed period to recover an earlier value. For decay, reversing time increases the amount. This is a useful sign check before rounding.",
      },
    ],
    example: {
      title: "Count the periods",
      question: "A score starts at 100 and grows by 20 percent every two days. What is it after four days?",
      steps: [
        "A gain of 20 percent leaves $100\\%+20\\%=120\\%$ of the previous score. The factor is $1.2$.",
        "Four days contain $4/2=2$ growth periods. The first takes the score to $100(1.2)=120$.",
        "The next increase is $0.2(120)=24$. The final score is $120+24=144$, or $100(1.2)^2$.",
      ],
    },
    moreExamples: [{
      title: "Work backward through half-lives",
      question: "A sample has 18 grams remaining after 12 hours. Its half-life is 4 hours. What was its original mass, and how much remains at 20 hours?",
      steps: [
        "Twelve hours is three half-lives. Work backward to obtain $18\\cdot2^3=144$ grams originally.",
        "From hour 12 to hour 20 there are two more half-lives. The sample falls to $18/2^2=4.5$ grams.",
        "The single model $M(t)=144(1/2)^{t/4}$ gives both values.",
      ],
    }, {
      title: "Recover the yearly loss",
      question: "A camera retains 64% of its value over two years. Assuming constant exponential decay, what percentage does it lose per year?",
      steps: [
        "Let $b$ be the fraction kept each year. Two annual steps give $b^2=0.64$.",
        "Use the positive root $b=0.8$. Keeping 80% means losing 20% each year.",
        "Check with 100 dollars. The values are 100, 80 and 64. The second loss is smaller in dollars.",
      ],
    }],
    pitfall: "A 20% decrease each year compounds on the remaining amount. Two years leave $0.8^2=0.64$ of the original.",
    lesson: {
      quick: {
        question: "A score grows by 20% each round. Which multiplier takes it forward two rounds?",
        choices: [
          { text: "$1.40$", feedback: "This adds two percentages of the original score and misses growth on the first gain." },
          { text: "$1.20$", feedback: "That covers one round." },
          { text: "$1.44$", correct: true, feedback: "Multiply 1.2 by 1.2 because each round uses the current score." },
          { text: "$0.04$", feedback: "This squares the rate. Square the full growth factor." },
        ],
      },
      review: [
        {
          question: "A monthly growth factor is 1.02. Which factor covers a year?",
          choices: [
            { text: "$1.02^{12}$", correct: true, feedback: "There are 12 monthly multiplications." },
            { text: "$12(1.02)$", feedback: "Successive factors multiply each other." },
            { text: "$1.02^{1/12}$", feedback: "A twelfth root splits one period into smaller steps." },
            { text: "$1.24$", feedback: "Simple addition misses growth on earlier gains." },
          ],
        },
        {
          question: "A quantity quadruples every two hours. What is its hourly exponential factor?",
          choices: [
            { text: "$4$", feedback: "That covers both hours together." },
            { text: "$8$", feedback: "A shorter interval needs a smaller growth factor." },
            { text: "$1/2$", feedback: "This would cause decay." },
            { text: "$2$", correct: true, feedback: "Two hourly factors of 2 multiply to 4." },
          ],
        },
        {
          question: "A value keeps 90% each year. What fraction of the original remains after two years?",
          choices: [
            { text: "$0.80$", feedback: "The second loss is 10% of the reduced value." },
            { text: "$0.81$", correct: true, feedback: "Multiplying 0.9 by 0.9 leaves 0.81 of the original." },
            { text: "$0.19$", feedback: "That is the fraction lost over both years." },
            { text: "$0.90$", feedback: "This stops after one year." },
          ],
        },
      ],
      takeaways: [
        "Raise a factor to a power for longer intervals and take a positive root for shorter intervals.",
        "Use $1+r$ for growth and $1-r$ for decay, with $r$ written as a decimal.",
        "Divide elapsed time by the length of one period to find the exponent.",
        "Multiply to move forward one period. Divide by the same nonzero factor to move back.",
      ],
    },
    moreChecks: [
      { question: "Which factor represents a 20 percent decrease?", solution: "$0.8$. Removing 20 percent leaves 80 percent, or 0.8 times the starting value." },
      { question: "A quantity doubles every 3 hours. How many doubling periods pass in 9 hours?", solution: "$3$. Divide the elapsed time by the period length. $9/3=3$." },
      { question: "A value of 80 halves once. What is left?", solution: "$40$. Multiplying 80 by one half gives 40." },
      { question: "After one doubling a score is 30. What was the earlier score?", solution: "$15$. Undo multiplication by 2 with division. $30/2=15$." },
    ],
    check: {
      question: "A population grows by a factor of 1.21 every two years. What positive annual growth factor produces the same change?",
      solution: "The annual factor $b$ must satisfy $b^2=1.21$. Thus $b=1.1$, corresponding to 10% per year.",
    },
  },
  nonlinearMatches,
  findingInputs,
  {
    slug: "rational-and-radical-equations",
    title: "Rational equations and extraneous roots",
    skill: "Nonlinear equations in one variable and systems of equations in two variables",
    skillCode: "ALG.RATIONAL_EQUATIONS",
    practiceTopic: "Rational equations and excluded values",
    relatedVideoSkills: ["ALG.RADICAL_EQUATIONS"],
    related: ["rational-functions", "solving-radical-equations", "rational-expression-operations"],
    intro: "Learn to tell which answers survive a check in the original equation.",
    sections: [
      {
        title: "What could make an answer impossible?",
        text: "Imagine trying $x=1$ in $6/(x-1)=3$. The fraction would ask you to divide by zero. Mark that input off limits before doing any algebra. Now try $x=3$. The denominator becomes 2, and the two sides agree. A solution has to pass both tests.",
        diagram: "allowedInputs",
      },
      {
        title: "List excluded inputs",
        text: "A denominator must be nonzero wherever it appears in the original equation. Factor denominators to locate exclusions before canceling any factors. These restrictions survive even when the simplified expression looks defined everywhere.",
      },
      {
        title: "Clear every denominator",
        text: "Multiply both sides, including every term, by a common denominator. Solve the resulting equation, then compare the candidates with your excluded list. An identity after simplifying means every input in the original domain works.",
      },
      {
        title: "Check the sign before squaring",
        text: "A principal square root is nonnegative. In $\\sqrt{g(x)}=h(x)$, any solution must satisfy both $g(x)\\ge0$ and $h(x)\\ge0$. Squaring can erase the second condition, so test each candidate in the original equation.",
      },
    ],
    example: {
      title: "Keep track of a missing input",
      question: "Solve $6/(x-1)=3$.",
      steps: [
        "The denominator is zero at $x=1$, so exclude 1.",
        "Multiply both sides by $x-1$ to get $6=3(x-1)$. Divide by 3 to get $2=x-1$, so $x=3$.",
        "Check the original fraction. It gives $6/(3-1)=3$, as required.",
      ],
    },
    moreExamples: [{
      title: "Check the sign after squaring",
      question: "Solve $\\sqrt{2x+3}=x$ over the real numbers.",
      steps: [
        "The right side must be nonnegative, giving $x\\ge0$.",
        "Square both sides and rearrange to get $x^2-2x-3=(x-3)(x+1)=0$. The candidates are $3$ and $-1$.",
        "The negative candidate fails the sign condition. At $3$ the original gives $\\sqrt{9}=3$, so 3 is the only solution.",
      ],
    }, {
      title: "Reject a forbidden denominator",
      question: "Solve $2/(x-1)=2x/(x-1)$.",
      steps: [
        "Exclude 1 before multiplying both sides by $x-1$. The new equation is $2=2x$.",
        "The only candidate is $x=1$. Both original denominators vanish there, so this equation has no solution.",
      ],
    }],
    pitfall: "Checking a candidate only in the squared or simplified equation repeats the step that introduced it. Substitute into the original.",
    lesson: {
      quick: {
        question: "Which input is excluded from $4/(x-5)$?",
        choices: [
          { text: "$0$", feedback: "At zero the denominator is $-5$." },
          { text: "$4$", feedback: "The numerator does not set the restriction." },
          { text: "$5$", correct: true, feedback: "At 5 the denominator is $5-5=0$." },
          { text: "$-5$", feedback: "At $-5$ the denominator is $-10$." },
        ],
      },
      review: [
        {
          question: "Which value solves $8/x=4$?",
          choices: [
            { text: "$0$", feedback: "Division by zero is undefined." },
            { text: "$2$", correct: true, feedback: "Substituting gives $8/2=4$." },
            { text: "$4$", feedback: "Dividing 8 by 4 gives 2." },
            { text: "$32$", feedback: "Multiply by $x$ to get $8=4x$, then divide by 4." },
          ],
        },
        {
          question: "Which real inputs satisfy $(x+2)/(x+2)=1$?",
          choices: [
            { text: "All real numbers", feedback: "At $-2$ the original denominator vanishes." },
            { text: "Only $-2$", feedback: "That input makes the fraction undefined." },
            { text: "All except $2$", feedback: "Solve $x+2=0$ to find the missing input." },
            { text: "All except $-2$", correct: true, feedback: "Any nonzero number divided by itself equals 1." },
          ],
        },
        {
          question: "After squaring $\\sqrt{x}= -3$, you get $x=9$. Does it work?",
          choices: [
            { text: "No, $\\sqrt9=3$", correct: true, feedback: "The original equation needs a negative square root output." },
            { text: "Yes, $9=9$", feedback: "This checks only the squared equation." },
            { text: "Yes, $\\sqrt9=-3$", feedback: "The principal square root of 9 is positive." },
            { text: "No, 9 is undefined", feedback: "The root is defined, but its value is positive." },
          ],
        },
      ],
      takeaways: [
        "Find excluded inputs in the original equation.",
        "Multiplying by a denominator is safe where it is nonzero.",
        "Check each candidate in the original equation, especially after squaring.",
      ],
    },
    check: {
      question: "Which real inputs satisfy $(x^2-4)/(x-2)=x+2$?",
      solution: "Factoring the numerator gives equality throughout the original domain. Every real input except $x=2$ works.",
    },
  },
];

export const dataLessons: Chapter[] = [
  {
    slug: "two-way-tables",
    title: "Conditional probability in two-way tables",
    skill: "Probability and conditional probability",
    skillCode: "STAT.TWO_WAY_TABLES",
    relatedVideoSkills: ["PROB.CONDITIONAL"],
    related: ["probability", "sets-and-venn-diagrams", "conditional-probability"],
    intro: "Use the row or column named by a condition to choose the right denominator.",
    sections: [
      {
        title: "Which students are eligible?",
        text: "Of 60 students, 18 both ride the bus and play a sport. If you pick from bus riders, those 18 are part of a group of 30. If you pick from athletes, the same 18 are part of a group of 24. Follow the highlighted row or column to its total before dividing.",
        diagram: "conditionTable",
      },
      {
        title: "Choose the group first",
        text: "Suppose a class records how students travel and whether they play a sport. For a randomly chosen student, the denominator is the whole class. For a randomly chosen bus rider, the denominator is the bus row total.",
        table: {
          caption: "Travel and sports participation for 60 students",
          headers: ["Travel", "Plays a sport", "No sport", "Total"],
          rows: [
            ["Bus", "18", "12", "30"],
            ["Walk", "6", "24", "30"],
            ["Total", "24", "36", "60"],
          ],
        },
      },
      {
        title: "Separate a joint event from a condition",
        text: "The probability of bus and sport is $18/60$. For sport given bus, use $18/30$. For bus given sport, use $18/24$. All three use the same numerator because they refer to the same intersection of the categories.",
      },
      {
        title: "Check independence",
        text: "Two events are independent if learning that one happened leaves the probability of the other unchanged. Compare the conditional probability to the overall probability. Here sport among bus riders is $18/30=0.60$, while sport overall is $24/60=0.40$, so the two events are associated in this table.",
      },
    ],
    example: {
      title: "Reverse the condition",
      question: "A student who plays a sport is chosen at random. What is the probability they ride the bus?",
      steps: [
        "Start in the sport column. It contains 18 bus riders and 6 walkers, for a total of 24.",
        "Among those 24 students, 18 ride the bus. The probability is $18/24=3/4$.",
        "Reversing the question would give $18/30=3/5$, because there are 30 bus riders.",
      ],
    },
    moreExamples: [{
      title: "Compare a subgroup with the full class",
      question: "Among students who do not play a sport, what fraction walk? How does this compare with the fraction of all students who walk?",
      steps: [
        "Restrict attention to the no-sport column. Of 36 students, 24 walk, giving $24/36=2/3$.",
        "In the full group, 30 of 60 walk, giving $1/2$.",
        "Walking is more common in the no-sport group. The table alone cannot tell us the cause.",
      ],
    }],
    pitfall: "Read the condition in words first. Reversing the two events can change the denominator.",
    lesson: {
      quick: {
        question: "Given that a student rides the bus, which total belongs in the denominator?",
        choices: [
          { text: "$60$", feedback: "60 includes walkers too." },
          { text: "$18$", feedback: "18 counts the bus riders who play sports." },
          { text: "$30$", correct: true, feedback: "The bus row contains 30 students." },
          { text: "$24$", feedback: "24 is the sport column total." },
        ],
      },
      review: [
        {
          question: "How many students both walk and play a sport?",
          choices: [
            { text: "$6$", correct: true, feedback: "The walk row meets the sport column at 6." },
            { text: "$18$", feedback: "These students ride the bus." },
            { text: "$24$", feedback: "That is the total for all athletes." },
            { text: "$30$", feedback: "That counts every walker." },
          ],
        },
        {
          question: "Of all 60 students, 18 ride the bus and play a sport. What is the joint probability?",
          choices: [
            { text: "$18/30$", feedback: "This restricts the sample to bus riders." },
            { text: "$18/24$", feedback: "This restricts the sample to athletes." },
            { text: "$24/60$", feedback: "This counts everyone who plays a sport." },
            { text: "$18/60$", correct: true, feedback: "The selection is from all 60 and 18 meet both conditions." },
          ],
        },
        {
          question: "Among 30 walkers, 6 play a sport. What fraction of walkers play a sport?",
          choices: [
            { text: "$1/4$", feedback: "Dividing by all 24 athletes reverses the condition." },
            { text: "$1/5$", correct: true, feedback: "Divide 6 by 30 and simplify." },
            { text: "$1/2$", feedback: "Half the whole class walks, but the question starts with walkers." },
            { text: "$4/5$", feedback: "This is the fraction of walkers who do not play a sport." },
          ],
        },
      ],
      takeaways: [
        "Read the condition first and use its group total.",
        "The cell where the categories meet counts students in both.",
        "Compare conditional and overall probabilities to check independence.",
      ],
    },
    check: {
      question: "One bus rider is chosen at random. What is the probability the rider does not play a sport?",
      solution: "Use the 30 bus riders as the denominator. Of these, 12 do not play, so the probability is $12/30=2/5$.",
    },
  },
  {
    slug: "reading-regression-residuals",
    title: "Residuals and model predictions",
    skill: "Two-variable data: Models and scatterplots",
    skillCode: "STAT.REGRESSION",
    related: ["two-variable-data", "linear-functions", "average-rate-of-change"],
    intro: "Measure how far a prediction missed and use the sign to tell which value was higher.",
    sections: [
      {
        title: "How late was the delivery?",
        text: "A model predicts 20 minutes for a delivery 4 km away. If it takes 24 minutes, the dot sits 4 minutes above the line. If it takes 16 minutes, it sits 4 minutes below. Both misses have the same size. The residual keeps the direction by subtracting the prediction from the observation.",
        diagram: "signedGap",
      },
      {
        title: "Find the predicted value first",
        text: "Use the observed input in the model equation, keeping the original units. A line fitted to hours of training and race time predicts a time at a given number of hours. Its slope has units of time per training hour.",
      },
      {
        title: "Calculate a signed error",
        text: "Residual equals observed output minus predicted output. A positive residual puts the point above the fitted line, and a negative residual puts it below. Compare absolute residuals when deciding which prediction was closer.",
      },
      {
        title: "Read patterns across a data set",
        text: "A mix of small positive and negative residuals without a clear pattern is consistent with a useful linear fit. A curved pattern suggests the model misses systematic change. Predictions far outside the measured input range also depend on assuming the pattern continues.",
      },
    ],
    example: {
      title: "Measure a vertical gap",
      question: "The model $T=8+3d$ predicts minutes for a distance of $d$ kilometers. A 4 km delivery takes 16 minutes. What is its residual?",
      steps: [
        "Use the same distance as the observed trip. The prediction is $8+3(4)=20$ minutes.",
        "Subtract the prediction from the actual time to get $16-20=-4$ minutes.",
        "The trip took 4 fewer minutes than predicted. The point lies below the line.",
      ],
    },
    moreExamples: [{
      title: "Compare two delivery predictions",
      question: "A model predicts delivery time in minutes as $T=8+3d$, where $d$ is distance in kilometers. A 5-km delivery takes 20 minutes and a 7-km delivery takes 33 minutes. Which prediction is closer?",
      steps: [
        "At 5 km the model predicts 23 minutes, giving residual $20-23=-3$ minutes.",
        "At 7 km it predicts 29 minutes, giving residual $33-29=4$ minutes.",
        "Compare magnitudes 3 and 4. The 5-km prediction is closer by 1 minute.",
      ],
    }],
    pitfall: "A small average signed residual can hide large positive and negative errors that cancel.",
    lesson: {
      quick: {
        question: "A model predicts 20 minutes. The trip takes 24. What is the residual?",
        choices: [
          { text: "$+4$ minutes", correct: true, feedback: "The actual time exceeds the prediction by $24-20=4$." },
          { text: "$-4$ minutes", feedback: "Subtract the prediction from the observation." },
          { text: "$20$ minutes", feedback: "That is the prediction alone." },
          { text: "$44$ minutes", feedback: "Use a difference to measure the gap." },
        ],
      },
      review: [
        {
          question: "Where is a point with a negative residual?",
          choices: [
            { text: "Above the line", feedback: "Above the line means the observed value is higher." },
            { text: "On the line", feedback: "A point on the line has zero residual." },
            { text: "Always below zero", feedback: "The output itself can still be positive." },
            { text: "Below the line", correct: true, feedback: "The observation is smaller than its prediction." },
          ],
        },
        {
          question: "Which residual represents the closest prediction?",
          choices: [
            { text: "$-6$", feedback: "This miss has size 6." },
            { text: "$-1$", correct: true, feedback: "Its distance from zero is just 1." },
            { text: "$3$", feedback: "A miss of 3 is larger than a miss of 1." },
            { text: "$5$", feedback: "Compare distances from zero." },
          ],
        },
        {
          question: "A prediction is 10 and the residual is 2. What was observed?",
          choices: [
            { text: "$8$", feedback: "A positive residual puts the observation above 10." },
            { text: "$2$", feedback: "2 is the difference." },
            { text: "$12$", correct: true, feedback: "Add the residual back to the prediction to get $10+2=12$." },
            { text: "$20$", feedback: "Add the residual instead of multiplying." },
          ],
        },
      ],
      takeaways: [
        "Use the same input for the observation and prediction.",
        "Residual equals observed minus predicted, in output units.",
        "The smaller absolute residual marks the closer prediction.",
      ],
    },
    check: {
      question: "A point has residual $-2.5$ at an input where the predicted output is $14$. What is its actual output?",
      solution: "Observed equals predicted plus residual, giving $14-2.5=11.5$.",
    },
  },
];

export const geometryLessons: Chapter[] = [
  {
    slug: "similarity-and-scale",
    title: "Similarity, area, and volume scale factors",
    skill: "Lines, angles, and triangles",
    skillCode: "GEO.SIMILARITY",
    related: ["area-and-volume", "lines-angles-and-triangles", "proportional-relationships"],
    intro: "Use a length scale factor to predict how area and volume change, and work backward from an area ratio.",
    sections: [
      {
        title: "How many copies cover the larger rectangle?",
        text: "Start with a rectangle 2 units wide and 1 unit tall. Double its width and height. Two original rectangles fit across the new width, and two rows fit up the new height. The larger rectangle holds four copies because the factor of 2 acts in two directions.",
        diagram: "scaleTiles",
      },
      {
        title: "Match the corresponding lengths",
        text: "Use equal angles or the stated vertex order to identify matching sides. In similar triangles $ABC$ and $DEF$ listed in corresponding order, $AB$ matches $DE$ and $BC$ matches $EF$. Divide target length by original length to find the scale factor $k$.",
      },
      {
        title: "Choose the power from the units",
        text: "Lengths multiply by $k$, areas by $k^2$, and volumes of similar solids by $k^3$. Doubling every side of a rectangle doubles both base and height, so its area becomes four times as large. Doubling all three dimensions of a box multiplies its volume by eight.",
      },
      {
        title: "Run the reasoning backward",
        text: "If two similar triangles have areas in ratio $25:49$, their corresponding lengths are in ratio $5:7$. For volume ratios, take cube roots. The shapes must be similar for these conversions to follow from one scale factor.",
      },
    ],
    example: {
      title: "Compare lengths and areas",
      question: "A 2 by 1 rectangle grows to 4 by 2. By what factors do its perimeter and area change?",
      steps: [
        "The width and height both double, so the length factor is 2.",
        "The perimeter changes from $2(2+1)=6$ to $2(4+2)=12$. Distances around the boundary double too.",
        "The area changes from $2\\cdot1=2$ to $4\\cdot2=8$. The area factor is $8/2=4$.",
      ],
    },
    moreExamples: [{
      title: "Recover a length from two areas",
      question: "Two similar triangular signs have areas 54 and 96 square inches. A side on the smaller sign is 9 inches. Find its matching side on the larger sign.",
      steps: [
        "The large-to-small area ratio is $96/54=16/9$.",
        "Take the positive square root to obtain a length factor of $4/3$.",
        "The matching side is $9(4/3)=12$ inches.",
      ],
    }],
    pitfall: "Use the same direction for every ratio. A scale factor smaller than one should produce a smaller target length.",
    lesson: {
      quick: {
        question: "Every length doubles. How many times as large is the new area?",
        choices: [
          { text: "4 times", correct: true, feedback: "Two directions each contribute a factor of 2." },
          { text: "2 times", feedback: "This is the length factor." },
          { text: "8 times", feedback: "8 is the volume factor in three dimensions." },
          { text: "1 time", feedback: "The new shape covers more space." },
        ],
      },
      review: [
        {
          question: "A side grows from 3 to 9. What is the length scale factor?",
          choices: [
            { text: "$6$", feedback: "6 is the increase in length." },
            { text: "$1/3$", feedback: "This would shrink the larger side back to the original." },
            { text: "$3$", correct: true, feedback: "Divide new by old to get $9/3=3$." },
            { text: "$9$", feedback: "9 is the final length." },
          ],
        },
        {
          question: "Two similar shapes have area ratio $1:9$. What is the length ratio in the same order?",
          choices: [
            { text: "$1:9$", feedback: "Take the square root of the area ratio." },
            { text: "$1:3$", correct: true, feedback: "The square roots of 1 and 9 are 1 and 3." },
            { text: "$1:81$", feedback: "Squaring again moves in the wrong direction." },
            { text: "$3:1$", feedback: "Keep the smaller length first." },
          ],
        },
        {
          question: "Every edge of a cube doubles. What is the volume factor?",
          choices: [
            { text: "$2$", feedback: "Account for all three dimensions." },
            { text: "$4$", feedback: "This is the factor for one face’s area." },
            { text: "$6$", feedback: "Multiply the three factors together." },
            { text: "$8$", correct: true, feedback: "The factor is $2\\cdot2\\cdot2=8$." },
          ],
        },
      ],
      takeaways: [
        "Divide a new length by its matching old length to get $k$.",
        "For similar shapes, perimeter scales by $k$ and area by $k^2$.",
        "For similar solids, volume scales by $k^3$. Take a cube root to recover $k$.",
      ],
    },
    check: {
      question: "Two similar containers have volume ratio $8:125$. What is their surface area ratio in the same order?",
      solution: "Their length ratio is $2:5$. Squaring gives surface area ratio $4:25$.",
    },
  },
  {
    slug: "radians-and-arcs",
    title: "Radians, arc length, and sectors",
    skill: "Circles",
    skillCode: "GEO.CIRCLE_MEASURE",
    relatedVideoSkills: ["TRIG.RADIANS"],
    related: ["circles", "area-and-volume", "lines-angles-and-triangles"],
    intro: "Use a fraction of a turn to connect degrees, radians, arc length and sector area.",
    sections: [
      {
        title: "Which part of the slice are you measuring?",
        text: "Imagine a circular disk with radius 4 cm. A quarter-turn cuts out one fourth of the disk. The arc is the curved edge of that slice. The sector is the entire region between the two radii and the arc. Switch to half a turn. The radius stays fixed while both the curved length and the shaded area double.",
        diagram: "circleSlice",
      },
      {
        title: "Define the angle by a ratio",
        text: "For arc length $s$ and radius $r$, the central angle in radians is $\\theta=s/r$. When the arc length equals one radius, the angle is one radian. A full circle has arc length $2\\pi r$, so a full turn is $2\\pi$ radians.",
      },
      {
        title: "Convert the angle once",
        text: "Since $180^\\circ=\\pi$ radians, multiply degrees by $\\pi/180$ to convert. A $120^\\circ$ central angle is $2\\pi/3$ radians and occupies one-third of a circle. Check that the fraction of a full turn agrees in both units.",
      },
      {
        title: "Use the arc and area formulas",
        text: "With an angle in radians, arc length is $s=r\\theta$ and sector area is $A=r^2\\theta/2$. You can also multiply circumference or total area by the fraction of a turn. Arc length carries ordinary length units, while sector area carries squared units.",
      },
    ],
    example: {
      title: "Measure a quarter of a disk",
      question: "A circle has radius 4 cm. Find the arc length and sector area for a 90° central angle.",
      steps: [
        "The angle is $90/360=1/4$ of a full turn. In radians that is $2\\pi/4=\\pi/2$.",
        "The full circumference is $2\\pi(4)=8\\pi$ cm. The arc is a quarter of that, or $2\\pi$ cm.",
        "The disk has area $\\pi(4^2)=16\\pi$ square centimeters. The sector covers $4\\pi$ square centimeters.",
      ],
    },
    moreExamples: [{
      title: "Find an angle from its arc",
      question: "A sector has radius 6 cm and arc length $5\\pi$ cm. Find its central angle in degrees and its area.",
      steps: [
        "The radian measure is $5\\pi/6$. Multiplying by $180/\\pi$ gives $150^\\circ$.",
        "The sector area is $\\tfrac12(6^2)(5\\pi/6)=15\\pi$ square centimeters.",
        "As a check, $150/360$ of the full area $36\\pi$ also equals $15\\pi$.",
      ],
    }],
    pitfall: "Convert degrees to radians before using $r\\theta$. Using 90 in that formula for a quarter-turn would greatly exceed the circumference.",
    lesson: {
      quick: {
        question: "What fraction of a full turn is 90°?",
        choices: [
          { text: "$1/2$", feedback: "A half-turn is 180°." },
          { text: "$1/3$", feedback: "One third of a turn is 120°." },
          { text: "$1/4$", correct: true, feedback: "Divide 90 by 360 to get one quarter." },
          { text: "$1/8$", feedback: "One eighth would be 45°." },
        ],
      },
      review: [
        {
          question: "How many radians are in a half-turn?",
          choices: [
            { text: "$2\\pi$", feedback: "That is a full turn." },
            { text: "$\\pi/2$", feedback: "That is a quarter-turn." },
            { text: "$1$", feedback: "One radian spans an arc one radius long." },
            { text: "$\\pi$", correct: true, feedback: "Half of $2\\pi$ is $\\pi$." },
          ],
        },
        {
          question: "A full circumference is 20 cm. How long is a quarter-circle arc?",
          choices: [
            { text: "5 cm", correct: true, feedback: "Take one fourth of 20 cm." },
            { text: "10 cm", feedback: "This is half the circumference." },
            { text: "20 cm", feedback: "That is the whole circumference." },
            { text: "80 cm", feedback: "The part is shorter than the full circle." },
          ],
        },
        {
          question: "Which units belong to sector area for a disk measured in centimeters?",
          choices: [
            { text: "cm", feedback: "Centimeters measure the arc’s length." },
            { text: "$\\text{cm}^2$", correct: true, feedback: "A sector covers a two-dimensional region." },
            { text: "$\\text{cm}^3$", feedback: "Cubic centimeters measure volume." },
            { text: "Radians", feedback: "Radians measure the central angle." },
          ],
        },
      ],
      takeaways: [
        "A full turn is 360° or $2\\pi$ radians.",
        "Multiply circumference by the fraction of a turn for arc length.",
        "Use the same fraction of the full disk area for sector area.",
      ],
    },
    check: {
      question: "A circle of radius 10 has a central angle of $3\\pi/5$ radians. What is the intercepted arc length?",
      solution: "Multiply $10(3\\pi/5)=6\\pi$ length units.",
    },
  },
];
