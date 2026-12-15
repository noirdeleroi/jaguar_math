import type { Chapter } from "./sat-textbook.ts";

export const calculatorGuides: Chapter[] = [
  {
    slug: "desmos-equations-by-intersection",
    title: "Solve equations by intersection",
    skillCode: null,
    leadVideo: { title: "Solve equations by intersection · Jelly SAT Prep · 2:11", url: "https://www.youtube.com/watch?v=ILPzAy56PIQ&t=131s" },
    relatedVideoSkills: ["ALG.LINEAR_EQ_1VAR", "ALG.RATIONAL_EQUATIONS"],
    related: ["desmos-systems", "finding-inputs-from-outputs", "rational-and-radical-equations"],
    intro: "Two plans charge different fees for the same number of visits. When will they cost the same? A graph lets you see where two expressions have the same output. The first coordinate tells you which input made them match.",
    sections: [
      {
        title: "Give each side its own line",
        text: "To solve $2x+1=7$, open the graphing calculator and type $y=2x+1$. Press Enter and type $y=7$ in the next row. Select a graph and tap the intersection. In the diagram, add the second graph and then read the point.",
        diagram: "solveIntersection",
      },
      {
        title: "Read the requested quantity",
        text: "At $(3,7)$, both expressions equal 7 when $x=3$. If the question asks for $x$, report 3. If it asks for the shared value, report 7. Substitute the input into the original equation to confirm it.",
      },
      {
        title: "Check the window and the domain",
        text: "Zoom out or drag the grid to inspect the range of possible inputs. A crossing can be far outside the opening window. Check both sides of a curve for other crossings. A denominator of zero rules out that input even if the screen appears to show a point.",
      },
      {
        title: "When algebra is faster",
        text: "For $2x+1=7$, subtracting 1 and dividing by 2 takes just two steps. A graph earns its time when both sides are complicated or there could be several solutions. If a label shows a rounded decimal, use algebra to recover an exact value.",
      },
    ],
    example: {
      title: "Choose between two crossings",
      question: "What is the greater solution of $x^2=x+6$?",
      steps: [
        "Enter $y=x^2$ and $y=x+6$ in separate rows. The curves meet at $(-2,4)$ and $(3,9)$.",
        "Compare the inputs. The greater solution is 3. Check that $3^2=3+6=9$.",
      ],
    },
    moreExamples: [
      {
        title: "Catch an apparent solution",
        question: "Does $(x^2-9)/(x-3)=6$ have a solution?",
        steps: [
          "Exclude 3 because it makes the denominator zero. For all other inputs the left side simplifies to $x+3$.",
          "The simplified graph would meet $y=6$ at $x=3$. This input was excluded, so the original equation has no solution.",
        ],
      },
    ],
    pitfall: "The graph reports a point. Reading the second coordinate when the question asks for an input gives the shared output instead.",
    lesson: {
      quick: {
        question: "Two graphs meet at $(2,9)$. What input solves their equation?",
        choices: [
          { text: "9", feedback: "That is the output." },
          { text: "7", feedback: "Subtracting the coordinates answers a different question." },
          { text: "2", correct: true, feedback: "Read the first coordinate." },
          { text: "11", feedback: "Adding coordinates is unnecessary here." },
        ],
      },
      review: [
        {
          question: "Which row represents a right side equal to 8?",
          choices: [
            { text: "$y=8$", correct: true, feedback: "A constant output gives a horizontal line." },
            { text: "$x=8$", feedback: "That fixes the input." },
            { text: "$y=8x$", feedback: "This output changes with the input." },
            { text: "$y=x+8$", feedback: "This line rises with x." },
          ],
        },
        {
          question: "No crossing is visible. What should you check first?",
          choices: [
            { text: "Assume zero", feedback: "Zero must also satisfy the equation." },
            { text: "Change the equation", feedback: "Keep the original expressions." },
            { text: "Use the y-intercept", feedback: "An axis crossing need not solve both sides." },
            { text: "Zoom out", correct: true, feedback: "A solution might be outside the window." },
          ],
        },
        {
          question: "Which input must be excluded from $1/(x-5)$?",
          choices: [
            { text: "0", feedback: "The denominator would be negative five." },
            { text: "5", correct: true, feedback: "This makes the denominator zero." },
            { text: "$-5$", feedback: "The denominator would be negative ten." },
            { text: "1", feedback: "The denominator would be negative four." },
          ],
        },
      ],
      takeaways: ["Graph the two sides in separate rows.", "Read every relevant input and test it in the original equation."],
    },
    check: {
      question: "How many real solutions does $x^2+2=2x$ have?",
      solution: "There are none. The left side minus the right side equals $(x-1)^2+1$, which is always positive.",
    },
    drills: [
      {
        question: "Solve $3x-2=10$. Enter the value of $x$.",
        hint: "Graph each side as an output. Read the first coordinate.",
        answer: 4,
        solution: "The crossing is $(4,10)$. Substitution gives $3(4)-2=10$.",
      },
      {
        question: "What are all solutions of $x^2=16$?",
        hint: "Follow the horizontal line across both arms of the parabola.",
        answer: "$-4$ and $4$",
        solution: "Both numbers square to 16.",
        choices: ["4 only", "$-4$ and $4$", "16 only", "$-8$ and $8$"],
      },
      {
        question: "How many real solutions does $x^2+3=1$ have?",
        hint: "Compare the minimum height with the horizontal line.",
        answer: 0,
        solution: "The minimum is 3. The line at 1 is below it.",
      },
      {
        question: "Which input must be discarded when solving $(x^2-4)/(x-2)=4$?",
        hint: "Look at the original denominator.",
        answer: 2,
        solution: "The simplified line reaches 4 at 2, but the original fraction is undefined there.",
      },
      {
        question: "Which input solves $0.1x+1=7$?",
        hint: "Zoom out until you can see an input as large as 70.",
        answer: "60",
        solution: "The crossing is $(60,7)$ and $0.1(60)+1=7$.",
        choices: ["6", "7", "60", "70"],
      },
    ],
  },
  {
    slug: "desmos-systems",
    title: "Solve systems on a graph",
    skillCode: null,
    leadVideo: { title: "Solve systems on a graph · Scalar Learning · 13:57", url: "https://www.youtube.com/watch?v=3l2hgANLQV8&t=837s" },
    relatedVideoSkills: ["ALG.SYSTEMS_LINEAR", "ALG.LINEAR_EQ_2VAR"],
    related: ["desmos-equations-by-intersection", "parallel-and-perpendicular-lines", "nonlinear-equations-and-systems"],
    intro: "Two rules have to be true at once. A point on one line satisfies just that rule unless it also lies on the other line. The shared point gives both unknowns.",
    sections: [
      {
        title: "Plot both conditions",
        text: "Enter $y=2x+1$ and $y=7-x$ on separate rows. Select either graph and tap the crossing. Hide and show a row with its colored icon to check which line belongs to which rule. Try each line separately below, then show both.",
        diagram: "graphSystem",
      },
      {
        title: "Use the pair before doing arithmetic",
        text: "Write $(x,y)=(2,5)$. Check $5=2(2)+1$ and $5=7-2$. Only then evaluate what the question asks for, such as $x+y=7$ or $y-x=3$. Desmos also accepts equations such as $x+y=7$ directly.",
      },
      {
        title: "One visible line can mean two equations",
        text: "Distinct parallel lines have equal slopes and different intercepts. They never meet. If every term of one equation is the same nonzero multiple of the other, the equations describe the same line and have infinitely many common points. Toggle each row and confirm the relationship algebraically.",
      },
      {
        title: "When algebra is faster",
        text: "If adding or subtracting the equations cancels a variable immediately, elimination often takes less time than plotting. It also keeps a fractional answer exact. Use a graph when the problem asks how many intersections there are or when one equation is curved.",
      },
    ],
    example: {
      title: "Report the right coordinate",
      question: "For $x+y=9$ and $y=x+1$, what is $y$?",
      steps: ["Enter the equations as written. The crossing is $(4,5)$.", "The second coordinate is 5. Check $4+5=9$ and $5=4+1$."],
    },
    moreExamples: [
      {
        title: "Distinguish overlap from a near miss",
        question: "How many solutions satisfy $2x+3y=12$ and $4x+6y=25$?",
        steps: [
          "The lines look close at some zoom levels. Double the entire first equation to get $4x+6y=24$.",
          "The same expression cannot equal both 24 and 25. There are no solutions. A right side of 24 in the second equation would instead give infinitely many.",
        ],
      },
    ],
    pitfall: "A line’s intercept is where it meets an axis. A system needs a point shared by both graphs, which may lie far from either axis.",
    lesson: {
      quick: {
        question: "What does a crossing of two distinct lines represent?",
        choices: [
          { text: "A slope", feedback: "Slope measures steepness." },
          { text: "A solution to both equations", correct: true, feedback: "Both rules hold at that point." },
          { text: "The origin", feedback: "A crossing can occur anywhere." },
          { text: "An intercept only", feedback: "The point need not lie on an axis." },
        ],
      },
      review: [
        {
          question: "At $(3,8)$, what is $y$?",
          choices: [
            { text: "3", feedback: "That is the input." },
            { text: "11", feedback: "That is the sum." },
            { text: "5", feedback: "That is the difference." },
            { text: "8", correct: true, feedback: "Read the second coordinate." },
          ],
        },
        {
          question: "At $(2,5)$, what is $x+y$?",
          choices: [
            { text: "7", correct: true, feedback: "Add the two coordinates." },
            { text: "2", feedback: "This gives x only." },
            { text: "5", feedback: "This gives y only." },
            { text: "10", feedback: "That is the product." },
          ],
        },
        {
          question: "Two lines share a slope and have different y-intercepts. How many solutions?",
          choices: [
            { text: "One", feedback: "They keep a constant gap." },
            { text: "Two", feedback: "Distinct lines cannot cross twice." },
            { text: "None", correct: true, feedback: "Distinct parallel lines never meet." },
            { text: "Infinitely many", feedback: "That requires the very same line." },
          ],
        },
      ],
      takeaways: ["Check both coordinates in both equations.", "Compare slopes and intercepts when the picture is unclear."],
    },
    check: {
      question: "For $x+y=8$ and $x-y=3$, find the exact value of $x$.",
      solution: "Add the equations to get $2x=11$. The first coordinate is $11/2$, which is 5.5.",
    },
    drills: [
      {
        question: "Graph $y=x+2$ and $y=8-x$. What is $x$ at the crossing?",
        hint: "Use the first coordinate.",
        answer: 3,
        solution: "At $(3,5)$ both rules give 5.",
      },
      {
        question: "For $y=3x$ and $x+y=8$, what is $y$?",
        hint: "The graph shows an ordered pair.",
        answer: "6",
        solution: "The solution is $(2,6)$. Read the second coordinate.",
        choices: ["2", "4", "8", "6"],
      },
      {
        question: "Solve $y=2x-1$ and $y=11-x$. Enter $x+y$.",
        hint: "Add the coordinates after finding the crossing.",
        answer: 11,
        solution: "The point is $(4,7)$. You can also rearrange the second equation to get the sum directly.",
      },
      {
        question: "How many solutions do $y=4x+1$ and $y=4x-3$ have?",
        hint: "Compare slope and intercept separately.",
        answer: 0,
        solution: "Both slopes are 4 but the intercepts differ.",
      },
      {
        question: "What describes $3x+y=7$ and $6x+2y=14$?",
        hint: "Try multiplying every term of the first equation by 2.",
        answer: "The same line",
        solution: "All three terms double, so every point on one line is also on the other.",
        choices: ["Parallel, distinct", "The same line", "One crossing", "Two crossings"],
      },
    ],
  },
  {
    slug: "desmos-roots-and-vertices",
    title: "Find roots and vertices",
    skillCode: null,
    leadVideo: { title: "Find roots and vertices · Scalar Learning · 12:51", url: "https://www.youtube.com/watch?v=3l2hgANLQV8&t=771s" },
    relatedVideoSkills: ["FUNC.QUADRATIC", "FUNC.QUADRATIC_MODELING"],
    related: ["quadratic-forms", "desmos-sliders", "desmos-equations-by-intersection"],
    intro: "A ball reaches its highest point after one second. Is the answer one second, four meters, or the time it lands? A single graph can show all three. Start by deciding which quantity you need.",
    sections: [
      {
        title: "Mark the roots and the turn",
        text: "Enter $y=4-(x-1)^2$. Select the curve. Tap each marked point on the horizontal axis to read the roots, then tap the turning point to read the vertex. The roots give inputs at height zero. The vertex tells you both where and how high the curve turns.",
        diagram: "readVertex",
      },
      {
        title: "Keep the units attached",
        text: "For height in meters after $x$ seconds, $(1,4)$ means a maximum height of 4 meters at 1 second. The roots are $-1$ and 3. Only 3 seconds is a landing time after the clock starts.",
      },
      {
        title: "Respect a restricted interval",
        text: "If the allowed inputs run from 2 to 4, the vertex at 1 is outside the interval. Compare the heights at both endpoints and any turning point inside the interval. In Desmos you can add a restriction in braces, such as $\\{2\\le x\\le4\\}$, after the rule.",
      },
      {
        title: "When algebra is faster",
        text: "For $y=a(x-h)^2+k$, read the vertex $(h,k)$ directly. A positive coefficient gives a minimum and a negative one gives a maximum. For a factored equation set each factor equal to zero before reaching for the graph.",
      },
    ],
    example: {
      title: "Separate peak time from peak value",
      question: "Revenue is $R(x)=80-5(x-3)^2$ dollars at a price of x dollars. What price maximizes revenue?",
      steps: [
        "Graph $y=80-5(x-3)^2$ and zoom out vertically to see the peak at $(3,80)$.",
        "The question asks for price. The answer is 3 dollars. The revenue at that price is 80 dollars.",
      ],
    },
    moreExamples: [
      {
        title: "Compare only allowed inputs",
        question: "Find the minimum of $y=(x-5)^2+2$ for $0\\le x\\le3$.",
        steps: [
          "The unrestricted vertex is $(5,2)$. The input 5 is outside the allowed interval.",
          "The curve decreases from $y=27$ at 0 to $y=6$ at 3. The allowed minimum is 6.",
        ],
      },
    ],
    pitfall: "Check whether a problem wants the maximizing input, the maximum output or a zero. Each one can lead to a different number on the same graph.",
    lesson: {
      quick: {
        question: "Which point gives a root?",
        choices: [
          { text: "$(0,2)$", feedback: "This is a y-intercept." },
          { text: "$(1,4)$", feedback: "The height is 4." },
          { text: "$(3,1)$", feedback: "The output is still positive." },
          { text: "$(3,0)$", correct: true, feedback: "A root has output zero." },
        ],
      },
      review: [
        {
          question: "A downward parabola has vertex $(2,9)$. What is the maximum value?",
          choices: [
            { text: "2", feedback: "That is the input." },
            { text: "7", feedback: "The coordinate difference has no role here." },
            { text: "9", correct: true, feedback: "The height of the vertex is the maximum." },
            { text: "0", feedback: "That is the height of a root." },
          ],
        },
        {
          question: "When is that maximum reached if x counts seconds and the vertex is $(2,9)$?",
          choices: [
            { text: "9 seconds", feedback: "Nine is the output." },
            { text: "2 seconds", correct: true, feedback: "Time is on the horizontal axis." },
            { text: "11 seconds", feedback: "Do not add time and height." },
            { text: "0 seconds", feedback: "The peak occurs later." },
          ],
        },
        {
          question: "Which root can represent time after launch?",
          choices: [
            { text: "3 seconds", correct: true, feedback: "It is positive." },
            { text: "$-1$ second", feedback: "This precedes launch." },
            { text: "Both 3 and $-1$", feedback: "The negative time is excluded." },
            { text: "Neither", feedback: "Three seconds is allowed." },
          ],
        },
      ],
      takeaways: ["Roots are inputs with output zero.", "The vertex contains both an input and an output.", "Check the domain before reporting an extreme."],
    },
    check: {
      question: "What is the maximum of $9-(x-2)^2$ on $4\\le x\\le6$?",
      solution: "The vertex lies to the left of the interval. The function falls from 5 to $-7$ there, so the maximum is 5.",
    },
    drills: [
      {
        question: "What is the smaller root of $y=x^2-9$?",
        hint: "Find the left intersection with the horizontal axis.",
        answer: -3,
        solution: "The roots are $-3$ and 3. The left one is negative.",
      },
      {
        question: "Find the maximum of $8-(x-3)^2$.",
        hint: "Read the height of the turning point.",
        answer: "8",
        solution: "The vertex is $(3,8)$.",
        choices: ["3", "8", "$-3$", "0"],
      },
      {
        question: "At which input does $12-(x+2)^2$ reach its maximum?",
        hint: "Find where the squared term becomes zero.",
        answer: -2,
        solution: "The expression $x+2$ vanishes at $-2$.",
      },
      {
        question: "What is the minimum of $2(x-4)^2+1$?",
        hint: "The squared term cannot be negative.",
        answer: 1,
        solution: "At $x=4$ the squared part vanishes and 1 remains.",
      },
      {
        question: "What is the minimum of $(x-6)^2$ for $0\\le x\\le3$?",
        hint: "Only use inputs up to 3.",
        answer: "9",
        solution: "The nearest allowed input to 6 is 3. The output there is 9.",
        choices: ["0", "3", "6", "9"],
      },
    ],
  },
  {
    slug: "desmos-sliders",
    title: "Use sliders for unknown constants",
    skillCode: null,
    leadVideo: { title: "Use sliders for unknown constants · Scalar Learning · 25:13", url: "https://www.youtube.com/watch?v=3l2hgANLQV8&t=1513s" },
    relatedVideoSkills: ["FUNC.TRANSFORMATIONS", "ALG.QUADRATIC_DISCRIMINANT"],
    related: ["desmos-roots-and-vertices", "quadratic-formula", "building-a-quadratic"],
    intro: "How high should you move a parabola so that it passes through a target point? A slider lets you try values quickly. Substitution turns the best-looking value into an exact answer.",
    sections: [
      {
        title: "Make a slider for one unknown",
        text: "Type $a=0$ in one row, $y=x^2+a$ in the next and $(2,7)$ in a third. Drag the slider for a. In the diagram, move the curve through the gold point. The point stays fixed while every output of the parabola changes by the same amount.",
        diagram: "varyConstant",
      },
      {
        title: "Read the role of the constant",
        text: "Adding $a$ outside the square shifts the curve vertically. Multiplying by $a$ in $y=ax^2$ changes the vertical scale and flips the curve if $a$ is negative. Keep the other parameters fixed so you can tell which change caused the result.",
      },
      {
        title: "Use contact as a clue",
        text: "If a horizontal line just touches a parabola at its vertex, the two graphs share one point. A small slider change can turn that one intersection into zero or two. Type an exact candidate directly into the parameter row if the slider skips over it.",
      },
      {
        title: "When algebra is faster",
        text: "For a known point, substitute its coordinates and solve the resulting equation. A slider is especially helpful when exploring how many solutions a parameter allows. Finish by checking the exact boundary, including whether equality is allowed.",
      },
    ],
    example: {
      title: "Hit a target exactly",
      question: "Which value of a puts $(2,7)$ on $y=x^2+a$?",
      steps: [
        "Move the slider until the curve meets the point. A value near 3 looks right.",
        "Use the point to write $7=2^2+a$. This gives exactly $a=3$.",
      ],
    },
    moreExamples: [
      {
        title: "Decide which values give two solutions",
        question: "For which values of a does $x^2+a=5$ have two distinct real solutions?",
        steps: [
          "Graph $y=x^2+a$ and $y=5$. The line crosses both branches when the vertex is below 5.",
          "Rearrange to get $x^2=5-a$. Two real roots require $5-a>0$, so $a<5$. At 5 there is just one root.",
        ],
      },
    ],
    pitfall: "A curve can appear to touch a point when it misses by a small amount. A rounded slider position is evidence for a guess. Substitute to verify the value.",
    lesson: {
      quick: {
        question: "In $y=x^2+a$, increasing a moves the graph where?",
        choices: [
          { text: "Up", correct: true, feedback: "Every output increases by the same amount." },
          { text: "Down", feedback: "Increasing a raises the vertex." },
          { text: "Left", feedback: "The input inside the square has not changed." },
          { text: "Right", feedback: "The vertex stays at the same horizontal position." },
        ],
      },
      review: [
        {
          question: "What stays fixed while you move $a$ in $y=x^2+a$?",
          choices: [
            { text: "The vertex height", feedback: "That height equals a." },
            { text: "Every output", feedback: "Every output changes." },
            { text: "The vertex input", correct: true, feedback: "The vertex always has input zero." },
            { text: "The number of roots", feedback: "The graph can cross, touch or miss the axis." },
          ],
        },
        {
          question: "The graph of $y=x^2+a$ passes through $(1,6)$. Find a.",
          choices: [
            { text: "1", feedback: "One is the input." },
            { text: "6", feedback: "The square already contributes 1." },
            { text: "7", feedback: "Subtract the square from the output." },
            { text: "5", correct: true, feedback: "Use $6=1+a$." },
          ],
        },
        {
          question: "How many real solutions does $x^2+4=4$ have?",
          choices: [
            { text: "Zero", feedback: "Zero itself works as an input." },
            { text: "One", correct: true, feedback: "Only $x=0$ squares to zero." },
            { text: "Two", feedback: "The two signs give the same zero." },
            { text: "Infinitely many", feedback: "Only one input works." },
          ],
        },
      ],
      takeaways: ["Vary one parameter at a time.", "Compare the vertex with a horizontal target.", "Verify exact values by substitution or an inequality."],
    },
    check: { question: "Find a if $y=ax^2+1$ goes through $(2,7)$.", solution: "From $7=4a+1$, subtract 1 and divide by 4. The exact value is $3/2$." },
    drills: [
      {
        question: "In $y=x^2+a$, which value puts the vertex at $(0,-3)$?",
        hint: "The vertex is directly above or below zero.",
        answer: -3,
        solution: "Set $x=0$. The output equals a.",
      },
      {
        question: "For $y=ax^2$, which value of a gives $y=12$ at $x=2$?",
        hint: "Square the input before solving for the multiplier.",
        answer: "3",
        solution: "The equation becomes $12=4a$.",
        choices: ["2", "4", "3", "6"],
      },
      {
        question: "Which a puts $(2,5)$ on $y=ax+2$?",
        hint: "Graph the point and line. Then isolate a in $5=2a+2$.",
        answer: 1.5,
        solution: "Subtract 2 and divide by 2. Both $3/2$ and 1.5 describe the same slope.",
      },
      {
        question: "For what a is $y=(x-1)^2+a$ tangent to $y=6$?",
        hint: "The line must meet the vertex.",
        answer: 6,
        solution: "The vertex is $(1,a)$, so its height must be 6.",
      },
      {
        question: "When does $x^2+a=2$ have no real solution?",
        hint: "Keep the minimum strictly above the target.",
        answer: "$a>2$",
        solution: "A square cannot equal a negative number. Here $2-a$ must be negative.",
        choices: ["$a<2$", "$a=2$", "$a\\le2$", "$a>2$"],
      },
    ],
  },
  {
    slug: "desmos-tables-and-regression",
    title: "Use tables and regression",
    skillCode: null,
    leadVideo: { title: "Use tables and regression · Scalar Learning · 18:00", url: "https://www.youtube.com/watch?v=3l2hgANLQV8&t=1080s" },
    relatedVideoSkills: ["STAT.REGRESSION", "STAT.SCATTERPLOTS"],
    related: ["two-variable-data", "choosing-a-scatterplot-model", "reading-regression-residuals"],
    intro: "A culture doubles every hour. A straight line can still run through the middle of the data. How can you tell which model is useful? Enter the pairs, fit each rule and compare what it predicts at the measured times.",
    sections: [
      {
        title: "Keep each pair on one row",
        text: "Choose Add Item (+), then Table. Put the hour in the first column and the amount in the second. Use the column names shown in your table. Below, compare a straight line with an exponential curve on the same four points.",
        diagram: "fitModel",
        table: {
          headers: ["Hour", "Amount"],
          rows: [["0", "3"], ["1", "6"], ["2", "12"], ["3", "24"]],
          caption: "The second column gives the amount measured at each hour.",
        },
      },
      {
        title: "Type a regression with a tilde",
        text: "In a new expression row, type y1~mx1+b. Desmos displays $y_1\\sim mx_1+b$. The tilde asks it to estimate the coefficients. For the table above the line is $y=6.9x+0.9$. Replace that row with y1~ab^x1 to fit $y_1\\sim ab^{x_1}$. The result is $a=3$ and $b=2$.",
      },
      {
        title: "Check the model against the data",
        text: "At hour 2 the line predicts 14.7 and the exponential predicts 12, exactly the recorded amount. The factor 2 means doubling each hour. In a linear model the slope is an amount per hour. If a quadratic is requested, type y1~ax1^2+bx1+c. Leave the exponent before entering the next term.",
      },
      {
        title: "When algebra is faster",
        text: "When equal steps give exact constant differences or ratios, you may see the model immediately. Regression is especially useful for noisy data. Use the requested model, keep precision until the final step and be cautious outside the observed range.",
      },
    ],
    example: {
      title: "Read a slope with units",
      question: "For 0, 1, 2 and 3 hours, parking costs 2, 5, 8 and 11 dollars. How much is each additional hour?",
      steps: [
        "Enter the four pairs and fit $y_1\\sim mx_1+b$. The fit gives $m=3$ and $b=2$.",
        "The slope means 3 dollars per additional hour. The initial charge is 2 dollars.",
      ],
    },
    moreExamples: [
      {
        title: "Make a quadratic prediction",
        question: "At inputs 0, 1, 2 and 3, the outputs are 1, 2, 5 and 10. Fit a quadratic and predict the output at 4.",
        steps: [
          "Use a fresh table and the row $y_1\\sim ax_1^2+bx_1+c$. Read $a=1$, $b=0$ and $c=1$.",
          "Check the rule $y=x^2+1$ on the four rows. At 4 it predicts $16+1=17$. This prediction is beyond the last measured input.",
        ],
      },
    ],
    pitfall: "Sorting just one column breaks the original pairs. A calculator can fit a line to those mismatched rows and return a precise-looking answer to the wrong problem.",
    lesson: {
      quick: {
        question: "Which table entry records a value of 7 at hour 2?",
        choices: [
          { text: "$(7,2)$", feedback: "That reverses the columns." },
          { text: "$(2,2)$", feedback: "The output should be 7." },
          { text: "$(7,7)$", feedback: "The input should be 2." },
          { text: "$(2,7)$", correct: true, feedback: "Time comes first and the measured amount second." },
        ],
      },
      review: [
        {
          question: "Which symbol asks Desmos to fit coefficients?",
          choices: [
            { text: "$=$", feedback: "This writes an equality." },
            { text: "$\\sim$", correct: true, feedback: "Use the tilde for a regression." },
            { text: "$+$", feedback: "Addition combines terms." },
            { text: "$<$", feedback: "This compares two values." },
          ],
        },
        {
          question: "In $y=3x+2$ with hours as input and dollars as output, what is the hourly rate?",
          choices: [
            { text: "3 dollars per hour", correct: true, feedback: "The slope gives the change for one extra hour." },
            { text: "2 dollars per hour", feedback: "Two is the starting charge." },
            { text: "5 dollars per hour", feedback: "Five is the total at one hour." },
            { text: "3 hours per dollar", feedback: "The units are reversed." },
          ],
        },
        {
          question: "What does the 2 in $y=3(2^x)$ mean for each extra hour?",
          choices: [
            { text: "Add 2", feedback: "The model multiplies by a constant." },
            { text: "Start at 2", feedback: "The initial amount is 3." },
            { text: "Double", correct: true, feedback: "The multiplier for a step of one is 2." },
            { text: "Triple", feedback: "Three is the initial amount." },
          ],
        },
      ],
      takeaways: [
        "Enter paired data in the same row.",
        "Use the table’s column names and a tilde.",
        "Check a prediction and attach units to the coefficients.",
      ],
    },
    check: {
      question: "At hour 3 the amount is 24. What is the residual from $y=6.9x+0.9$?",
      solution: "The line predicts $6.9(3)+0.9=21.6$. Observed minus predicted gives $24-21.6=2.4$.",
    },
    drills: [
      {
        question: "A table uses time first and distance second. Which row records 14 meters at 3 seconds?",
        hint: "Place the input on the left.",
        answer: "$(3,14)$",
        solution: "Time is 3 and distance is 14.",
        choices: ["$(14,3)$", "$(3,14)$", "$(3,3)$", "$(14,14)$"],
      },
      {
        question: "Fit a line to $(0,4),(1,6),(2,8)$. Enter the slope.",
        hint: "Use y1~mx1+b and read m.",
        answer: 2,
        solution: "Each increase of 1 in the input adds 2 to the output.",
      },
      {
        question: "Fit a quadratic to $(0,1),(1,3),(2,9),(3,19)$. Enter the coefficient of the squared term.",
        hint: "Try y1~ax1^2+bx1+c and check the fitted rule.",
        answer: 2,
        solution: "The rule $y=2x^2+1$ fits every row.",
      },
      {
        question: "Fit $y=ab^x$ to $(0,2),(1,6),(2,18)$. Which value is b?",
        hint: "Use y1~ab^x1. Compare successive ratios.",
        answer: "3",
        solution: "Both ratios are 3. The starting value is 2.",
        choices: ["2", "6", "3", "18"],
      },
      {
        question: "The fitted line is $y=1.5x+4$. What does it predict at $x=7$?",
        hint: "Substitute the new input into the fitted rule.",
        answer: 14.5,
        solution: "The prediction is $1.5(7)+4=14.5$.",
      },
    ],
  },
  {
    slug: "desmos-equivalent-expressions",
    title: "Check equivalent expressions",
    skillCode: null,
    leadVideo: { title: "Check equivalent expressions · Jelly SAT Prep · 5:03", url: "https://www.youtube.com/watch?v=ILPzAy56PIQ&t=303s" },
    relatedVideoSkills: ["ALG.EQUIVALENT_EXPRESSIONS", "ALG.EXPRESSIONS"],
    related: ["equivalent-expressions", "rational-functions", "evaluating-expressions"],
    intro: "Two rules may draw what looks like one line. A single allowed input where their outputs disagree rules out a match. To establish equality for every allowed input, follow the graph with algebra.",
    sections: [
      {
        title: "Compare both rules",
        text: "Enter $f(x)=(x^2-4)/(x-2)$ and $g(x)=x+2$ on separate rows. Use parentheses around the numerator and denominator. Toggle the colored icons. The two lines may appear identical. The diagram marks the missing point explicitly.",
        diagram: "compareDomains",
      },
      {
        title: "Check the original domain",
        text: "Type $f(2)$ and $g(2)$ in new rows. The first expression divides by zero, while the second gives 4. The first rule simplifies to $x+2$ for $x\\ne2$. The two functions have different domains, even though they agree wherever both are defined.",
      },
      {
        title: "Look for a counterexample",
        text: "For two proposed rules with a common domain, test simple inputs such as 0, 1 and a negative number. One different output is enough to reject a candidate. A few equal outputs cannot prove an identity. Different rules can agree at a few points or look alike at one zoom level.",
      },
      {
        title: "When algebra is faster",
        text: "For a short product, distribute directly. To compare exponentials, rewrite both with a common base. When simplifying a fraction, list forbidden inputs before canceling and carry those restrictions into the final answer.",
      },
    ],
    example: {
      title: "Reject a tempting square",
      question: "Is $(x+3)^2$ always equal to $x^2+9$?",
      steps: [
        "At zero both expressions give 9. Try 1 instead. The outputs are 16 and 10, so the claim fails.",
        "Expanding explains the difference. The square is $x^2+6x+9$. The proposed rule drops the middle term.",
      ],
    },
    moreExamples: [
      {
        title: "Prove a match for every input",
        question: "Are $4^{x+1}$ and $4\\cdot2^{2x}$ equal for every real x?",
        steps: [
          "Graph both rules or test an input to predict the answer.",
          "Use exponent laws. First $4^{x+1}=4\\cdot4^x$. Since $4=2^2$, this is $4\\cdot2^{2x}$ for every real x.",
        ],
      },
    ],
    pitfall: "Canceling a factor cannot put a missing input back into the original domain. A hole can be smaller than one screen pixel.",
    lesson: {
      quick: {
        question: "How many allowed inputs with different outputs are enough to disprove an identity?",
        choices: [
          { text: "None", feedback: "You need evidence of disagreement." },
          { text: "One", correct: true, feedback: "An identity must work at every allowed input." },
          { text: "Exactly two", feedback: "One counterexample is enough." },
          { text: "All of them", feedback: "You can stop at the first mismatch." },
        ],
      },
      review: [
        {
          question: "Which input is forbidden in $1/(x-4)$?",
          choices: [
            { text: "4", correct: true, feedback: "The denominator would be zero." },
            { text: "$-4$", feedback: "The denominator would be negative eight." },
            { text: "0", feedback: "The denominator would be negative four." },
            { text: "1", feedback: "The denominator would be negative three." },
          ],
        },
        {
          question: "Which expression equals $2(x+3)$?",
          choices: [
            { text: "$2x+3$", feedback: "Multiply the constant as well." },
            { text: "$x+6$", feedback: "The x term also needs a factor of 2." },
            { text: "$2x+6$", correct: true, feedback: "Distribute 2 to both terms." },
            { text: "$5x$", feedback: "The terms inside the parentheses are unlike." },
          ],
        },
        {
          question: "Two curves seem to overlap. How can you prove that the rules agree on their shared domain?",
          choices: [
            { text: "Zoom in once", feedback: "A closer picture still has limited resolution." },
            { text: "Test zero", feedback: "One match says nothing about other inputs." },
            { text: "Test ten values", feedback: "A finite sample can miss disagreements." },
            { text: "Simplify using valid identities", correct: true, feedback: "Use algebra and preserve the original restrictions." },
          ],
        },
      ],
      takeaways: ["One mismatch on a shared input disproves equality.", "Keep all excluded inputs.", "Use algebra for a proof."],
    },
    check: {
      question: "Compare $(x^2-x-6)/(x-3)$ with $x+2$. Which point is missing from the first graph?",
      solution: "Factor the numerator as $(x-3)(x+2)$. The original rule excludes 3, so the missing point is $(3,5)$.",
    },
    drills: [
      {
        question: "At $x=2$, by how much does $(x+1)^2$ exceed $x^2+1$?",
        hint: "Evaluate both rules at 2 and subtract.",
        answer: 4,
        solution: "The outputs are 9 and 5. Their difference is 4.",
      },
      {
        question: "Which expression equals $(x-2)(x+3)$ for all x?",
        hint: "Compare graphs and then distribute.",
        answer: "$x^2+x-6$",
        solution: "Combine $3x-2x=x$.",
        choices: ["$x^2-6$", "$x^2-x-6$", "$x^2+x-6$", "$x^2+x+6$"],
      },
      {
        question: "What input is missing from the graph of $(x^2-25)/(x-5)$?",
        hint: "Check the denominator before canceling.",
        answer: 5,
        solution: "At 5 the original denominator is zero. The line has a hole at $(5,10)$.",
      },
      {
        question: "Find k so $8^x=2^{kx}$ for all real x.",
        hint: "Rewrite 8 as a power of 2.",
        answer: 3,
        solution: "Since $8=2^3$, raising both sides to x gives $2^{3x}$.",
      },
      {
        question: "What proves $(x+2)^2-(x-2)^2=8x$ for every real x?",
        hint: "Look for an argument valid at every input.",
        answer: "Expand both squares and subtract",
        solution: "The squared terms and constants cancel, leaving $4x-(-4x)=8x$.",
        choices: ["Compare at 0", "Expand both squares and subtract", "Check two graph points", "Compare only the constant terms"],
      },
    ],
  },
];
