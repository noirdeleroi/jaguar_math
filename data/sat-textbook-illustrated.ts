import type { Chapter } from "./sat-textbook.ts";

export const linearEquations: Chapter = {
  slug: "linear-equations-one-variable", skill: "Linear equations in one variable", title: "Linear equations in one variable",
  skillCode: "ALG.LINEAR_EQ_1VAR",
  relatedVideoSkills: ["ALG.LINEAR_EQ_CONTEXT"],
  intro: "Learn how to undo operations to find an unknown number, then recognize when an equation has no solution or infinitely many.",
  sections: [
    {
      title: "Keep the two sides equal",
      text: "Imagine a sealed bag and three counters balancing seven counters. The bag holds $x$ counters, so $x+3=7$. Take three counters off each pan. The pans still balance because you removed the same weight from both. What must be in the bag?",
      diagram: "balance",
    },
    {
      title: "What if both sides contain x?",
      text: "A linear equation has the variable only to the first power after you simplify. Open parentheses and combine like terms on each side. Then subtract the same variable term from both sides to collect the unknowns together. If you see fractions, you can first multiply every term on both sides by a common denominator.",
    },
    {
      title: "When the variable disappears",
      text: "Start with $2(x+3)=2x+6$. Expanding gives $2x+6=2x+6$. Subtract $2x$ and you get $6=6$. That statement is always true, so every real number works. Change the right side to $2x+7$ and the same steps give $6=7$. No number can make that true.",
    },
  ],
  example: {
    title: "Undo two operations",
    question: "Solve $2x+3=11$.",
    steps: [
      "The expression doubles $x$ and then adds $3$. Undo the addition first by subtracting $3$ from both sides. That leaves $2x=8$.",
      "Two equal groups have a total of $8$. Divide both sides by $2$ to get $x=4$.",
      "Check in the original equation. $2(4)+3=11$, so the sides match.",
    ],
  },
  moreExamples: [{
    title: "Collect the variable terms",
    question: "Solve $3(x-2)+5=2x+9$.",
    steps: [
      "Each of the three groups contains $x-2$. Expand the left side to get $3x-6+5=2x+9$, or $3x-1=2x+9$.",
      "Subtract $2x$ from both sides. One copy of $x$ remains on the left, so $x-1=9$.",
      "Add $1$ to both sides to get $x=10$. Substitution gives $3(8)+5=29$ on the left and $2(10)+9=29$ on the right.",
    ],
  }],
  pitfall: "In $3(x-2)$, the $3$ multiplies both terms. Writing $3x-2$ removes only two counters in total. Three groups each lose two, so you need $3x-6$.",
  lesson: {
    quick: {
      question: "Which step isolates $x$ in $x+5=12$?",
      choices: [
        { text: "Add 5 to both sides", feedback: "That would leave $x+10$ on the left. Choose the operation that cancels $+5$." },
        { text: "Subtract 5 from both sides", correct: true, feedback: "The $+5$ and $-5$ cancel. Both sides lose the same amount, leaving $x=7$." },
        { text: "Divide both sides by 5", feedback: "Division undoes multiplication. Here the $5$ is added to $x$." },
        { text: "Subtract 5 only on the left", feedback: "The left side would get smaller while the right side stayed the same. Keep the pans balanced." },
      ],
    },
    review: [
      {
        question: "Three identical bags hold $18$ counters in total. If $3x=18$, how many are in each bag?",
        choices: [
          { text: "$3$", feedback: "Three is the number of bags. Split the total equally among them." },
          { text: "$15$", feedback: "Subtracting three would remove three counters. The three bags share all 18 counters equally." },
          { text: "$6$", correct: true, feedback: "Divide the total by the number of bags. $18\\div3=6$." },
          { text: "$54$", feedback: "That would be three bags of 18 each. Here 18 is the total for all three." },
        ],
      },
      {
        question: "Which expression equals $2(x+4)$ for every $x$?",
        choices: [
          { text: "$2x+8$", correct: true, feedback: "Two copies of $x+4$ give two copies of $x$ and two copies of $4$." },
          { text: "$2x+4$", feedback: "The $4$ is inside the parentheses, so it also gets doubled." },
          { text: "$x+8$", feedback: "You doubled the $4$. Remember to double the $x$ as well." },
          { text: "$6x$", feedback: "The $4$ represents four units, not four more copies of $x$. Try $x=0$ to compare." },
        ],
      },
      {
        question: "Subtracting $x$ from both sides of $x+2=x+2$ gives $2=2$. Which values work?",
        choices: [
          { text: "Only $0$", feedback: "Subtracting $x$ cancels matching terms. It does not tell you that $x$ was zero." },
          { text: "Only $2$", feedback: "The $2$ is a constant on both sides. Try substituting $3$ for $x$." },
          { text: "No values", feedback: "No solution would give a false statement. Is $2=2$ false?" },
          { text: "Every real number", correct: true, feedback: "Both sides are identical, so any real number keeps them equal." },
        ],
      },
    ],
    takeaways: [
      "Undo operations on both sides. Divide only by a nonzero number.",
      "After simplifying, $ax=b$ has one solution, $x=b/a$, if $a\\ne0$.",
      "If all variable terms cancel, a true statement means every real number works. A false one means none do.",
    ],
  },
  check: { question: "How many solutions does $4(x+3)=4x+9$ have?", solution: "None. Expanding gives $4x+12=4x+9$. Subtract $4x$ from both sides and you get $12=9$, which is impossible." },
};

