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
    title: "Estimating answers and checking bounds",
    skillCode: "NUM.ESTIMATION",
    related: ["classifying-real-numbers", "scientific-notation", "decimal-operations"],
    intro: "Estimate a calculation quickly and use upper or lower bounds when you need a definite yes or no.",
    sections: [
      {
        title: "How close do you need to be?",
        text: "Three tickets cost 4.80 dollars each. Rounding down to 4 gives a total below the true cost. Rounding up to 5 gives a total above it. Together these bounds trap the true cost between 12 and 15 dollars. Switch the direction of rounding to see which budget questions each bound can answer.",
        diagram: "roundingBounds",
      },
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
      title: "Decide without exact multiplication",
      question: "Can 16 dollars cover the three tickets before tax?",
      steps: [
        "Use the upper price of 5 dollars because you want to show you have enough.",
        "Even at that price, three tickets cost only $3\\times5=15$ dollars.",
        "The real price is lower, so 16 dollars is enough. The exact total of 14.40 confirms the decision.",
      ],
    },
    moreExamples: [{
      title: "Tighten a loose bound",
      question: "Can 17 notebooks costing 2.89 dollars each fit a 50-dollar budget before tax?",
      steps: [
        "Rounding to 3 gives a ceiling of 51 dollars, too loose to decide.",
        "Round up to 2.90 instead. The ceiling is $17(2.90)=49.30$, so the budget covers them.",
      ],
    }],
    pitfall: "Rounding to the nearest value can move either way. Pick a direction when you need a guarantee.",
    lesson: {
      quick: {
        question: "Which whole-dollar price gives an upper bound for a ticket costing 4.80 dollars?",
        choices: [
          { text: "$5$", correct: true, feedback: "Five is above the ticket price, so it gives a safe ceiling." },
          { text: "$4$", feedback: "Four underestimates the price." },
          { text: "$3$", feedback: "Three is even lower than the whole-dollar part of the price." },
          { text: "$0$", feedback: "A zero price would underestimate the cost." },
        ],
      },
      review: [
        {
          question: "Which number is closest to $398\\div19.8$?",
          choices: [
            { text: "$2$", feedback: "Try dividing 400 by 20." },
            { text: "$200$", feedback: "That would be close for a divisor of 2." },
            { text: "$20$", correct: true, feedback: "Use $400\\div20=20$. Both changes are small." },
            { text: "$40$", feedback: "That would fit a divisor near 10." },
          ],
        },
        {
          question: "A total lies between 12 and 15 dollars. Which budget definitely covers it?",
          choices: [
            { text: "$11$", feedback: "Even the lower bound exceeds 11." },
            { text: "$13$", feedback: "The total could be 14." },
            { text: "$14$", feedback: "The total could be 14.50." },
            { text: "$16$", correct: true, feedback: "Sixteen covers even the upper bound." },
          ],
        },
        {
          question: "Each of 4 pens costs more than 2 dollars. What must be true of the total?",
          choices: [
            { text: "Exactly 8 dollars", feedback: "Exactly 8 would mean an average of 2 per pen." },
            { text: "More than 8 dollars", correct: true, feedback: "Four prices each above 2 sum to more than $4\\times2=8$." },
            { text: "Less than 8 dollars", feedback: "Every price exceeds the lower estimate." },
            { text: "More than 12 dollars", feedback: "Four pens at 2.10 each would cost only 8.40." },
          ],
        },
      ],
      takeaways: [
        "Use easy nearby numbers for a rough estimate.",
        "An upper bound below your budget proves you can afford the purchase. A lower bound above it rules it out.",
        "If your budget lies between the bounds, use closer numbers or calculate exactly.",
      ],
    },
    check: {
      question: "Is $49.8(6.02)$ greater than 250?",
      solution: "Both factors exceed 49 and 6 respectively. Their product exceeds $49(6)=294$, so yes.",
    },
  },
  {
    slug: "classifying-real-numbers",
    title: "Comparing rational and irrational numbers",
    skillCode: "NUM.REAL_NUMBERS",
    related: ["number-forms", "estimation-and-bounds"],
    intro: "Classify real numbers by their exact values and compare square roots without relying on a rounded calculator display.",
    sections: [
      {
        title: "How far along the line is a root?",
        text: "The square root of 5 is the nonnegative number whose square is 5. Because $2^2=4$ and $3^2=9$, it lies between 2 and 3. Zoom in by squaring 2.2 and 2.3. Their squares, 4.84 and 5.29, put $\\sqrt5$ inside a much shorter interval.",
        diagram: "rootBounds",
      },
      {
        title: "Test for a ratio of integers",
        text: "A rational number can be written as a ratio of integers with a nonzero denominator. Its decimal ends or eventually repeats. Let $x=0.272727\\ldots$ with 27 repeating. Multiplying by 100 shifts one full block. In $100x-x$, the repeating tails cancel, so $99x=27$ and $x=3/11$.",
      },
      {
        title: "Order roots without rounding",
        text: "Squaring preserves order for nonnegative numbers. Compare a positive square root with a positive decimal by squaring both. For negative numbers, the one with larger magnitude sits farther left.",
      },
    ],
    example: {
      title: "Recognize a perfect square",
      question: "Which of $\\sqrt{16}$ and $\\sqrt{17}$ is rational?",
      steps: [
        "The square of 4 is 16, so $\\sqrt{16}=4=4/1$. It is rational.",
        "The integer 17 lies between the consecutive squares 16 and 25. It is not a perfect square.",
        "The square root of a positive integer is rational only when the integer is a perfect square. So $\\sqrt{17}$ is irrational.",
      ],
    },
    moreExamples: [{
      title: "Compare close positive values",
      question: "Which is larger, $\\sqrt{7}$ or $2.65$?",
      steps: [
        "Both are positive. Compare 7 with $2.65^2=7.0225$.",
        "The decimal is larger. It equals $53/20$, while the square root of the nonsquare integer 7 is irrational.",
      ],
    }],
    pitfall: "A long calculator display gives too few digits to prove that a decimal never repeats.",
    lesson: {
      quick: {
        question: "Between which consecutive integers is $\\sqrt{10}$?",
        choices: [
          { text: "2 and 3", feedback: "The larger square here is 9, still below 10." },
          { text: "3 and 4", correct: true, feedback: "Nine and 16 surround 10, so their roots surround $\\sqrt{10}$." },
          { text: "4 and 5", feedback: "Even $4^2$ exceeds 10." },
          { text: "9 and 10", feedback: "Compare the squares of the proposed endpoints with 10." },
        ],
      },
      review: [
        {
          question: "Which square root is rational?",
          choices: [
            { text: "$\\sqrt{3}$", feedback: "Three lies strictly between 1 and 4." },
            { text: "$\\sqrt{8}$", feedback: "Eight is close to 9 but is not a perfect square." },
            { text: "$\\sqrt{12}$", feedback: "Twelve lies between the squares of 3 and 4." },
            { text: "$\\sqrt{25}$", correct: true, feedback: "Five times five equals 25, so this root is the integer 5." },
          ],
        },
        {
          question: "The digits 27 repeat forever in $0.272727\\ldots$. What kind of number is this?",
          choices: [
            { text: "An integer", feedback: "It is between zero and one." },
            { text: "An irrational number", feedback: "An endless repeating block can be written as a fraction." },
            { text: "A rational number", correct: true, feedback: "The repeating block gives the exact fraction $27/99$." },
            { text: "A negative number", feedback: "The value is greater than zero." },
          ],
        },
        {
          question: "Which is the smallest number?",
          choices: [
            { text: "$-3$", correct: true, feedback: "Negative three lies farthest to the left." },
            { text: "$-2$", feedback: "There is another option one unit farther left." },
            { text: "$0$", feedback: "Negative numbers lie to the left of zero." },
            { text: "$2$", feedback: "Positive two is the largest option." },
          ],
        },
      ],
      takeaways: [
        "A rational number is a ratio of integers with a nonzero denominator. Its decimal ends or eventually repeats.",
        "For a nonnegative integer, check whether it is a perfect square before classifying its root.",
        "For two nonnegative values, comparing their squares preserves their order.",
      ],
    },
    check: {
      question: "Classify $\\sqrt{49}/2$ and place it between consecutive integers.",
      solution: "It equals $7/2=3.5$, a rational number between 3 and 4.",
    },
  },
  {
    slug: "function-notation",
    title: "Understanding inputs, outputs, and function notation",
    skillCode: "FUNC.CONCEPT",
    related: ["function-inputs", "piecewise-rules", "linear-functions"],
    intro: "Read a function like a set of instructions. Follow an input through the steps and decide whether a rule assigns exactly one answer to each input.",
    sections: [
      {
        title: "What happens inside the parentheses?",
        text: "Imagine a machine that doubles a number and adds 1. We can name the machine $f$ and write its rule as $f(x)=2x+1$. The expression $f(3)$ tells you to put 3 into that machine. Switch the input below. Which parts of the calculation stay the same?",
        diagram: "functionMachine",
      },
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
      title: "Run a rule backward",
      question: "If $f(x)=2x+1$, which input gives an output of 11?",
      steps: [
        "The output is known. Write $2x+1=11$ and work backward through the two steps.",
        "Undo the addition first. Subtract 1 from both sides to get $2x=10$.",
        "Divide by 2 to get $x=5$. Running the rule forward confirms $f(5)=11$.",
      ],
    },
    moreExamples: [{
      title: "Different inputs, equal outputs",
      question: "For $f(x)=x^2-2x$, how does $f(4)$ compare with $f(-2)$?",
      steps: [
        "Compute $f(4)=16-8=8$. For the other input, $f(-2)=4+4=8$.",
        "Both inputs produce 8. Each input still has exactly one output, so this is consistent with a function.",
      ],
    }],
    pitfall: "In $f(x+1)$ the change happens before evaluation. In $f(x)+1$ it happens afterward.",
    lesson: {
      quick: {
        question: "If $f(x)=2x+1$, what is $f(4)$?",
        choices: [
          { text: "$5$", feedback: "Double the input before adding 1." },
          { text: "$9$", correct: true, feedback: "Twice 4 is 8. Adding 1 gives 9." },
          { text: "$8$", feedback: "That is the doubling step. Add 1 to finish." },
          { text: "$10$", feedback: "That doubles $4+1$. Follow the rule in order." },
        ],
      },
      review: [
        {
          question: "In $g(6)=13$, which number is the input?",
          choices: [
            { text: "$13$", feedback: "Thirteen is what came out." },
            { text: "$7$", feedback: "The difference does not tell you what went in." },
            { text: "$19$", feedback: "There is no need to combine the numbers. Look inside the parentheses." },
            { text: "$6$", correct: true, feedback: "The 6 inside the parentheses is the value sent into $g$." },
          ],
        },
        {
          question: "Which two assignments would break the function rule?",
          choices: [
            { text: "$1\\to2$ and $1\\to3$", correct: true, feedback: "The same input 1 has two different outputs." },
            { text: "$1\\to2$ and $3\\to2$", feedback: "Sharing an output is allowed. Check the inputs." },
            { text: "$1\\to1$ and $2\\to2$", feedback: "An input can return itself." },
            { text: "$2\\to4$ and $3\\to6$", feedback: "Each input has just one output here." },
          ],
        },
        {
          question: "For $h(x)=x^2$, what is $h(-3)$?",
          choices: [
            { text: "$-9$", feedback: "The entire negative input is squared." },
            { text: "$-6$", feedback: "Squaring uses two identical factors." },
            { text: "$9$", correct: true, feedback: "Substitute the whole input. $(-3)(-3)=9$." },
            { text: "$6$", feedback: "Doubling the magnitude differs from squaring it." },
          ],
        },
      ],
      takeaways: [
        "In $f(a)$, the input is $a$ and the whole expression names the output.",
        "Replace every copy of the input variable with the same value or group.",
        "One input cannot lead to two different outputs in a function.",
      ],
    },
    check: {
      question: "If $g(x)=3x-1$, find $g(a+2)$.",
      solution: "Substitute the whole input. This gives $3(a+2)-1=3a+5$.",
    },
  },
];

