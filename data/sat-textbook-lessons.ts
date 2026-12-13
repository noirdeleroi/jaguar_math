import type { Chapter } from "./sat-textbook";

export const algebraLessons: Chapter[] = [
  {
    slug: "comparing-linear-models",
    skillCode: "ALG.SYSTEMS_CONTEXT",
    relatedVideoSkills: ["FUNC.COMPARE"],
    title: "Comparing rates and break-even points",
    skill: "Systems of two linear equations in two variables",
    intro:
      "A smaller starting cost can come with a larger rate per use. A break-even point tells you where the two total costs meet and when each plan makes sense.",
    sections: [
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
      question:
        "Plan A costs 12 dollars plus 7 dollars per visit. Plan B costs 35 dollars plus 3 dollars per visit. Starting at how many whole visits is B cheaper?",
      steps: [
        "Set $12+7v=35+3v$. Solving $4v=23$ gives a crossing at $v=5.75$.",
        "At 5 visits the plans cost 47 and 50 dollars. At 6 visits they cost 54 and 53 dollars.",
        "B grows by 4 fewer dollars per visit. It is cheaper from 6 visits onward.",
      ],
    },
    pitfall:
      "Distinguish the input at break-even from the shared dollar amount. Substitute back when the question asks for the total.",
    check: {
      question:
        "Two lines model costs $18+2h$ and $6+5h$ dollars. At how many hours are the costs equal, and what is that cost?",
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
