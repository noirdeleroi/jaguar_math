import type { Chapter } from "./sat-textbook";

export const algebraLessons: Chapter[] = [
  {
    slug: "linear-equations-two-variables",
    title: "Linear equations in two variables",
    skill: "Linear equations in two variables",
    skillCode: "ALG.LINEAR_EQ_2VAR",
    relatedVideoSkills: ["FUNC.MULTIPLE_REPRESENTATIONS"],
    related: ["linear-functions", "linear-systems", "matching-tables-and-graphs"],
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
    related: ["linear-equations-two-variables", "comparing-linear-models"],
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
  {
    slug: "linear-inequalities",
    title: "Linear inequalities",
    skill: "Linear inequalities in one or two variables",
    skillCode: "ALG.LINEAR_INEQUALITIES",
    relatedVideoSkills: ["ALG.COMPOUND_INEQUALITIES"],
    related: ["compound-inequalities", "absolute-value-distance"],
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
    slug: "exponential-growth-and-decay",
    skillCode: "FUNC.EXPONENTIAL_MODELING",
    relatedVideoSkills: ["FUNC.EXPONENTIAL"],
    title: "Exponential growth, decay, and time units",
    skill: "Nonlinear functions",
    intro:
      "An exponential model repeatedly multiplies its current value by the same factor. The factor and the interval it applies to always belong together.",
    sections: [
      {
        title: "Turn a percent into a factor",
        text: "Growth by a rate $r$ per period uses factor $1+r$. Decay by $r$ uses $1-r$. For an initial 80 grams decreasing by 15% per day, the daily multiplier is $0.85$ and the mass after $t$ days is $80(0.85)^t$.",
      },
      {
        title: "Count the number of periods",
        text: "If a quantity doubles every 3 hours, then $t$ hours contain $t/3$ doubling periods. The model becomes $A(t)=A(0)2^{t/3}$. Check the exponent by substituting one entire period. At $t=3$ the exponent should be 1.",
      },
      {
        title: "Work backward from a later value",
        text: "Divide by the growth factor once for each elapsed period to recover an earlier value. For decay, reversing time increases the amount. This is a useful sign check before rounding.",
      },
    ],
    example: {
      question:
        "A sample has 18 grams remaining after 12 hours. Its half-life is 4 hours. What was its original mass, and how much remains at 20 hours?",
      steps: [
        "Twelve hours is three half-lives. Work backward to obtain $18\\cdot2^3=144$ grams originally.",
        "From hour 12 to hour 20 there are two more half-lives. The sample falls to $18/2^2=4.5$ grams.",
        "The single model $M(t)=144(1/2)^{t/4}$ gives both values.",
      ],
    },
    pitfall:
      "A 20% decrease each year compounds on the remaining amount. Two years leave $0.8^2=0.64$ of the original.",
    check: {
      question:
        "A population grows by a factor of 1.21 every two years. What positive annual growth factor produces the same change?",
      solution:
        "The annual factor $b$ must satisfy $b^2=1.21$. Thus $b=1.1$, corresponding to 10% per year.",
    },
  },
  {
    slug: "rational-and-radical-equations",
    skillCode: "ALG.RATIONAL_EQUATIONS",
    relatedVideoSkills: ["ALG.RADICAL_EQUATIONS"],
    title: "Rational equations and extraneous roots",
    moreExamples: [{
      title: "Reject a forbidden denominator",
      question: "Solve $2/(x-1)=2x/(x-1)$.",
      steps: [
        "Exclude 1 before multiplying both sides by $x-1$. The new equation is $2=2x$.",
        "The only candidate is $x=1$. Both original denominators vanish there, so this equation has no solution.",
      ],
    }],
    skill:
      "Nonlinear equations in one variable and systems of equations in two variables",
    intro:
      "Clearing a denominator or squaring an equation can make it easier to solve. Keep the original restrictions visible so you can decide which candidates survive.",
    sections: [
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
      question: "Solve $\\sqrt{2x+3}=x$ over the real numbers.",
      steps: [
        "The right side must be nonnegative, giving $x\\ge0$.",
        "Square both sides and rearrange to get $x^2-2x-3=(x-3)(x+1)=0$. The candidates are $3$ and $-1$.",
        "The negative candidate fails the sign condition. At $3$ the original gives $\\sqrt{9}=3$, so 3 is the only solution.",
      ],
    },
    pitfall:
      "Checking a candidate only in the squared or simplified equation repeats the step that introduced it. Substitute into the original.",
    check: {
      question: "Which real inputs satisfy $(x^2-4)/(x-2)=x+2$?",
      solution:
        "Factoring the numerator gives equality throughout the original domain. Every real input except $x=2$ works.",
    },
  },
];

export const dataLessons: Chapter[] = [
  {
    slug: "two-way-tables",
    skillCode: "STAT.TWO_WAY_TABLES",
    relatedVideoSkills: ["PROB.CONDITIONAL"],
    title: "Conditional probability in two-way tables",
    skill: "Probability and conditional probability",
    intro:
      "The phrase “given that” changes which observations belong in the denominator. A two-way table makes that change visible.",
    sections: [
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
      question:
        "Among students who do not play a sport, what fraction walk? How does this compare with the fraction of all students who walk?",
      steps: [
        "Restrict attention to the no-sport column. Of 36 students, 24 walk, giving $24/36=2/3$.",
        "In the full group, 30 of 60 walk, giving $1/2$.",
        "Walking is more common in the no-sport group. The table alone cannot tell us the cause.",
      ],
    },
    pitfall:
      "Read the condition in words first. Reversing the two events can change the denominator.",
    check: {
      question:
        "One bus rider is chosen at random. What is the probability the rider does not play a sport?",
      solution:
        "Use the 30 bus riders as the denominator. Of these, 12 do not play, so the probability is $12/30=2/5$.",
    },
  },
  {
    slug: "reading-regression-residuals",
    skillCode: "STAT.REGRESSION",
    title: "Residuals and model predictions",
    skill: "Two-variable data: Models and scatterplots",
    intro:
      "A fitted line gives a predicted output at each input. A residual measures the vertical gap between that prediction and an actual observation.",
    sections: [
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
      question:
        "A model predicts delivery time in minutes as $T=8+3d$, where $d$ is distance in kilometers. A 5-km delivery takes 20 minutes and a 7-km delivery takes 33 minutes. Which prediction is closer?",
      steps: [
        "At 5 km the model predicts 23 minutes, giving residual $20-23=-3$ minutes.",
        "At 7 km it predicts 29 minutes, giving residual $33-29=4$ minutes.",
        "Compare magnitudes 3 and 4. The 5-km prediction is closer by 1 minute.",
      ],
    },
    pitfall:
      "A small average signed residual can hide large positive and negative errors that cancel.",
    check: {
      question:
        "A point has residual $-2.5$ at an input where the predicted output is $14$. What is its actual output?",
      solution:
        "Observed equals predicted plus residual, giving $14-2.5=11.5$.",
    },
  },
];

export const geometryLessons: Chapter[] = [
  {
    slug: "similarity-and-scale",
    skillCode: "GEO.SIMILARITY",
    title: "Similarity, area, and volume scale factors",
    skill: "Lines, angles, and triangles",
    intro:
      "Similar figures have the same shape. A change in length scales area in two dimensions and volume in three.",
    sections: [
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
      question:
        "Two similar triangular signs have areas 54 and 96 square inches. A side on the smaller sign is 9 inches. Find its matching side on the larger sign.",
      steps: [
        "The large-to-small area ratio is $96/54=16/9$.",
        "Take the positive square root to obtain a length factor of $4/3$.",
        "The matching side is $9(4/3)=12$ inches.",
      ],
    },
    pitfall:
      "Use the same direction for every ratio. A scale factor smaller than one should produce a smaller target length.",
    check: {
      question:
        "Two similar containers have volume ratio $8:125$. What is their surface area ratio in the same order?",
      solution:
        "Their length ratio is $2:5$. Squaring gives surface area ratio $4:25$.",
    },
  },
  {
    slug: "radians-and-arcs",
    skillCode: "GEO.CIRCLE_MEASURE",
    relatedVideoSkills: ["TRIG.RADIANS"],
    title: "Radians, arc length, and sectors",
    skill: "Circles",
    intro:
      "A radian measures a central angle by comparing its arc length to the radius. It lets you move directly between an angle and a distance around a circle.",
    sections: [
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
      question:
        "A sector has radius 6 cm and arc length $5\\pi$ cm. Find its central angle in degrees and its area.",
      steps: [
        "The radian measure is $5\\pi/6$. Multiplying by $180/\\pi$ gives $150^\\circ$.",
        "The sector area is $\\tfrac12(6^2)(5\\pi/6)=15\\pi$ square centimeters.",
        "As a check, $150/360$ of the full area $36\\pi$ also equals $15\\pi$.",
      ],
    },
    pitfall:
      "Convert degrees to radians before using $r\\theta$. Using 90 in that formula for a quarter-turn would greatly exceed the circumference.",
    check: {
      question:
        "A circle of radius 10 has a central angle of $3\\pi/5$ radians. What is the intercepted arc length?",
      solution: "Multiply $10(3\\pi/5)=6\\pi$ length units.",
    },
  },
];