export const percentages: Chapter = {
  slug: "percentages", skill: "Percentages", title: "Percentages",
  skillCode: "NUM.PERCENT",
  relatedVideoSkills: ["NUM.FRACTIONS"],
  intro: "Find a percentage of a quantity, work out a sale price and explain why two price changes can use different starting amounts.",
  sections: [
    {
      title: "What counts as the whole?",
      text: "Percent means “per hundred.” The whole amount is $100\\%$, even when it has fewer than 100 items. For a jacket that costs 80 dollars, each quarter of the price is $25\\%$ because $25/100=1/4$. Split the price into four equal parts to see what a $25\\%$ discount removes.",
      diagram: "percentBar",
    },
    {
      title: "Go straight to the new amount",
      text: "If you save $25\\%$, you pay $100\\%-25\\%=75\\%$ of the price. That gives a shortcut. Multiply by $0.75$ for a $25\\%$ decrease or by $1.25$ for a $25\\%$ increase. To go backward from the new price, divide by the same multiplier.",
    },
    {
      title: "Measure the change from the start",
      text: "A club grows from 40 to 50 members. The gain is 10, and the starting group had 40 members. The relative increase is $10/40=0.25$, or $25\\%$. Going back from 50 to 40 loses the same 10 members, but now the drop is $10/50=20\\%$.",
    },
    {
      title: "Percent or percentage points?",
      text: "If the share of students cycling to school rises from $20\\%$ to $30\\%$, the difference is 10 percentage points. Compared with the starting share, the gain is half as large as that share. That makes it a $50\\%$ increase.",
    },
  ],
  example: {
    title: "Find the part and the remainder",
    question: "A jacket costs 80 dollars. How much do you pay after a $25\\%$ discount?",
    steps: [
      "The original price is the whole, so $100\\%$ represents 80 dollars.",
      "One quarter of the price is $80\\div4=20$ dollars. This is what you save.",
      "The other three quarters cost $80-20=60$ dollars. Check that the savings and the payment add up to 80.",
    ],
  },
  moreExamples: [{
    title: "Follow two price changes",
    question: "An 80-dollar ticket goes up by $25\\%$, then down by $20\\%$. What is the final price?",
    steps: [
      "The increase adds a quarter of 80. The new price is $80(1.25)=100$ dollars.",
      "The discount now applies to 100 dollars. Keep $80\\%$ of that amount to get $100(0.80)=80$ dollars.",
      "Both changes were 20 dollars. The rates were different because the starting prices were different.",
    ],
  }],
  pitfall: "A $10\\%$ rise followed by a $10\\%$ fall leaves you slightly below the start. Starting at 100, you gain 10 and then lose 11 because the discount applies to 110.",
  lesson: {
    quick: {
      question: "A book costs 40 dollars before a $25\\%$ discount. How much do you save?",
      choices: [
        { text: "25 dollars", feedback: "A $25\\%$ discount would save 25 dollars on a 100-dollar book. This book costs 40." },
        { text: "30 dollars", feedback: "That is the price after the discount. What was taken off?" },
        { text: "10 dollars", correct: true, feedback: "A quarter of 40 is 10. You save 10 dollars and pay 30." },
        { text: "4 dollars", feedback: "Four dollars is one tenth of 40. For a quarter, split 40 into four equal parts." },
      ],
    },
    review: [
      {
        question: "A store takes $20\\%$ off a price. Which multiplier gives the amount you pay?",
        choices: [
          { text: "$0.80$", correct: true, feedback: "You keep $100\\%-20\\%=80\\%$ of the original price, so multiply by $0.80$." },
          { text: "$0.20$", feedback: "This gives the amount saved. Find the share of the price still to pay." },
          { text: "$1.20$", feedback: "A multiplier above 1 would raise the price. A discount makes it smaller." },
          { text: "$0.02$", feedback: "This represents only $2\\%$ of the original price. How much remains after a $20\\%$ discount?" },
        ],
      },
      {
        question: "A team grows from 10 to 12 players. Which fraction gives the relative increase?",
        choices: [
          { text: "$2/12$", feedback: "Twelve is the final team size. Compare the two new players with the starting team." },
          { text: "$12/10$", feedback: "This compares the entire new team with the original team. Use just the gain on top." },
          { text: "$10/12$", feedback: "This is the share of the new team made up of original players. Start with the change in team size." },
          { text: "$2/10$", correct: true, feedback: "Two players joined the original ten. The team grew by $2/10=20\\%$." },
        ],
      },
      {
        question: "The share of votes for a song rises from $40\\%$ to $50\\%$. How many percentage points did it gain?",
        choices: [
          { text: "$25$", feedback: "That is the relative increase in percent. For percentage points, subtract the two percentages directly." },
          { text: "$10$", correct: true, feedback: "The gap is $50-40=10$ percentage points." },
          { text: "$50$", feedback: "That is the final share. How far above 40 is it?" },
          { text: "$90$", feedback: "Adding the two shares gives 90. Find the distance between them instead." },
        ],
      },
    ],
    takeaways: [
      "Identify the whole first. To find $p\\%$ of it, multiply by $p/100$.",
      "For a rise use $1+p/100$. For a drop use $1-p/100$. Multiply consecutive factors in order.",
      "Divide the change by the original amount to find the relative change. Multiply by 100 to express it as a percent.",
    ],
  },
  check: { question: "An item costs 63 dollars after a $30\\%$ discount. What was the original price?", solution: "The sale price is $70\\%$ of the original. Solve $0.70x=63$ by dividing by $0.70$. The original price was 90 dollars." },
};

