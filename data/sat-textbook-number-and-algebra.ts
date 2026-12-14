import type { Chapter } from "./sat-textbook";

export const numberLessons: Chapter[] = [
  {
    slug: "signed-integers",
    skillCode: "NUM.INTEGER_OPS",
    title: "Adding, subtracting, and multiplying signed numbers",
    related: ["signed-arithmetic", "absolute-value-distance"],
    intro: "Use a number line to decide which way to move when adding or subtracting, then predict the sign of a product or quotient.",
    sections: [
      {
        title: "Where do you start, and which way do you move?",
        text: "The first number gives your starting point. Adding a positive number moves you right. Adding a negative number moves you left. Subtraction undoes a move, so subtracting a negative moves you right. Start at $-1$ and compare adding $-3$ with subtracting $-3$.",
        diagram: "integerLine",
      },
      {
        title: "Why two negative factors give a positive product",
        text: "Three losses of 2 points change a score by $3(-2)=-6$. Undo all three losses and the change becomes $+6$. In symbols, $(-3)(-2)$ is the opposite of $3(-2)$. Each negative factor reverses the direction of a nonzero product.",
      },
      {
        title: "Predict the sign first",
        text: "Two factors with matching signs give a positive product. Opposite signs give a negative product. For more factors, pair up the negatives. An unpaired negative makes the product negative, unless a factor is zero.",
      },
      {
        title: "Check division with multiplication",
        text: "To evaluate $-12\\div3$, ask which number times 3 gives $-12$. Since $(-4)(3)=-12$, the quotient is $-4$. Division follows the same sign rule as multiplication. The divisor must be nonzero.",
      },
    ],
    example: {
      title: "Cross zero",
      question: "A temperature starts at $-2^\\circ$ and rises by $5^\\circ$. Where does it end?",
      steps: [
        "Start two marks to the left of zero. A rise means move right.",
        "Use two of the five steps to reach zero. That leaves three more steps.",
        "You end at $3^\\circ$, so $-2+5=3$.",
      ],
    },
    moreExamples: [{
      title: "Track several changes",
      question: "An elevator starts on level $-3$, descends two levels three times, then rises five levels. Where does it stop?",
      steps: [
        "Each descent changes the level by $-2$. Three descents together give $3(-2)=-6$.",
        "Start at $-3$ and move six levels down. That puts the elevator at $-9$.",
        "Rise five levels to reach $-9+5=-4$. As a check, six down and five up is one level below the start.",
      ],
    }],
    pitfall: "The two minus signs in $-2+(-3)$ belong to the two numbers. Both moves go left, giving $-5$. In $-2-(-3)$ you undo a leftward move, so the result is $1$.",
    lesson: {
      quick: {
        question: "Start at $-2$ and add $-3$. Where do you land?",
        choices: [
          { text: "$-5$", correct: true, feedback: "Move three steps left from $-2$, through $-3$ and $-4$ to $-5$." },
          { text: "$1$", feedback: "That moves three steps right. Adding a negative moves left." },
          { text: "$5$", feedback: "The distance from zero is five, but the endpoint is left of zero." },
          { text: "$-1$", feedback: "That is only one step right. Start at $-2$ and count three steps left." },
        ],
      },
      review: [
        {
          question: "Which expression has the same value as $4-(-2)$?",
          choices: [
            { text: "$4-2$", feedback: "This removes a positive 2. The original removes a negative 2." },
            { text: "$-4+2$", feedback: "The starting point stays at positive 4. Only the move changes direction." },
            { text: "$4+2$", correct: true, feedback: "Subtracting a negative reverses a leftward move, so you go right two steps." },
            { text: "$-4-2$", feedback: "Keep the starting 4 positive and reverse the move of $-2$." },
          ],
        },
        {
          question: "What is $(-2)(-4)$?",
          choices: [
            { text: "$-8$", feedback: "The magnitudes are right. A second negative reverses the sign again." },
            { text: "$6$", feedback: "That adds the magnitudes. Multiply 2 and 4." },
            { text: "$-6$", feedback: "That is the sum of the two negatives. The adjacent parentheses mean multiplication." },
            { text: "$8$", correct: true, feedback: "The factors have matching signs and $2\\times4=8$." },
          ],
        },
        {
          question: "What is $-15\\div3$?",
          choices: [
            { text: "$5$", feedback: "Multiplying positive 5 by 3 would give positive 15. You need negative 15." },
            { text: "$-5$", correct: true, feedback: "The signs differ, and $(-5)(3)=-15$." },
            { text: "$-12$", feedback: "That adds 3 to $-15$. Division splits the amount into equal groups." },
            { text: "$-45$", feedback: "That multiplies by 3. Find the number that gives $-15$ when multiplied by 3." },
          ],
        },
      ],
      takeaways: [
        "Adding moves in the direction of the number you add.",
        "Subtract by adding the opposite. In symbols, $a-b=a+(-b)$.",
        "For two nonzero numbers, matching signs give a positive product or quotient. Different signs give a negative one.",
      ],
    },
    check: {
      question: "Evaluate $-12/3-(-7)$.",
      solution: "Divide first to get $-4$. Subtracting $-7$ moves you seven steps right from $-4$, so the answer is $3$.",
    },
  },
  {
    slug: "fractions-and-mixed-numbers",
    skillCode: "NUM.FRACTIONS",
    title: "Calculating with fractions and mixed numbers",
    related: ["number-forms", "decimal-operations"],
    intro: "Add and subtract fractions by matching the sizes of the pieces, turn mixed numbers into fractions, and divide by counting portions.",
    sections: [
      {
        title: "Give every piece the same size",
        text: "Imagine two identical chocolate bars. You have half of one and a third of the other. A half is larger than a third, so counting them as two equal pieces would lose information. Cut each whole bar into sixths. The amounts stay the same, and now every piece has the same size.",
        diagram: "fractionStrips",
      },
      {
        title: "Turn whole numbers into pieces",
        text: "In $2\\tfrac14$, the 2 counts whole cups and the fraction counts one extra quarter cup. Each whole cup contains four quarters. Count $2\\times4+1=9$ quarters in total. The mixed number becomes $9/4$.",
      },
      {
        title: "Multiply to find part of a part",
        text: "To find half of $3/4$, cut each quarter into two eighths and take one half of each of the three pieces. You have $3/8$. This is why $\\tfrac12\\times\\tfrac34=\\tfrac38$. Multiply the numerators together and the denominators together.",
      },
      {
        title: "Divide to count portions",
        text: "How many half cups fit into 3 cups? Each cup makes two portions, so there are $3\\times2=6$. More generally, dividing by a nonzero fraction is multiplying by its reciprocal. The reciprocal turns the portion size into 1, so the result counts portions.",
      },
    ],
    example: {
      title: "Add halves and thirds",
      question: "How much chocolate is $1/2+1/3$ of a bar?",
      steps: [
        "A common denominator is 6 because 2 and 3 both divide 6.",
        "Split each half into three pieces, giving $1/2=3/6$. Split each third into two pieces, giving $1/3=2/6$.",
        "Count the sixths. Three plus two makes five, so the total is $5/6$ of a bar. One more sixth would fill the bar.",
      ],
    },
    moreExamples: [{
      title: "Divide a mixed number",
      question: "You have $2\\tfrac14$ cups of flour. Each batch of muffins needs $3/4$ cup. How many batches can you make?",
      steps: [
        "Convert the flour to quarters. Two whole cups and one extra quarter make $9/4$ cups.",
        "Each batch uses three quarters. Nine quarters fill three groups of three, so you can make three batches.",
        "The reciprocal gives the same count. $\\tfrac94\\div\\tfrac34=\\tfrac94\\times\\tfrac43=3$. Check by multiplying $3\\times\\tfrac34=\\tfrac94$.",
      ],
    }],
    pitfall: "For $1/4+1/4$, adding the denominators would give $2/8$, just one quarter again. You have two quarter-sized pieces, so the sum is $2/4=1/2$.",
    lesson: {
      quick: {
        question: "How many sixths equal one half?",
        choices: [
          { text: "$2$", feedback: "Two sixths make one third. Split six equal pieces into two groups." },
          { text: "$3$", correct: true, feedback: "Half of six pieces is three pieces, so $1/2=3/6$." },
          { text: "$4$", feedback: "Four sixths is more than half. Look for two equal groups." },
          { text: "$6$", feedback: "Six sixths make a whole. You only need half the pieces." },
        ],
      },
      review: [
        {
          question: "What is $5/8-2/8$?",
          choices: [
            { text: "$3/16$", feedback: "Both fractions already count eighths. The pieces stay the same size." },
            { text: "$7/8$", feedback: "That adds two eighths. Take two away from five." },
            { text: "$3/6$", feedback: "Subtract the number of pieces only. Cutting away pieces does not change their size." },
            { text: "$3/8$", correct: true, feedback: "Five eighths with two eighths removed leaves three eighths." },
          ],
        },
        {
          question: "Which fraction equals $1\\tfrac23$?",
          choices: [
            { text: "$3/3$", feedback: "That represents just the whole. Include the two extra thirds." },
            { text: "$2/3$", feedback: "This counts only the fractional part. One whole contributes three more thirds." },
            { text: "$5/3$", correct: true, feedback: "The whole gives three thirds and the extra two bring the total to five." },
            { text: "$4/3$", feedback: "Four thirds give one whole plus one third. There are two extra thirds here." },
          ],
        },
        {
          question: "How many quarter cups fit into two full cups?",
          choices: [
            { text: "$8$", correct: true, feedback: "Each cup holds four quarter cups. Two cups hold $2\\times4=8$." },
            { text: "$4$", feedback: "Four quarters fill one cup. There are two cups to fill." },
            { text: "$2$", feedback: "That counts the whole cups. Each one makes several smaller portions." },
            { text: "$1/2$", feedback: "This finds a quarter of two cups. The question asks how many quarter cups fit." },
          ],
        },
      ],
      takeaways: [
        "For addition and subtraction, rename both fractions with a common denominator and combine the numerators.",
        "Convert a mixed number by counting all the pieces in the wholes, then adding the extra pieces.",
        "Multiply across for products. For division, multiply by the reciprocal of the nonzero divisor.",
      ],
    },
    check: {
      question: "What is $1\\tfrac12-\\tfrac23$?",
      solution: "Write the mixed number as $3/2$. In sixths the difference is $9/6-4/6=5/6$.",
    },
  },
  {
    slug: "decimal-operations",
    skillCode: "NUM.DECIMALS",
    title: "Decimal operations and place value",
    related: ["number-forms", "scientific-notation", "estimation-and-bounds"],
    intro: "Use place value to line up decimals, regroup for subtraction, and decide where the decimal point belongs in a product or quotient.",
    sections: [
      {
        title: "Trade one tenth for ten hundredths",
        text: "Think of $3.4$ dollars as 3 dollars and 4 dimes. A dime is worth 10 cents, so trading one dime for 10 pennies leaves the total unchanged. In decimal language, $3.40$ is 3 ones and 4 tenths, or 3 ones, 3 tenths and 10 hundredths.",
        diagram: "decimalTrade",
      },
      {
        title: "Line up the units",
        text: "When adding or subtracting, put the decimal points in one column. That lines up ones with ones, tenths with tenths and hundredths with hundredths. For example, $1.2+0.03$ is $1.20+0.03=1.23$. The three hundredths go in the last column.",
      },
      {
        title: "Multiply the place values",
        text: "Three tenths times four hundredths is twelve thousandths because $10\\times100=1{,}000$. In symbols, $0.3\\times0.04=12/1000=0.012$. Counting the decimal places in both factors tells you the number of places to use in the product before dropping trailing zeros.",
      },
      {
        title: "Divide in matching units",
        text: "Two lengths have the same ratio whether you measure them in meters or centimeters. Multiply both numbers by the same power of 10 until the divisor is a whole number. This changes the units while preserving the number of pieces that fit.",
      },
    ],
    example: {
      title: "Make change",
      question: "You have 3.40 dollars and spend 1.27 dollars. How much remains?",
      steps: [
        "Line up $3.40$ and $1.27$. The top number has zero hundredths, so trade one of its four tenths for ten hundredths.",
        "Subtract by place. Ten hundredths minus seven leaves three hundredths. Three tenths minus two leaves one tenth.",
        "Three ones minus one leaves two ones. The result is $2.13$ dollars. Check by adding $2.13+1.27=3.40$.",
      ],
    },
    moreExamples: [{
      title: "Cut equal strips",
      question: "A ribbon is 4.8 meters long. How many 0.16-meter strips fit?",
      steps: [
        "Estimate first. Strips of 0.2 meters would give 24 pieces. Shorter strips should give more.",
        "Convert both lengths to centimeters by multiplying by 100. The ribbon is 480 centimeters long and each strip measures 16 centimeters.",
        "Divide $480\\div16=30$. Check in meters. The 30 strips use $30(0.16)=4.8$ meters.",
      ],
    }],
    pitfall: "In $4.8\\div0.16$, changing only $0.16$ to $16$ makes every strip 100 times longer. Scale the total length by the same factor.",
    lesson: {
      quick: {
        question: "Which amount is exactly the same as $2.7$?",
        choices: [
          { text: "$2.07$", feedback: "That places 7 in the hundredths column. The original 7 represents tenths." },
          { text: "$2.17$", feedback: "That gives one tenth and seven hundredths. Keep the 7 in the tenths place." },
          { text: "$2.70$", correct: true, feedback: "The final zero adds zero hundredths, so the value stays the same." },
          { text: "$27$", feedback: "Moving the decimal point one place right multiplies the value by 10." },
        ],
      },
      review: [
        {
          question: "What is $0.5+0.02$?",
          choices: [
            { text: "$0.7$", feedback: "This adds two tenths. The second number is two hundredths." },
            { text: "$0.52$", correct: true, feedback: "Five tenths equal 50 hundredths. Adding two gives 52 hundredths." },
            { text: "$0.07$", feedback: "This treats the 5 as hundredths. Write $0.5$ as $0.50$." },
            { text: "$0.502$", feedback: "This adds two thousandths. Put the 2 in the second place after the point." },
          ],
        },
        {
          question: "What is $0.2\\times0.3$?",
          choices: [
            { text: "$0.06$", correct: true, feedback: "Two tenths times three tenths gives six hundredths." },
            { text: "$0.6$", feedback: "This is six tenths. Both factors are tenths, so multiply the denominators as well." },
            { text: "$6$", feedback: "The digits multiply to 6. Both numbers are less than 1, so check the size of the result." },
            { text: "$0.006$", feedback: "That is six thousandths. The two factors have two decimal places in total." },
          ],
        },
        {
          question: "Which division gives the same answer as $1.2\\div0.3$?",
          choices: [
            { text: "$12\\div0.3$", feedback: "You multiplied only the first number by 10. Scale the second one too." },
            { text: "$1.2\\div3$", feedback: "The divisor grew tenfold. The first number needs the same change." },
            { text: "$3\\div12$", feedback: "This reverses the order. Keep the total amount first." },
            { text: "$12\\div3$", correct: true, feedback: "Multiplying both numbers by 10 converts them to tenths. Three tenths fit into twelve tenths four times." },
          ],
        },
      ],
      takeaways: [
        "A trailing zero after the last decimal digit leaves the value unchanged.",
        "Align decimal points to add or subtract. For a product, count the decimal places across both factors.",
        "Scale both parts of a division by the same power of 10 to keep the quotient unchanged.",
      ],
    },
    check: {
      question: "Calculate $2.5(0.06)+0.4$.",
      solution: "Multiply first. The digits give $25\\times6=150$, with three decimal places in total. Add $0.150+0.400=0.550$, or $0.55$.",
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