export const linearLessons: Chapter[] = [
  {
    slug: "linear-word-problems",
    title: "Writing a linear equation from a story",
    skill: "Linear equations in one variable",
    skillCode: "ALG.LINEAR_EQ_CONTEXT",
    related: ["linear-functions", "comparing-linear-models", "linear-equations-one-variable"],
    intro: "Turn a starting amount, a steady change and a goal into an equation. Solve it and check what the answer means in the story.",
    sections: [
      {
        title: "What happens once and what repeats?",
        text: "You already have 5 dollars saved. Every week you put aside another 2 dollars. The first 5 dollars count once, while the 2-dollar deposits repeat. After $w$ weeks the total is $5+2w$. Switch the number of weeks and count the new deposits.",
        diagram: "savings",
      },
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
      title: "Reach a savings goal",
      question: "How many weeks will it take to save 13 dollars in total?",
      steps: [
        "Let $w$ be the number of weekly deposits. The total has to reach 13, so write $5+2w=13$.",
        "Remove the 5 dollars already saved. The deposits must cover $13-5=8$ dollars.",
        "At 2 dollars per week, $w=8/2=4$ weeks. Check that $5+2(4)=13$.",
      ],
    },
    moreExamples: [{
      title: "Track a decreasing amount",
      question: "A tank starts with 92 liters and drains at 3.5 liters each minute. When will 29 liters remain?",
      steps: [
        "The amount is $92-3.5t$. Set it equal to 29. The total drained must be $92-29=63$ liters.",
        "Divide $63/3.5=18$ minutes. At that time the tank still contains 29 liters.",
      ],
    }],
    pitfall: "A target amount remaining differs from the amount removed. Label both before dividing.",
    lesson: {
      quick: {
        question: "You start with 5 dollars and save 2 each week. Which expression gives the total after $w$ weeks?",
        choices: [
          { text: "$5w+2$", feedback: "That repeats the starting amount every week." },
          { text: "$7w$", feedback: "The original 5 dollars are counted once." },
          { text: "$5+2w$", correct: true, feedback: "Each week adds 2 to the original 5." },
          { text: "$5-2w$", feedback: "Saving raises the total. A minus sign models spending." },
        ],
      },
      review: [
        {
          question: "Water drains from a tank at 4 liters per minute. What is the signed rate in liters per minute?",
          choices: [
            { text: "$-4$", correct: true, feedback: "Four liters leave each minute, so the volume changes by $-4$." },
            { text: "$4$", feedback: "A positive rate would fill the tank." },
            { text: "$0$", feedback: "Zero would keep the volume constant." },
            { text: "$-1$", feedback: "One is the length of the time step. Four liters leave in that step." },
          ],
        },
        {
          question: "A tank starts with 20 liters and has 8 left. How many liters drained?",
          choices: [
            { text: "$8$", feedback: "Eight is the amount remaining." },
            { text: "$20$", feedback: "Twenty is the original amount." },
            { text: "$28$", feedback: "The remaining water was part of the original 20." },
            { text: "$12$", correct: true, feedback: "Subtract the amount left. $20-8=12$ liters drained." },
          ],
        },
        {
          question: "If $3+2v=11$, how many visits does $v$ represent?",
          choices: [
            { text: "$8$", feedback: "Eight is what remains after the fee. Each visit costs 2." },
            { text: "$4$", correct: true, feedback: "Remove the fee of 3 and divide 8 by 2 to get 4 visits." },
            { text: "$7$", feedback: "Subtract the fee before dividing." },
            { text: "$5.5$", feedback: "The total includes the one-time fee. Remove it before dividing." },
          ],
        },
      ],
      takeaways: [
        "Define the unknown and its units before writing the equation.",
        "Use starting amount plus signed rate times the number of units. Set that expression equal to the target.",
        "Check the result in the story. Time, capacity or whole items may limit possible answers.",
      ],
    },
    check: {
      question: "A gym charges 15 dollars to join and 8 per visit. How many visits cost 71 dollars in total?",
      solution: "Subtract the joining fee to get 56 dollars for visits. Dividing by 8 gives 7 visits.",
    },
  },
  {
    slug: "compound-inequalities",
    title: "Compound inequalities and interval notation",
    skill: "Linear inequalities in one or two variables",
    skillCode: "ALG.COMPOUND_INEQUALITIES",
    related: ["linear-inequalities", "absolute-value-distance"],
    intro: "Combine two conditions on a number line, then write the result with brackets, parentheses and interval notation.",
    sections: [
      {
        title: "Does a number need to pass both tests?",
        text: "Suppose you need $x>2$ and $x\\le5$. The number 4 passes both tests. The number 1 passes only the second. Switch “and” to “or” with the same tests. Every real number now passes at least one of them, even outside the overlap.",
        diagram: "intervals",
      },
      {
        title: "When the overlap is empty",
        text: "Try $x<1$ and $x\\ge4$. A point cannot lie to the left of 1 and also at or beyond 4. These two tests have no overlap, so the solution is the empty set $\\varnothing$.",
      },
      {
        title: "Combine alternatives joined by “or”",
        text: "Keep every value satisfying either condition. For $x<1$ or $x\\ge4$, shade two rays. The gap contains the numbers that satisfy neither condition. The symbol $\\cup$ joins intervals in a union. Write these rays as $(-\\infty,1)\\cup[4,\\infty)$.",
      },
    ],
    example: {
      title: "Translate a double inequality",
      question: "Write $2<x\\le5$ in interval notation. Does 5 belong?",
      steps: [
        "Two is excluded because $2<x$ is strict. Start the interval with a parenthesis.",
        "Five is allowed because $x\\le5$ includes equality. End with a square bracket.",
        "The interval is $(2,5]$. Substituting 5 gives $2<5\\le5$, so the right endpoint belongs.",
      ],
    },
    moreExamples: [{
      title: "Divide a chain by a negative",
      question: "Solve $-3\\le 5-2x<9$.",
      steps: [
        "Subtract 5 across the chain to get $-8\\le-2x<4$.",
        "Dividing by $-2$ reverses both signs. Write $4\\ge x>-2$ in increasing order as $(-2,4]$.",
      ],
    }],
    pitfall: "Reversing both signs also changes which endpoint comes first. Test each boundary in the original inequality.",
    lesson: {
      quick: {
        question: "Which number satisfies both $x>2$ and $x\\le5$?",
        choices: [
          { text: "$1$", feedback: "One fails the lower limit." },
          { text: "$2$", feedback: "Two is excluded by the strict comparison." },
          { text: "$6$", feedback: "Six is above the upper limit." },
          { text: "$4$", correct: true, feedback: "Four is above 2 and no greater than 5." },
        ],
      },
      review: [
        {
          question: "Which interval includes 3 and excludes 7?",
          choices: [
            { text: "$(3,7)$", feedback: "Both ends here are open." },
            { text: "$[3,7)$", correct: true, feedback: "The bracket includes 3 and the parenthesis excludes 7." },
            { text: "$(3,7]$", feedback: "This includes only the right endpoint of the two." },
            { text: "$[3,7]$", feedback: "Both endpoints would be included." },
          ],
        },
        {
          question: "Which number satisfies $x<0$ or $x>5$?",
          choices: [
            { text: "$0$", feedback: "Zero is on an excluded boundary." },
            { text: "$3$", feedback: "Three is in the gap between the two rays." },
            { text: "$6$", correct: true, feedback: "Six passes the second test. One passing test is enough for “or.”" },
            { text: "$5$", feedback: "The upper ray starts strictly above 5." },
          ],
        },
        {
          question: "What happens to both comparison signs when you divide a chain by $-2$?",
          choices: [
            { text: "Both reverse", correct: true, feedback: "A negative divisor reverses the order for each pair." },
            { text: "Both stay the same", feedback: "Only positive divisors preserve both directions." },
            { text: "Only the first reverses", feedback: "The second comparison is divided by the same negative value." },
            { text: "Only the second reverses", feedback: "The first comparison also has a negative divisor." },
          ],
        },
      ],
      takeaways: [
        "“And” keeps the overlap. “Or” keeps any number that passes at least one test.",
        "A bracket includes an endpoint. A parenthesis excludes it. Always use parentheses at infinity.",
        "When dividing a chain by a negative, reverse both signs and put the endpoints back in increasing order.",
      ],
    },
    check: {
      question: "Write the solution of $x+1<0$ or $2x\\ge6$ in interval notation.",
      solution: "The rays are $x<-1$ and $x\\ge3$, giving $(-\\infty,-1)\\cup[3,\\infty)$.",
    },
  },
  {
    slug: "matching-tables-and-graphs",
    title: "Matching a story, table, graph, and equation",
    skill: "Linear functions",
    skillCode: "FUNC.MULTIPLE_REPRESENTATIONS",
    related: ["linear-functions", "linear-equations-two-variables", "linear-word-problems"],
    intro: "Match a story to a table, equation and graph by checking the starting amount and how much changes at each step.",
    sections: [
      {
        title: "One reading, four ways to see it",
        text: "A tank starts with 1 liter and fills at 1 liter per minute. The rule is $V=1+t$. Each row in the table gives a time and a volume. Switch rows to locate the same pair on the line. The time tells you how far to move right and the volume tells you how high to go.",
        diagram: "tableGraph",
      },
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
      title: "Find a missing row",
      question: "For the tank with $V=1+t$, what row belongs at 4 minutes?",
      steps: [
        "Read $t=4$ from the time column. Use it as the input in the rule.",
        "The volume is $V=1+4=5$ liters.",
        "Write $(4,5)$ in time–volume order. On the graph, move right 4 and up 5 to check the point.",
      ],
    },
    moreExamples: [{
      title: "Recover a rule from two readings",
      question: "A tank holds 14 liters after 2 minutes and 26 after 5. It fills at a constant rate. Which line describes it?",
      steps: [
        "The rate is $(26-14)/(5-2)=4$ liters per minute. Go back two minutes from 14 to find 6 liters at time zero.",
        "The equation is $V=6+4t$. Its graph starts at $(0,6)$ and contains both given points.",
      ],
    }],
    pitfall: "The first row may occur after the process starts. Look for the input zero before reading an intercept.",
    lesson: {
      quick: {
        question: "A table lists time first and volume second. Which point shows 2 minutes and 3 liters?",
        choices: [
          { text: "$(2,3)$", correct: true, feedback: "The time goes first, then the volume." },
          { text: "$(3,2)$", feedback: "These coordinates reverse the column order." },
          { text: "$(2,2)$", feedback: "The second coordinate must show 3 liters." },
          { text: "$(0,3)$", feedback: "This point shows the volume at the start." },
        ],
      },
      review: [
        {
          question: "For $V=1+t$, what is the starting volume in liters?",
          choices: [
            { text: "$0$", feedback: "The starting time is zero. Substitute it to find the volume." },
            { text: "$2$", feedback: "This is the volume after one minute." },
            { text: "$1$", correct: true, feedback: "At $t=0$, the volume is $1+0=1$." },
            { text: "$3$", feedback: "This is the reading at two minutes." },
          ],
        },
        {
          question: "Volume rises from 4 to 10 liters in 3 minutes. What is the rate in liters per minute?",
          choices: [
            { text: "$6$", feedback: "Six is the total change. Divide by the elapsed time." },
            { text: "$3$", feedback: "Three is the number of minutes." },
            { text: "$10$", feedback: "Ten is the final volume." },
            { text: "$2$", correct: true, feedback: "Divide the 6-liter rise by 3 minutes." },
          ],
        },
        {
          question: "Which rule matches the rows $(0,2)$ and $(1,5)$?",
          choices: [
            { text: "$y=2x+3$", feedback: "At zero this gives 3, but the first row gives 2." },
            { text: "$y=3x+2$", correct: true, feedback: "Start at 2 and rise by 3 in one step. Both rows fit." },
            { text: "$y=5x+2$", feedback: "This would reach 7 at input 1." },
            { text: "$y=3x$", feedback: "The rise is correct. The starting value must be 2." },
          ],
        },
      ],
      takeaways: [
        "Label the inputs and outputs with units. Keep that order in every table row and graph point.",
        "Check a linear model using its rate and its value at input zero.",
        "Use an additional row to verify that the equation and graph describe the same data.",
      ],
    },
    check: {
      question: "A line passes through $(1,7)$ and $(3,11)$. What table row belongs at zero?",
      solution: "The rate is 2 per input. Step back from 7 to get the row $(0,5)$.",
    },
  },
  {
    slug: "average-rate-of-change",
    title: "Average rate of change over an interval",
    skill: "Linear functions",
    skillCode: "FUNC.RATE_CHANGE",
    related: ["linear-functions", "building-linear-models", "nonlinear-functions"],
    intro: "Measure how fast a quantity changes across an interval, even when its graph bends.",
    sections: [
      {
        title: "How steep is the trip between two points?",
        text: "On the curve $f(x)=x^2$, a step from 0 to 1 raises the output by 1. A step from 1 to 2 raises it by 3. Join the endpoints of each interval with a straight line, called a secant. Its slope gives the average rate over that interval.",
        diagram: "secantRate",
      },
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
      title: "Use a longer interval",
      question: "What is the average rate of change of $f(x)=x^2$ from 1 to 3?",
      steps: [
        "Find the two heights. They are $f(1)=1$ and $f(3)=9$.",
        "The rise is $9-1=8$. The horizontal run is $3-1=2$.",
        "Divide rise by run. The average rate is $8/2=4$ output units per input unit.",
      ],
    },
    moreExamples: [{
      title: "Track a ball across its peak",
      question: "A ball’s height is $h(t)=12t-2t^2$ meters. Find its average rate of change from 1 to 4 seconds.",
      steps: [
        "The heights are $h(1)=10$ and $h(4)=16$. The net change is 6 meters over 3 seconds.",
        "Divide to get 2 meters per second. The ball reaches a peak during the interval, so its speed varies along the way.",
      ],
    }],
    pitfall: "Divide by elapsed time. The ending time alone works only when timing starts at zero.",
    lesson: {
      quick: {
        question: "An output rises by 8 while the input rises by 2. What is the average rate?",
        choices: [
          { text: "$8$", feedback: "Eight is the total change. Spread it over two input units." },
          { text: "$4$", correct: true, feedback: "Divide 8 by 2 to get 4 per input unit." },
          { text: "$16$", feedback: "The question asks for change per unit, so divide." },
          { text: "$1/4$", feedback: "Put the output change on top." },
        ],
      },
      review: [
        {
          question: "A timer reads 3 seconds at the start and 8 at the end. What is the elapsed time?",
          choices: [
            { text: "8 seconds", feedback: "The timer was already at 3 when the interval began." },
            { text: "11 seconds", feedback: "Find the difference between the readings." },
            { text: "3 seconds", feedback: "That is the starting reading." },
            { text: "5 seconds", correct: true, feedback: "Subtract the starting time from the ending time. $8-3=5$." },
          ],
        },
        {
          question: "The height starts and ends at 6 meters over a 4-second interval. What is its average rate of change in meters per second?",
          choices: [
            { text: "$0$", correct: true, feedback: "The net change is zero. Dividing it by 4 still gives zero." },
            { text: "$6$", feedback: "Six is a height. Find the difference in heights." },
            { text: "$1.5$", feedback: "That uses the final height alone as the numerator." },
            { text: "$4$", feedback: "Four is the time interval." },
          ],
        },
        {
          question: "Which unit describes the rate of change of height in meters with respect to time in seconds?",
          choices: [
            { text: "Meters", feedback: "Meters measure the height alone." },
            { text: "Seconds per meter", feedback: "This reverses the order. Time goes in the denominator." },
            { text: "Meters per second", correct: true, feedback: "The height change is divided by the elapsed time." },
            { text: "Square meters", feedback: "Area uses square meters. Here we divide a length by time." },
          ],
        },
      ],
      takeaways: [
        "Use the same endpoint order in the numerator and denominator.",
        "For $a<b$, the rate is $[f(b)-f(a)]/(b-a)$.",
        "Equal endpoint heights give a zero average rate even if the graph rises and falls between them.",
      ],
    },
    check: {
      question: "Find the average rate of change of $x^2$ from $-2$ to 3.",
      solution: "The outputs are 4 and 9. Their difference is 5 over an input change of 5, giving 1.",
    },
  },
  {
    slug: "comparing-functions",
    title: "Comparing functions given in different forms",
    skill: "Linear functions",
    skillCode: "FUNC.COMPARE",
    related: ["average-rate-of-change", "comparing-linear-models", "matching-tables-and-graphs"],
    intro: "Compare starting values, rates and outputs when one linear function comes from a table and another comes from an equation.",
    sections: [
      {
        title: "Can a slower plant start taller?",
        text: "Plant A has height $A(t)=4+t$ centimeters after $t$ weeks. Plant B grows steadily. Its table shows 2 cm at week 0 and 6 cm at week 2. A starts taller, but B grows faster. Switch weeks to see when their order changes.",
        diagram: "compareRates",
      },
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
      title: "Find the faster grower",
      question: "Which plant is taller after three weeks?",
      steps: [
        "Plant B adds $6-2=4$ cm over 2 weeks. That is 2 cm per week, giving $B(t)=2+2t$.",
        "At week 3, plant A measures $4+3=7$ cm. Plant B measures $2+2(3)=8$ cm.",
        "B is taller by 1 cm. Its extra centimeter of growth each week has overcome A’s initial lead.",
      ],
    },
    moreExamples: [{
      title: "Compare two price plans",
      question: "Plan A costs $A(n)=12+3n$ dollars. Linear plan B costs 18 dollars at 2 visits and 26 at 4. Which is cheaper at 5 visits?",
      steps: [
        "Plan B rises by 8 over 2 visits, so its rate is 4. Its starting cost is $18-2(4)=10$.",
        "At 5 visits, A costs 27 and B costs 30. A saves 3 dollars even though it starts higher.",
      ],
    }],
    pitfall: "A larger output at one input says little about the rate. Compare changes over equal intervals.",
    lesson: {
      quick: {
        question: "A plant goes from 2 to 6 cm in two weeks. How many centimeters does it grow per week at a steady rate?",
        choices: [
          { text: "$6$", feedback: "Six is its new height." },
          { text: "$4$", feedback: "Four is the total gain over two weeks." },
          { text: "$2$", correct: true, feedback: "Four centimeters divided by two weeks gives 2 cm per week." },
          { text: "$3$", feedback: "Subtract the starting height before dividing." },
        ],
      },
      review: [
        {
          question: "What is the starting value of $A(t)=4+t$?",
          choices: [
            { text: "$4$", correct: true, feedback: "At the start, $t=0$. Only 4 remains." },
            { text: "$1$", feedback: "One is the growth rate." },
            { text: "$0$", feedback: "Zero is the starting time. Find the height at that time." },
            { text: "$5$", feedback: "Five is the height one week later." },
          ],
        },
        {
          question: "A grows 1 cm per week and B grows 2 cm per week. Which grows faster?",
          choices: [
            { text: "A", feedback: "Compare the amount added each week." },
            { text: "B", correct: true, feedback: "B adds twice as much in the same time." },
            { text: "They grow equally fast", feedback: "The weekly increases differ by 1 cm." },
            { text: "We need starting heights", feedback: "The two rates already tell us how fast the plants grow." },
          ],
        },
        {
          question: "At week 2, A and B both measure 6 cm. What does this tell you?",
          choices: [
            { text: "They started equally tall", feedback: "Equal heights later do not tell us the starting heights." },
            { text: "Their rates are equal", feedback: "Different rates can produce a tie at one time." },
            { text: "A is taller at week 2", feedback: "Each height is exactly 6 cm." },
            { text: "Their graphs meet at $(2,6)$", correct: true, feedback: "Both functions give output 6 at input 2." },
          ],
        },
      ],
      takeaways: [
        "Use the row at input zero to compare starting values.",
        "Divide the table’s output change by its input change before comparing slopes.",
        "To compare actual amounts, evaluate both functions at the same input.",
      ],
    },
    check: {
      question: "For the price plans $A(n)=12+3n$ and $B(n)=10+4n$, when do the costs match?",
      solution: "Solve $12+3n=10+4n$. At 2 visits each costs 18 dollars.",
    },
  },
  {
    slug: "building-linear-models",
    title: "Building a linear model from measurements",
    skill: "Linear functions",
    skillCode: "FUNC.LINEAR_MODELING",
    related: ["average-rate-of-change", "comparing-functions", "linear-word-problems"],
    intro: "Turn two measurements into a linear equation, make a prediction and decide when the prediction stops making sense.",
    sections: [
      {
        title: "Can you fill in a missing reading?",
        text: "A tank fills at a steady rate. At minute 1 it holds 3 liters, and at minute 3 it holds 7 liters. A straight line models the equal amounts added in equal times. Compare the two measured points with the predicted point halfway between them.",
        diagram: "linearPrediction",
      },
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
      title: "Recover the starting amount",
      question: "How much water was in the tank at minute zero?",
      steps: [
        "The tank gains $7-3=4$ liters over $3-1=2$ minutes. That is 2 liters per minute.",
        "Step back one minute from the 3-liter reading. Subtract 2 liters to get an initial volume of 1 liter.",
        "The rule $V(t)=1+2t$ gives 3 liters at minute 1 and 7 at minute 3. Both measurements fit.",
      ],
    },
    moreExamples: [{
      title: "Model a shrinking candle",
      question: "A candle measures 17 cm after 2 hours and 11 cm after 5 hours. Model its height while it burns steadily.",
      steps: [
        "The slope is $(11-17)/(5-2)=-2$ cm per hour. Use $17=-2(2)+b$ to get $b=21$.",
        "The model is $h=21-2t$. It predicts zero height at 10.5 hours, so predictions beyond that point lose physical meaning.",
      ],
    }],
    pitfall: "A steady decrease needs a negative slope even when both measured heights are positive.",
    lesson: {
      quick: {
        question: "A tank holds 3 liters at minute 1 and 7 liters at minute 3. At a steady rate, how many liters are in it at minute 2?",
        choices: [
          { text: "$4$", feedback: "Four is the total gain over both minutes." },
          { text: "$5$", correct: true, feedback: "Minute 2 is halfway in time, so take the height halfway between 3 and 7." },
          { text: "$6$", feedback: "That would add 3 liters and then only 1." },
          { text: "$7$", feedback: "Seven is the reading at minute 3." },
        ],
      },
      review: [
        {
          question: "A candle loses 2 cm per hour. What is the slope of height versus time?",
          choices: [
            { text: "$2$", feedback: "The height falls, so the slope must be negative." },
            { text: "$0$", feedback: "Zero slope would mean no change." },
            { text: "$-2$", correct: true, feedback: "Every hour the height changes by negative 2 cm." },
            { text: "$-1$", feedback: "One is the time step. The change in height is two centimeters downward." },
          ],
        },
        {
          question: "A line has slope 2 and passes through $(1,5)$. What is its vertical intercept value?",
          choices: [
            { text: "$5$", feedback: "Five is the reading at input 1." },
            { text: "$2$", feedback: "Two is the slope." },
            { text: "$7$", feedback: "That steps forward to input 2." },
            { text: "$3$", correct: true, feedback: "Step back one input unit and subtract 2 from 5." },
          ],
        },
        {
          question: "A candle model predicts a height of $-1$ cm. What is the best conclusion?",
          choices: [
            { text: "The model has gone past its useful time range", correct: true, feedback: "A candle cannot have negative height. Stop the model when the height reaches zero." },
            { text: "The candle is growing", feedback: "A negative prediction alone gives no evidence of growth." },
            { text: "Its height is exactly 1 cm", feedback: "Taking the absolute value would invent a new prediction." },
            { text: "Every earlier reading was wrong", feedback: "A model can fit earlier data and still fail later." },
          ],
        },
      ],
      takeaways: [
        "Use two different input values to find the slope.",
        "Substitute one measured pair into $y=mx+b$ to solve for $b$. Check the other pair.",
        "A prediction beyond the measurements depends on the rate staying steady and the situation allowing the result.",
      ],
    },
    check: {
      question: "The candle model is $h=21-2t$, with time in hours and height in centimeters. When will it reach 8 cm?",
      solution: "Solve $8=21-2t$ to get $t=6.5$ hours. This lies inside the model’s physical range.",
    },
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