export const rightTriangles: Chapter = {
  slug: "right-triangles-and-trigonometry", skill: "Right triangles and trigonometry", title: "Right triangles and trigonometry",
  skillCode: "TRIG.RIGHT_TRIANGLE",
  relatedVideoSkills: ["GEO.PYTHAGOREAN", "TRIG.SPECIAL_TRIANGLES"],
  intro: "Label the sides of a right triangle from either acute angle, then use those labels to find sine, cosine and tangent.",
  sections: [
    {
      title: "Start at the angle",
      text: "Find the little square marking $90^\\circ$. The side across from it is the hypotenuse, the longest side. Now stand at angle $A$. The leg across the triangle from you is opposite. The leg touching your angle is adjacent. Switch to $B$ and watch what changes.",
      diagram: "rightTriangle",
    },
    {
      title: "Why the ratios stay the same",
      text: "Imagine enlarging a right triangle on a screen. Its sides double from $3,4,5$ to $6,8,10$, but its angles stay the same. The ratio $3/5$ becomes $6/10$, which is still $0.6$. All right triangles with the same acute angle are similar, so each side ratio depends only on that angle.",
      table: {
        caption: "Choose the ratio that uses your two sides",
        headers: ["Ratio", "Numerator", "Denominator"],
        rows: [["Sine", "Opposite", "Hypotenuse"], ["Cosine", "Adjacent", "Hypotenuse"], ["Tangent", "Opposite", "Adjacent"]],
      },
    },
    {
      title: "Find a missing length",
      text: "If you know two lengths, use the Pythagorean theorem. The legs $a$ and $b$ and the hypotenuse $c$ satisfy $a^2+b^2=c^2$. Add the squares to find the hypotenuse squared. To find a leg squared, subtract the other leg’s square from the hypotenuse squared. Take the positive square root for a length.",
    },
    {
      title: "Two special triangles",
      text: "The acute angles add to $90^\\circ$. If both are $45^\\circ$, the legs are equal and the side lengths follow $1:1:\\sqrt{2}$. For angles of $30^\\circ$, $60^\\circ$ and $90^\\circ$, the sides opposite those angles follow $1:\\sqrt{3}:2$. The short leg is half the hypotenuse.",
    },
  ],
  example: {
    title: "Read the three ratios",
    question: "For angle $A$, the opposite leg is $3$, the adjacent leg is $4$ and the hypotenuse is $5$. What are the three ratios?",
    steps: [
      "Sine compares the opposite leg to the hypotenuse. So $\\sin A=3/5$.",
      "Cosine compares the adjacent leg to the hypotenuse. So $\\cos A=4/5$.",
      "Tangent compares the opposite leg to the adjacent leg. So $\\tan A=3/4$. Think of a ramp that rises 3 units for a run of 4.",
    ],
  },
  moreExamples: [{
    title: "Lean a ladder against a wall",
    question: "A 13-foot ladder reaches 12 feet up a vertical wall. Find the sine and cosine of the angle $\\theta$ between the ladder and the level ground.",
    steps: [
      "The wall and ground meet at a right angle. The ladder is the hypotenuse. The 12-foot height is opposite the angle at the foot of the ladder.",
      "Call the distance along the ground $b$. Then $b^2=13^2-12^2=25$, so $b=5$ feet.",
      "Use the height for sine and the ground distance for cosine. This gives $\\sin\\theta=12/13$ and $\\cos\\theta=5/13$.",
    ],
  }],
  pitfall: "Two sides touch the angle you choose. Cross out the hypotenuse before you label the adjacent leg. Otherwise you might accidentally put the hypotenuse in the denominator of tangent.",
  lesson: {
    quick: {
      question: "At angle $A$, the opposite leg is $3$, the adjacent leg is $4$ and the hypotenuse is $5$. Which fraction gives $\\sin A$?",
      choices: [
        { text: "$4/5$", feedback: "That uses the adjacent leg on top, which gives cosine. For sine, look across from $A$." },
        { text: "$3/4$", feedback: "This compares the two legs, which gives tangent. Sine uses the hypotenuse below the fraction bar." },
        { text: "$5/3$", feedback: "You found the right two sides. Put the longest side in the denominator." },
        { text: "$3/5$", correct: true, feedback: "Sine is opposite over hypotenuse. The side across from $A$ measures 3 and the longest side measures 5." },
      ],
    },
    review: [
      {
        question: "Which side is always the hypotenuse?",
        choices: [
          { text: "The shortest side", feedback: "The shortest side faces the smallest angle. Look for the largest angle instead." },
          { text: "The side across from the right angle", correct: true, feedback: "The $90^\\circ$ angle is the largest, and the side opposite it is the longest." },
          { text: "The side along the bottom", feedback: "Rotating the drawing changes which side is at the bottom. Find the right-angle marker." },
          { text: "A side touching the right angle", feedback: "The two sides that form the square corner are the legs. Look across from that corner." },
        ],
      },
      {
        question: "A ramp rises 3 meters over a horizontal run of 4 meters. What is the tangent of its angle with the ground?",
        choices: [
          { text: "$4/3$", feedback: "That is run over rise. Start with the vertical distance across from the ground angle." },
          { text: "$3/5$", feedback: "Five is the ramp length. Tangent uses only the two legs." },
          { text: "$3/4$", correct: true, feedback: "The rise is opposite the angle and the run is adjacent. Tangent is rise divided by run." },
          { text: "$4/5$", feedback: "That is adjacent over hypotenuse, the cosine. For tangent, compare the two legs." },
        ],
      },
      {
        question: "You switch from one acute angle to the other in the same right triangle. What happens?",
        choices: [
          { text: "The legs swap roles", correct: true, feedback: "The leg that was across from you now touches your angle. The hypotenuse still faces the right angle." },
          { text: "The hypotenuse changes", feedback: "The right angle has stayed in place, so its opposite side stays the same." },
          { text: "All the labels stay the same", feedback: "Look at the leg touching your first angle. Does it touch the other acute angle?" },
          { text: "The side lengths change", feedback: "You are looking at the same triangle from another corner. The measurements stay fixed." },
        ],
      },
    ],
    takeaways: [
      "The hypotenuse faces the right angle. Label the legs from the acute angle you are using.",
      "Remember SOH CAH TOA. Sine uses opposite over hypotenuse, cosine uses adjacent over hypotenuse and tangent uses opposite over adjacent.",
      "Use $a^2+b^2=c^2$ for a missing side, with $c$ as the hypotenuse.",
    ],
  },
  check: { question: "A $30^\\circ$–$60^\\circ$–$90^\\circ$ triangle has hypotenuse $18$. Find the leg opposite $60^\\circ$.", solution: "The hypotenuse is twice the short leg, so the short leg is $9$. The side opposite $60^\\circ$ is $\\sqrt{3}$ times as long, or $9\\sqrt{3}$." },
};
