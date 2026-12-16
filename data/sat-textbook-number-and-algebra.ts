import { numberSets } from "./number-skills-practice.ts";
import type { Chapter } from "./sat-textbook";

export const numberLessons: Chapter[] = [
  {
    slug: "signed-integers",
    foundationSets: numberSets["signed-integers"],
    supplementaryVideos: [{ title: "Multiplying and dividing integers · Math with Mr. J", url: "https://www.youtube.com/watch?v=2CCyaCIudrc" }],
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
      {
        title: "Separate the change from the final value",
        text: "A diver starts 7 meters below the surface and finishes 2 meters below it. The final position is $-2$ meters. The change is final minus initial, $-2-(-7)=5$ meters. A positive change can still leave you below zero.",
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
    foundationSets: numberSets["fractions-and-mixed-numbers"],
    supplementaryVideos: [{ title: "Calculating with mixed numbers · Math with Mr. J", url: "https://www.youtube.com/watch?v=DynaLyMWfGc" }],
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
      {
        title: "Borrow one whole when subtracting",
        text: "For $3\\tfrac14-1\\tfrac34$, one quarter is too small to take away three quarters. Trade one whole for four quarters and write $3\\tfrac14=2\\tfrac54$. Now subtract the wholes and the quarters separately. The result is $1\\tfrac24=1\\tfrac12$.",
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
    foundationSets: numberSets["decimal-operations"],
    supplementaryVideos: [{ title: "Dividing a decimal by a decimal · Math with Mr. J", url: "https://www.youtube.com/watch?v=mgbkFWbgDek" }],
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
      {
        title: "Check the size before placing the point",
        text: "Multiplying a positive number by $0.5$ halves it. Dividing by $0.5$ counts halves, so the result doubles. For example, $8(0.5)=4$ and $8/0.5=16$. Use this size check to catch a misplaced decimal point.",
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
    foundationSets: numberSets["estimation-and-bounds"],
    supplementaryVideos: [{ title: "Lower and upper bounds · Corbettmaths", url: "https://www.youtube.com/watch?v=ebMrP74boHw" }],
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
      {
        title: "Recover the interval behind a rounded value",
        text: "A length is reported as 8 cm to the nearest centimeter, with halfway values rounded up. The shortest possible length is 7.5 cm. A length of 8.5 cm would round to 9, so the interval is $7.5\\le L<8.5$. For another rounding unit, move half that unit in each direction.",
      },
    ],
    example: {
      title: "Decide without exact multiplication",
      question: "Can 16 dollars cover three tickets at 4.80 dollars each before tax?",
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
    foundationSets: numberSets["classifying-real-numbers"],
    supplementaryVideos: [{ title: "Understanding square roots · Math with Mr. J", url: "https://www.youtube.com/watch?v=yICR9PiW340" }],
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
      {
        title: "Place integers inside the larger sets",
        text: "Every integer is rational because it can be written over 1. For example, $-6=-6/1$. Whole numbers start at 0, so $-6$ is an integer outside the whole numbers. A fraction such as $7/2$ is rational but falls between two integers. All of these are real numbers.",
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
    foundationSets: numberSets["function-notation"],
    supplementaryVideos: [{ title: "Evaluating with function notation · Khan Academy", url: "https://www.youtube.com/watch?v=EmTvdKkAUtE" }],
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
      {
        title: "Change the input or change the output",
        text: "Let $f(x)=3x$. For $f(2+1)$, the machine receives 3 and returns 9. For $f(2)+1$, it receives 2 and returns 6 before you add 1 to get 7. The closing parenthesis tells you when the machine has finished.",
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
    skill: "Interpreting constants and units",
    leadVideo: {
      title: "Interpreting linear functions | Khan Academy SAT",
      url: "https://www.youtube.com/watch?v=vWREa4y_4OU",
    },
    skillCode: "FUNC.LINEAR_MODELING",
    related: ["linear-functions", "average-rate-of-change", "comparing-functions", "linear-word-problems"],
    intro: "What does a starting value mean if you start the clock late? Build a rule from two readings, attach units to each number and test where the rule makes sense.",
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
      {
        title: "Move the clock, keep the ride",
        text: "A taxi charges 4 dollars to start and 2 dollars per minute. In $F=4+2t$, the point $(3,10)$ means that after 3 minutes the fare is 10 dollars. Reset the clock at that instant. With $u$ minutes since the reset, the same instant is now $(0,10)$. The fare still rises by 2 dollars each minute.",
        diagram: "fareClock",
      },
      {
        title: "Read the units in a coefficient",
        text: "Slope carries output units per input unit. Here dollars per minute times minutes gives dollars, so the constant must also be in dollars. To express the rate per hour, multiply by 60. To express it per second, divide by 60. Changing the time unit changes the number used for the rate. Shifting time zero only changes the intercept.",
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
    }, {
      title: "Read a meter after a reset",
      question: "The taxi clock resets 3 minutes into the trip. Write the fare in terms of seconds since that reset and predict the fare 90 seconds later.",
      steps: [
        "At the reset, the fare is $4+2(3)=10$ dollars. That is the new constant.",
        "The rate is $2/60=1/30$ dollar per second. For $s$ seconds since the reset, the fare is $10+s/30$ dollars.",
        "At 90 seconds the fare is $10+90/30=13$ dollars. On the original clock, $4+2(4.5)$ gives the same amount.",
      ],
    }],
    pitfall: "A positive height can have a negative rate. A positive intercept can also be a reading partway through a trip. Check the direction of change and what time zero represents.",
    lesson: {
      quick: {
        question: "In $V=1+2t$, volume is in liters and time is in minutes. What does the 2 mean?",
        choices: [
          { text: "2 liters at the start", feedback: "Set the time to zero. The starting volume is 1 liter." },
          { text: "2 liters added per minute", correct: true, feedback: "Each extra minute increases the volume by 2 liters." },
          { text: "2 minutes per liter", feedback: "That reverses the units. Each liter takes half a minute." },
          { text: "2 liters lost per minute", feedback: "The positive sign means the volume increases." },
        ],
      },
      review: [
        {
          question: "A trip costs $4+2t$ dollars after $t$ minutes. What does $(3,10)$ mean?",
          choices: [
            { text: "3 dollars after 10 minutes", feedback: "Time comes first and fare comes second." },
            { text: "10 dollars per minute", feedback: "Ten is a total at one time. The rate is 2." },
            { text: "A 3-dollar starting fee", feedback: "The starting fee is the value at time zero." },
            { text: "10 dollars after 3 minutes", correct: true, feedback: "Three minutes add 6 dollars to the 4-dollar fee." },
          ],
        },
        {
          question: "The clock resets when the fare reaches 10 dollars. The rate stays 2 dollars per minute. Which rule uses minutes $u$ since the reset?",
          choices: [
            { text: "$10+2u$", correct: true, feedback: "At zero new minutes the meter reads 10, then gains 2 each minute." },
            { text: "$4+2u$", feedback: "Four was the reading at the original start." },
            { text: "$2+10u$", feedback: "This swaps the rate and starting reading." },
            { text: "$10u$", feedback: "This would erase the fare when the new clock reads zero." },
          ],
        },
        {
          question: "A pump moves 3 liters per minute. How many liters does it move per hour?",
          choices: [
            { text: "$0.05$", feedback: "Dividing by 60 gives liters per second." },
            { text: "$60$", feedback: "An hour has 60 minutes. Each contributes 3 liters." },
            { text: "$180$", correct: true, feedback: "Multiply 3 liters per minute by 60 minutes." },
            { text: "$20$", feedback: "Dividing time by the rate does not give a volume." },
          ],
        },
      ],
      takeaways: [
        "Slope uses output units per input unit. The intercept is the output when the chosen input is zero.",
        "Substitute one measured pair into $y=mx+b$ to solve for $b$. Check the other pair.",
        "A prediction beyond the measurements depends on the rate staying steady and the situation allowing the result.",
      ],
    },
    moreChecks: [
      { question: "A tank holds 3 liters at minute 1 and 7 liters at minute 3. At a steady rate, how many liters are in it at minute 2?", solution: "$5$. Minute 2 is halfway in time, so take the height halfway between 3 and 7." },
      { question: "A candle loses 2 cm per hour. What is the slope of height versus time?", solution: "$-2$. Every hour the height changes by negative 2 cm." },
      { question: "A line has slope 2 and passes through $(1,5)$. What is its vertical intercept value?", solution: "$3$. Step back one input unit and subtract 2 from 5." },
      { question: "A candle model predicts a height of $-1$ cm. What is the best conclusion?", solution: "The model has gone past its useful time range. A candle cannot have negative height. Stop the model when the height reaches zero." },
    ],
    check: {
      question: "The candle model is $h=21-2t$, with time in hours and height in centimeters. When will it reach 8 cm?",
      solution: "Solve $8=21-2t$ to get $t=6.5$ hours. This lies inside the model’s physical range.",
    },
  },
];

export const expressionLessons: Chapter[] = [
  {
    slug: "evaluating-expressions",
    title: "Simplifying expressions and substituting values",
    skill: "Equivalent expressions",
    skillCode: "ALG.EXPRESSIONS",
    practiceTopic: "Simplify and evaluate expressions",
    leadVideo: { title: "Evaluating expressions with variables · Khan Academy", url: "https://www.youtube.com/watch?v=AJNDeVt9UOo" },
    related: ["equivalent-expressions", "polynomial-operations", "signed-arithmetic"],
    intro: "Collect like terms and evaluate an expression at a given input, including negative inputs.",
    sections: [
      {
        title: "What is inside each bag?",
        text: "Suppose each bag holds $x$ marbles. Two bags and three loose marbles plus another bag and one loose marble make three bags and four loose marbles. That is why $2x+3+x+1=3x+4$. You can count the bags even before you know what each contains.",
        diagram: "likeTerms",
      },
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
      title: "Count first, then substitute",
      question: "Evaluate $2x+3+x+1$ at $x=5$.",
      steps: [
        "Collect the bags. The terms $2x+x$ give $3x$.",
        "Collect the loose marbles. The constants give $3+1=4$.",
        "Replace $x$ by 5 to get $3(5)+4=19$ marbles.",
      ],
    },
    moreExamples: [{
      title: "Substitute a negative number",
      question: "Evaluate $2(x^2-3x)-(x^2+x)$ at $x=-2$.",
      steps: [
        "Distribute and collect terms to get $2x^2-6x-x^2-x=x^2-7x$.",
        "Substitute to obtain $(-2)^2-7(-2)=4+14=18$.",
      ],
    }],
    pitfall: "A negative outside parentheses changes every sign inside, including the sign of the last term.",
    lesson: {
      quick: {
        question: "Simplify $3x+2+x$.",
        choices: [
          { text: "$4x+2$", correct: true, feedback: "Four copies of $x$ and two units remain." },
          { text: "$6x$", feedback: "The 2 counts loose units." },
          { text: "$3x^2+2$", feedback: "Adding terms keeps their powers unchanged." },
          { text: "$4x$", feedback: "Keep the extra 2." },
        ],
      },
      review: [
        {
          question: "Which term combines with $5a^2$?",
          choices: [
            { text: "$5a$", feedback: "The powers must match." },
            { text: "$2$", feedback: "A constant has no variable." },
            { text: "$-a^2$", correct: true, feedback: "Both terms count copies of $a^2$." },
            { text: "$5b^2$", feedback: "The variables must match too." },
          ],
        },
        {
          question: "What is $x^2+1$ when $x=-3$?",
          choices: [
            { text: "$-8$", feedback: "Square the entire input $(-3)$." },
            { text: "$-5$", feedback: "Squaring multiplies the number by itself." },
            { text: "$9$", feedback: "Add the final 1." },
            { text: "$10$", correct: true, feedback: "The two negatives multiply to give 9, then add 1." },
          ],
        },
        {
          question: "Which expression equals $7-(x+2)$?",
          choices: [
            { text: "$9-x$", feedback: "Subtract the 2 as well." },
            { text: "$5-x$", correct: true, feedback: "Distributing gives $7-x-2=5-x$." },
            { text: "$5+x$", feedback: "The minus also changes the sign of $x$." },
            { text: "$7-2x$", feedback: "The group contains a sum. Subtract both terms." },
          ],
        },
      ],
      takeaways: [
        "Combine terms with matching variables and powers.",
        "Distribute a minus to every term in the group.",
        "Put parentheses around each substituted negative number.",
      ],
    },
    check: {
      question: "Simplify $4a-2(a-3)$ and evaluate at $a=-5$.",
      solution: "The expression becomes $2a+6$. Substituting gives $-10+6=-4$.",
    },
  },
  {
    slug: "simplifying-radicals",
    title: "Simplifying and combining square roots",
    skill: "Equivalent expressions",
    skillCode: "ALG.RADICALS",
    related: ["powers-and-roots", "rational-exponents", "classifying-real-numbers"],
    intro: "Use square factors to simplify roots and decide which terms can combine.",
    sections: [
      {
        title: "Measure a side by counting tiles",
        text: "A square of area 18 has side length $\\sqrt{18}$. Divide it into nine identical squares. Each tile has area 2 and side length $\\sqrt2$. Only three tiles run along one edge. That gives $\\sqrt{18}=3\\sqrt2$, even though there are nine tiles altogether.",
        diagram: "rootTiles",
      },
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
      title: "Match the roots before adding",
      question: "Simplify $\\sqrt{18}+\\sqrt8$.",
      steps: [
        "Split off a square factor in each term. Use $18=9\\cdot2$ and $8=4\\cdot2$.",
        "Taking the square roots of 9 and 4 gives $3\\sqrt2+2\\sqrt2$.",
        "Count copies of the same length. The total is $5\\sqrt2$.",
      ],
    },
    moreExamples: [{
      title: "Keep track of an outside coefficient",
      question: "Simplify $\\sqrt{48}+2\\sqrt{12}-\\sqrt{27}$.",
      steps: [
        "Extract squares to get $4\\sqrt3+4\\sqrt3-3\\sqrt3$. The middle coefficient includes the original factor 2.",
        "Combine the coefficients to obtain $(4+4-3)\\sqrt3=5\\sqrt3$.",
      ],
    }],
    pitfall: "The product rule for roots does not split addition. For instance $\\sqrt{9+16}=5$, while $3+4=7$.",
    lesson: {
      quick: {
        question: "Which expression equals $\\sqrt{18}$?",
        choices: [
          { text: "$9\\sqrt2$", feedback: "Take the square root of 9 first." },
          { text: "$3\\sqrt6$", feedback: "After dividing 18 by 9, only 2 remains." },
          { text: "$3\\sqrt2$", correct: true, feedback: "Nine tiles make three tiles along each side." },
          { text: "$6\\sqrt3$", feedback: "Squaring that expression gives 108." },
        ],
      },
      review: [
        {
          question: "Which perfect square greater than 1 divides 20 evenly?",
          choices: [
            { text: "$9$", feedback: "Two nines leave a remainder of 2." },
            { text: "$4$", correct: true, feedback: "Since $20=4\\cdot5$, the square root simplifies to $2\\sqrt5$." },
            { text: "$16$", feedback: "16 leaves a remainder of 4." },
            { text: "$25$", feedback: "25 is larger than 20." },
          ],
        },
        {
          question: "Simplify $2\\sqrt3+\\sqrt3$.",
          choices: [
            { text: "$2\\sqrt6$", feedback: "The root stays the same when adding copies." },
            { text: "$3\\sqrt6$", feedback: "The number inside each root stays 3." },
            { text: "$\\sqrt9$", feedback: "Adding roots does not add their radicands." },
            { text: "$3\\sqrt3$", correct: true, feedback: "Two copies plus one copy give three copies of $\\sqrt3$." },
          ],
        },
        {
          question: "Which term combines with $\\sqrt5$ after simplifying?",
          choices: [
            { text: "$\\sqrt{20}$", correct: true, feedback: "The square factor 4 leaves $2\\sqrt5$." },
            { text: "$\\sqrt{12}$", feedback: "This becomes $2\\sqrt3$." },
            { text: "$\\sqrt{10}$", feedback: "10 has no square factor greater than 1." },
            { text: "$\\sqrt{25}$", feedback: "That root becomes the whole number 5." },
          ],
        },
      ],
      takeaways: [
        "Find a perfect square factor inside each root.",
        "Take its square root out as a coefficient.",
        "Add coefficients only when the remaining roots match.",
      ],
    },
    check: {
      question: "Simplify $\\sqrt{18}\\sqrt{8}$.",
      solution: "Multiply inside the root to get $\\sqrt{144}=12$. Equivalently, multiply $3\\sqrt2$ by $2\\sqrt2$.",
    },
  },
  {
    slug: "rational-exponents",
    title: "Reading fractional and negative exponents",
    skill: "Equivalent expressions",
    skillCode: "ALG.RATIONAL_EXPONENTS",
    practiceTopic: "Fractional and negative powers",
    related: ["powers-and-roots", "simplifying-radicals", "solving-radical-equations"],
    intro: "Read a fractional exponent one operation at a time, including when it starts with a minus sign.",
    sections: [
      {
        title: "What job does each number do?",
        text: "In $8^{2/3}$, the 3 asks which number cubed gives 8. That number is 2. The top number asks you to square it, giving 4. Switch to $8^{-2/3}$ and watch the final step. Taking the reciprocal turns 4 into a quarter.",
        diagram: "exponentSteps",
      },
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
      title: "Work from the denominator up",
      question: "Evaluate $27^{-2/3}$.",
      steps: [
        "The denominator 3 asks for a cube root. Since $3^3=27$, start with 3.",
        "The numerator 2 asks for a square. That gives $3^2=9$.",
        "The negative sign asks for the reciprocal. The answer is $1/9$.",
      ],
    },
    moreExamples: [{
      title: "Use a fourth root",
      question: "Evaluate $81^{-3/4}$ without a calculator.",
      steps: [
        "Write the expression as $1/81^{3/4}$. The fourth root of 81 is 3 because $3^4=81$.",
        "Cube 3 to get 27. The reciprocal gives $1/27$, consistent with a negative exponent on a base above 1.",
      ],
    }],
    pitfall: "Swapping numerator and denominator changes the root. Read the fraction aloud as a power over a root index.",
    lesson: {
      quick: {
        question: "What is $8^{1/3}$?",
        choices: [
          { text: "$2$", correct: true, feedback: "Cubing 2 gives 8." },
          { text: "$3$", feedback: "The 3 tells you which root to take." },
          { text: "$8/3$", feedback: "Find a cube root instead of dividing by 3." },
          { text: "$24$", feedback: "The exponent asks which number cubes to 8." },
        ],
      },
      review: [
        {
          question: "In $16^{3/4}$, which root can you take first?",
          choices: [
            { text: "Square root", feedback: "A square root would use denominator 2." },
            { text: "Cube root", feedback: "The 3 is the power after taking the root." },
            { text: "Sixteenth root", feedback: "16 is the base." },
            { text: "Fourth root", correct: true, feedback: "The denominator is 4, so take the fourth root." },
          ],
        },
        {
          question: "What is $9^{-1/2}$?",
          choices: [
            { text: "$-3$", feedback: "The minus sign in the exponent asks for a reciprocal." },
            { text: "$1/3$", correct: true, feedback: "The square root is 3 and its reciprocal is $1/3$." },
            { text: "$3$", feedback: "Take the reciprocal after finding the root." },
            { text: "$-1/3$", feedback: "Powers of a positive base stay positive." },
          ],
        },
        {
          question: "Evaluate $25^{3/2}$.",
          choices: [
            { text: "$5$", feedback: "Now raise the root to power 3." },
            { text: "$15$", feedback: "Cube 5 by multiplying three copies of 5." },
            { text: "$125$", correct: true, feedback: "The square root is 5, and $5^3=125$." },
            { text: "$625$", feedback: "Take the square root first, then cube it." },
          ],
        },
      ],
      takeaways: [
        "Read the denominator as the root index.",
        "Use the numerator’s magnitude as the power.",
        "A negative exponent takes the reciprocal of the corresponding positive power.",
      ],
    },
    check: {
      question: "Evaluate $32^{2/5}$.",
      solution: "The fifth root of 32 is 2. Squaring gives 4.",
    },
  },
  {
    slug: "solving-radical-equations",
    title: "Solving radical equations and checking roots",
    skill: "Nonlinear equations in one variable and systems of equations in two variables",
    skillCode: "ALG.RADICAL_EQUATIONS",
    related: ["rational-and-radical-equations", "simplifying-radicals", "nonlinear-equations-and-systems"],
    intro: "Isolate a square root, undo it by squaring and check the answer in the starting equation.",
    sections: [
      {
        title: "How long is the unknown side?",
        text: "A square has area $x+1$, so its side measures $\\sqrt{x+1}$. Add a strip 2 units long and the total length is 5. Remove the strip first. Now you know the side is 3, which makes the area 9. This is what isolating and squaring does.",
        diagram: "isolateRoot",
      },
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
      title: "Find the area before finding the input",
      question: "Solve $\\sqrt{x+1}+2=5$.",
      steps: [
        "Subtract 2 from both sides to isolate $\\sqrt{x+1}=3$.",
        "Square both sides to get $x+1=9$, so $x=8$.",
        "Check by substituting 8. The left side gives $\\sqrt9+2=5$.",
      ],
    },
    moreExamples: [{
      title: "Discard a solution introduced by squaring",
      question: "Solve $\\sqrt{x+6}=x$.",
      steps: [
        "Squaring gives $x+6=x^2$. Factor $x^2-x-6=(x-3)(x+2)$ to get 3 and $-2$.",
        "At 3, both sides equal 3. At $-2$, the left side is 2 and the right side is negative. Only 3 works.",
      ],
    }],
    pitfall: "Checking a candidate in the squared equation cannot detect an error introduced by squaring.",
    lesson: {
      quick: {
        question: "For $\\sqrt{x}+3=7$, what should you square on the right after isolating the root?",
        choices: [
          { text: "$7$", feedback: "Subtract the extra 3 first." },
          { text: "$10$", feedback: "Undo addition by subtracting 3." },
          { text: "$3$", feedback: "3 is the extra length." },
          { text: "$4$", correct: true, feedback: "Removing 3 from 7 leaves 4." },
        ],
      },
      review: [
        {
          question: "What is $x$ if $\\sqrt{x}=6$?",
          choices: [
            { text: "$3$", feedback: "Undo the root by squaring." },
            { text: "$36$", correct: true, feedback: "Squaring both sides gives $x=6^2=36$." },
            { text: "$12$", feedback: "Squaring multiplies 6 by itself." },
            { text: "$6$", feedback: "6 is the side length. Find the area." },
          ],
        },
        {
          question: "How many real solutions does $\\sqrt{x+2}=-1$ have?",
          choices: [
            { text: "None", correct: true, feedback: "The principal square root is always nonnegative." },
            { text: "One", feedback: "Any candidate from squaring fails the sign check." },
            { text: "Two", feedback: "The left side cannot produce a negative value." },
            { text: "Infinitely many", feedback: "No allowed input makes the root negative." },
          ],
        },
        {
          question: "Which value satisfies $\\sqrt{x+5}=3$?",
          choices: [
            { text: "$9$", feedback: "9 is the value of $x+5$." },
            { text: "$14$", feedback: "Subtract 5 from 9." },
            { text: "$4$", correct: true, feedback: "Substituting gives $\\sqrt{4+5}=3$." },
            { text: "$-2$", feedback: "That makes the expression under the root equal 3." },
          ],
        },
      ],
      takeaways: [
        "Get the radical alone before squaring.",
        "A real square root cannot equal a negative number.",
        "Squaring can introduce extra candidates. Test them in the original equation.",
      ],
    },
    check: {
      question: "Solve $\\sqrt{2x+3}=x$.",
      solution: "The squared equation gives $(x-3)(x+1)=0$. The root must equal a nonnegative number, so only $x=3$ works.",
    },
  },
  {
    slug: "polynomial-operations",
    title: "Adding, subtracting, and multiplying polynomials",
    skill: "Equivalent expressions",
    skillCode: "ALG.POLYNOMIAL_OPS",
    related: ["evaluating-expressions", "polynomial-division", "factoring-quadratics"],
    intro: "Track every term when you add, subtract or multiply polynomials.",
    sections: [
      {
        title: "What goes in the middle?",
        text: "Split a rectangle of width $x+3$ and height $x+1$ into four parts. One corner has area $x^2$, and the opposite corner has area 3. The two strips have areas $3x$ and $x$. Together they explain the middle term $4x$. The picture uses positive lengths, and the expanded identity works for every real $x$.",
        diagram: "polynomialBox",
      },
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
      title: "Read a product from four areas",
      question: "Expand $(x+1)(x+3)$.",
      steps: [
        "Multiply the first $x$ by both terms in $x+3$ to get $x^2+3x$.",
        "Multiply the 1 by the same two terms to get $x+3$.",
        "Add the rows. The two linear terms combine to give $x^2+4x+3$.",
      ],
    },
    moreExamples: [{
      title: "Multiply a binomial by a trinomial",
      question: "Expand $(2x-3)(x^2+x-4)$.",
      steps: [
        "The $2x$ row gives $2x^3+2x^2-8x$. The $-3$ row gives $-3x^2-3x+12$.",
        "Combine columns to get $2x^3-x^2-11x+12$. At zero both the product and the expansion give 12.",
      ],
    }],
    pitfall: "Each term must meet every term of the other factor. Two terms times three terms produce six products before collecting.",
    lesson: {
      quick: {
        question: "Which two terms combine to form the middle term of $(x+1)(x+3)$?",
        choices: [
          { text: "$x^2$ and $3$", feedback: "Those are the two corner terms." },
          { text: "$3x$ and $x$", correct: true, feedback: "The strips contribute $3x+x=4x$." },
          { text: "$3$ and $x$", feedback: "Only terms with matching powers combine." },
          { text: "$x^2$ and $x$", feedback: "The square and a strip have different powers." },
        ],
      },
      review: [
        {
          question: "Add $(x^2+2x)+(3x+4)$.",
          choices: [
            { text: "$6x+4$", feedback: "Keep the square separate." },
            { text: "$x^2+6x+4$", feedback: "Add the coefficients 2 and 3." },
            { text: "$x^2+5x$", feedback: "Keep the constant 4." },
            { text: "$x^2+5x+4$", correct: true, feedback: "The linear terms combine while the square and constant stay." },
          ],
        },
        {
          question: "Simplify $5x-(2x-1)$.",
          choices: [
            { text: "$3x-1$", feedback: "Subtracting negative 1 adds 1." },
            { text: "$7x-1$", feedback: "Distribute the minus to both terms." },
            { text: "$3x+1$", correct: true, feedback: "You get $5x-2x+1$." },
            { text: "$2x$", feedback: "The constant cannot combine with $x$." },
          ],
        },
        {
          question: "What is the highest power of $x$ in $(x^2+1)(x+2)$?",
          choices: [
            { text: "$x^3$", correct: true, feedback: "Multiplying $x^2$ by $x$ gives $x^3$." },
            { text: "$x^2$", feedback: "Include the leading term from the second factor." },
            { text: "$x^4$", feedback: "The degrees add to $2+1$." },
            { text: "$x$", feedback: "The $x$ also multiplies $x^2$." },
          ],
        },
      ],
      takeaways: [
        "Line up powers before adding or subtracting.",
        "Subtract every term of the second polynomial.",
        "A product includes every pairing of one term from each factor.",
      ],
    },
    check: {
      question: "Subtract $x^2-2x+5$ from $3x^2+1$.",
      solution: "Distribute the minus to get $3x^2+1-x^2+2x-5=2x^2+2x-4$.",
    },
  },
  {
    slug: "factor-and-remainder-theorems",
    title: "Testing polynomial factors with remainders",
    skill: "Nonlinear equations in one variable and systems of equations in two variables",
    skillCode: "ALG.POLYNOMIAL_ZEROS",
    practiceTopic: "Factors and remainders",
    related: ["polynomial-division", "polynomial-graphs", "polynomial-operations"],
    intro: "Test a possible factor by evaluating the polynomial at one carefully chosen input.",
    sections: [
      {
        title: "Make the divisor disappear",
        text: "To test $x-2$, choose 2 because it makes the divisor zero. If $P(x)$ is a multiple of $x-2$ plus a leftover, the multiple vanishes at 2. Only the leftover survives. On the graph of $P(x)=x^2-4$, compare the heights at 2 and 3. Each height is a remainder.",
        diagram: "remainderTest",
      },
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
      title: "Test two possible factors",
      question: "Which of $x-2$ and $x-3$ divides $P(x)=x^2-4$ exactly?",
      steps: [
        "For $x-2$, evaluate $P(2)=4-4=0$. There is no remainder, so $x-2$ is a factor.",
        "For $x-3$, evaluate $P(3)=9-4=5$. A remainder of 5 rules out this factor.",
        "Check by factoring $x^2-4=(x-2)(x+2)$.",
      ],
    },
    moreExamples: [{
      title: "Find a missing coefficient",
      question: "For what $k$ is $x+2$ a factor of $P(x)=x^3+kx+12$?",
      steps: [
        "The divisor vanishes at $-2$. Evaluate $P(-2)=-8-2k+12=4-2k$.",
        "Set the remainder equal to zero. Solving gives $k=2$, and $-8-4+12=0$ confirms it.",
      ],
    }],
    pitfall: "For a divisor written with a plus sign, use the input that makes the entire divisor zero.",
    lesson: {
      quick: {
        question: "Which input tests whether $x+5$ is a factor?",
        choices: [
          { text: "$5$", feedback: "Adding 5 to 5 gives 10." },
          { text: "$0$", feedback: "The divisor is still 5 at zero." },
          { text: "$-5$", correct: true, feedback: "The divisor becomes $-5+5=0$." },
          { text: "$1$", feedback: "The divisor becomes 6 here." },
        ],
      },
      review: [
        {
          question: "If $P(4)=7$, what remainder does division by $x-4$ leave?",
          choices: [
            { text: "$7$", correct: true, feedback: "The remainder equals the output $P(4)$." },
            { text: "$4$", feedback: "4 is the input." },
            { text: "$-4$", feedback: "The divisor vanishes at positive 4." },
            { text: "$0$", feedback: "That would require $P(4)=0$." },
          ],
        },
        {
          question: "If $P(-2)=0$, which factor is guaranteed?",
          choices: [
            { text: "$x-2$", feedback: "That factor would require $P(2)=0$." },
            { text: "$x$", feedback: "That requires a zero at the origin." },
            { text: "$x+1$", feedback: "This vanishes at $-1$." },
            { text: "$x+2$", correct: true, feedback: "The factor is $x-(-2)=x+2$." },
          ],
        },
        {
          question: "For $P(x)=x^2-9$, what is the remainder on division by $x-2$?",
          choices: [
            { text: "$5$", feedback: "Keep the order $4-9$." },
            { text: "$-5$", correct: true, feedback: "At 2 the output is $2^2-9=-5$." },
            { text: "$0$", feedback: "The zeros are 3 and $-3$." },
            { text: "$-7$", feedback: "Square the input before subtracting 9." },
          ],
        },
      ],
      takeaways: [
        "Find the input that makes the divisor zero.",
        "Evaluate the polynomial there to read the remainder.",
        "A zero remainder confirms the factor.",
      ],
    },
    check: {
      question: "Find the remainder when $x^3-4x+1$ is divided by $x-3$.",
      solution: "Evaluate at 3 to get $27-12+1=16$. The nonzero remainder rules out the factor.",
    },
  },
  {
    slug: "rational-expression-operations",
    title: "Simplifying and adding rational expressions",
    skill: "Equivalent expressions",
    skillCode: "ALG.RATIONAL_EXPRESSIONS",
    related: ["rational-and-radical-equations", "rational-functions", "fractions-and-mixed-numbers"],
    intro: "Use common factors to simplify fractions and a common denominator to add them.",
    sections: [
      {
        title: "How big is one piece?",
        text: "A quarter and an eighth have different sizes. Split the quarter into two eighths and you can count three eighths in total. The same move works for $1/x+1/(2x)$. Multiplying the first fraction by $2/2$ changes the size of the pieces you count while preserving the value.",
        diagram: "sharedUnits",
      },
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
      title: "Give both fractions the same denominator",
      question: "Simplify $1/x+1/(2x)$.",
      steps: [
        "Exclude $x=0$. Both fractions can use the denominator $2x$.",
        "Rewrite $1/x$ as $2/(2x)$. The second fraction already has the right denominator.",
        "Add the numerators to get $3/(2x)$. At $x=4$, this gives $3/8$, just like the strips.",
      ],
    },
    moreExamples: [{
      title: "Add fractions with different variable factors",
      question: "Simplify $1/x+2/(x+1)$.",
      steps: [
        "Exclude 0 and $-1$. The common denominator is $x(x+1)$. The new numerators are $x+1$ and $2x$.",
        "The result is $(3x+1)/(x(x+1))$. At $x=1$ both forms give 2.",
      ],
    }],
    pitfall: "Cancellation requires a factor of the entire numerator. A term joined by addition cannot be canceled on its own.",
    lesson: {
      quick: {
        question: "Which fraction equals $1/x$ when $x\\ne0$?",
        choices: [
          { text: "$1/(2x)$", feedback: "Doubling only the denominator halves the value." },
          { text: "$2/x$", feedback: "Doubling just the numerator doubles the value." },
          { text: "$x/2$", feedback: "Keep $x$ in the denominator." },
          { text: "$2/(2x)$", correct: true, feedback: "Multiplying top and bottom by 2 preserves the value." },
        ],
      },
      review: [
        {
          question: "For $x\\ne0$, what is $2/x+3/x$?",
          choices: [
            { text: "$5/(2x)$", feedback: "Keep the common denominator." },
            { text: "$5/x$", correct: true, feedback: "There are five copies of $1/x$." },
            { text: "$6/x$", feedback: "Add the numerators." },
            { text: "$5$", feedback: "The common denominator remains." },
          ],
        },
        {
          question: "Which input must be excluded from $(x+3)/(x+3)$?",
          choices: [
            { text: "$3$", feedback: "At 3 the denominator is 6." },
            { text: "$0$", feedback: "At zero the denominator is 3." },
            { text: "$-3$", correct: true, feedback: "The original denominator becomes zero at $-3$." },
            { text: "$1$", feedback: "At 1 the denominator is 4." },
          ],
        },
        {
          question: "Which expression simplifies to 3 for every $x\\ne0$?",
          choices: [
            { text: "$3x/x$", correct: true, feedback: "The entire numerator contains the factor $x$." },
            { text: "$(3+x)/x$", feedback: "The numerator is a sum. The 3 has no factor of $x$." },
            { text: "$3/x$", feedback: "The numerator has no common factor of $x$ to cancel." },
            { text: "$x/(3x)$", feedback: "This simplifies to $1/3$." },
          ],
        },
      ],
      takeaways: [
        "Keep every original denominator restriction.",
        "Cancel only factors shared by the entire numerator and denominator.",
        "Match denominators, then add numerators and keep the denominator.",
      ],
    },
    check: {
      question: "Simplify $(x^2-4)/(x^2+2x)$ and list exclusions.",
      solution: "Factoring gives $[(x-2)(x+2)]/[x(x+2)]$. The result is $(x-2)/x$ with $x\\ne0,-2$.",
    },
  },
  {
    slug: "reading-graph-features",
    title: "Reading intercepts, turning points, and end behavior",
    skill: "Nonlinear functions",
    skillCode: "FUNC.GRAPH_FEATURES",
    practiceTopic: "Reading features of graphs",
    related: ["function-transformations", "polynomial-graphs", "quadratics"],
    intro: "Use a graph to answer two different questions about height and direction.",
    sections: [
      {
        title: "Can a graph be positive and falling?",
        text: "Trace $y=4-x^2$ from the peak toward the right. At $x=1$ the height is 3, so the output is positive. Move a little farther right and the height drops. Positive tells you where the curve sits relative to the horizontal axis. Falling tells you how the height changes as you move right.",
        diagram: "peakAndZeros",
      },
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
      title: "Read three landmarks",
      question: "Find the intercepts and highest point of $y=4-x^2$.",
      steps: [
        "For the vertical intercept set $x=0$. The height is 4, giving $(0,4)$.",
        "For the horizontal intercepts set $y=0$. Then $x^2=4$, giving $(-2,0)$ and $(2,0)$.",
        "Since $x^2$ cannot be negative, subtracting it can only lower the height or keep it at 4. The peak is $(0,4)$.",
      ],
    },
    moreExamples: [{
      title: "Separate height from direction",
      question: "The graph of $y=4-x^2$ has a peak at $(0,4)$. Where is it positive and where is it falling?",
      steps: [
        "Solve $4-x^2=0$ to get $x=\\pm2$. Between these zeros the graph lies above the axis, so it is positive on $(-2,2)$.",
        "The graph falls to the right of the peak, on $(0,\\infty)$. It keeps falling after it crosses the axis.",
      ],
    }],
    pitfall: "A descending graph can still have positive values. Direction and height answer different questions.",
    lesson: {
      quick: {
        question: "Which point is the peak of $y=4-x^2$?",
        choices: [
          { text: "$(0,4)$", correct: true, feedback: "The largest height is 4, reached at zero." },
          { text: "$(4,0)$", feedback: "The height belongs in the second coordinate." },
          { text: "$(2,0)$", feedback: "That is a horizontal intercept." },
          { text: "$(0,-4)$", feedback: "At zero the height is positive 4." },
        ],
      },
      review: [
        {
          question: "What is the output at any horizontal intercept?",
          choices: [
            { text: "$1$", feedback: "A height of 1 is above the axis." },
            { text: "The input", feedback: "Inputs can vary along the axis." },
            { text: "$0$", correct: true, feedback: "Every point on the horizontal axis has height zero." },
            { text: "The maximum", feedback: "An intercept can lie below the peak." },
          ],
        },
        {
          question: "At $x=1$, how is $y=4-x^2$ behaving?",
          choices: [
            { text: "Positive and rising", feedback: "This point is to the right of the peak." },
            { text: "Positive and falling", correct: true, feedback: "The height is 3 and decreases as you move right." },
            { text: "Negative and rising", feedback: "The point is above the axis and past the peak." },
            { text: "Negative and falling", feedback: "The graph has yet to cross at 2." },
          ],
        },
        {
          question: "Over which interval is $y=4-x^2$ above the horizontal axis?",
          choices: [
            { text: "$x>2$", feedback: "Past 2 the squared term exceeds 4." },
            { text: "$x< -2$", feedback: "To the left of $-2$ the output is negative." },
            { text: "$x>0$", feedback: "Positive inputs can have negative outputs." },
            { text: "$-2<x<2$", correct: true, feedback: "Between the two zeros, $x^2<4$, so the height is positive." },
          ],
        },
      ],
      takeaways: [
        "Set the output to zero for horizontal intercepts and the input to zero for the vertical intercept.",
        "Read increasing and decreasing from left to right.",
        "Describe each tail separately as the input moves far left or far right.",
      ],
    },
    check: {
      question: "For $y=4-x^2$, what is the axis of symmetry and which way does each tail point?",
      solution: "The graph mirrors across $x=0$. Both tails go down without bound as the magnitude of the input grows.",
    },
  },
  {
    slug: "function-transformations",
    title: "Shifting, stretching, and reflecting a graph",
    skill: "Nonlinear functions",
    skillCode: "FUNC.TRANSFORMATIONS",
    related: ["reading-graph-features", "quadratic-forms", "function-inputs"],
    intro: "Track a point through changes to a function’s input and output.",
    sections: [
      {
        title: "Where did the lowest point go?",
        text: "The curve $f(x)=x^2$ reaches its minimum when its input is zero. In $g(x)=(x-2)^2+1$, the squared part reaches zero at $x=2$. The extra 1 lifts the height. Watch the lowest point move two units right and one unit up.",
        diagram: "moveVertex",
      },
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
      title: "Follow a second point",
      question: "The point $(1,1)$ lies on $f(x)=x^2$. Where does it move on $g(x)=f(x-2)+1$?",
      steps: [
        "To feed the old input 1 into $f$, solve $x-2=1$. The new input is 3.",
        "Add 1 to the old height 1. The new height is 2.",
        "The point moves to $(3,2)$. Check that $(3-2)^2+1=2$.",
      ],
    },
    moreExamples: [{
      title: "Reflect and stretch before shifting up",
      question: "The point $(4,3)$ lies on $f$. Find its image on $g(x)=-2f(x-1)+5$.",
      steps: [
        "The inside must equal 4. Solve $x-1=4$ to get 5.",
        "The output becomes $-2(3)+5=-1$. The image is $(5,-1)$.",
      ],
    }],
    pitfall: "An inside subtraction moves points right because the new input must compensate for that subtraction.",
    lesson: {
      quick: {
        question: "How does $f(x-3)$ shift the graph of $f$?",
        choices: [
          { text: "Left 3", feedback: "The new input must be 3 larger to undo the subtraction." },
          { text: "Down 3", feedback: "The subtraction is inside the function." },
          { text: "Right 3", correct: true, feedback: "At $x=3$, the function receives the old input 0." },
          { text: "Up 3", feedback: "Outside addition would move the graph up." },
        ],
      },
      review: [
        {
          question: "A point on $f$ is $(2,5)$. Where is it on $f(x)+4$?",
          choices: [
            { text: "$(2,9)$", correct: true, feedback: "Add 4 to the height and keep the input." },
            { text: "$(6,5)$", feedback: "The 4 changes the height." },
            { text: "$(2,1)$", feedback: "The height increases by 4." },
            { text: "$(8,5)$", feedback: "The input stays at 2." },
          ],
        },
        {
          question: "If $f(1)=3$, what is $-2f(1)$?",
          choices: [
            { text: "$6$", feedback: "Remember the reflection from the minus sign." },
            { text: "$-3$", feedback: "Also double the height." },
            { text: "$1$", feedback: "The outside operation is multiplication." },
            { text: "$-6$", correct: true, feedback: "Multiply 3 by $-2$ to get $-6$." },
          ],
        },
        {
          question: "For $g(x)=f(2x)$, where does the old input 8 occur?",
          choices: [
            { text: "$16$", feedback: "Solve $2x=8$ by dividing." },
            { text: "$4$", correct: true, feedback: "At 4 the inside gives $2(4)=8$." },
            { text: "$6$", feedback: "The 2 multiplies the input." },
            { text: "$10$", feedback: "Undo multiplication by 2." },
          ],
        },
      ],
      takeaways: [
        "Set the new inside expression equal to the old input.",
        "Apply operations outside the function directly to the old height.",
        "Negating the output reflects a graph across the horizontal axis.",
      ],
    },
    check: {
      question: "Where does $(6,2)$ move on $y=f(3x)+4$?",
      solution: "Solve $3x=6$ and add 4 to the height. The new point is $(2,6)$.",
    },
  },
  {
    slug: "composing-functions",
    title: "Composing functions in the right order",
    skillCode: "FUNC.COMPOSITION",
    related: ["function-notation", "function-inputs", "function-transformations"],
    intro: "Follow an input through two functions and explain why changing the order can change the result.",
    sections: [
      {
        title: "Which rule receives the starting number?",
        text: "Let $f(x)=x+3$ and $g(x)=2x$. In $g(f(4))$, the 4 sits inside $f$, so add 3 first. Doubling afterward doubles the extra 3 as well. Reverse the order and the extra 3 gets added only once. Follow the middle number in each picture.",
        diagram: "machineOrder",
      },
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
      title: "Run the same two rules in both orders",
      question: "For $f(x)=x+3$ and $g(x)=2x$, compare $g(f(4))$ and $f(g(4))$.",
      steps: [
        "Start with the inner rule. For $g(f(4))$, the intermediate result is $f(4)=7$. Then $g(7)=14$.",
        "For $f(g(4))$, first get $g(4)=8$. Then $f(8)=11$.",
        "The difference is 3 because the first order doubles the added 3.",
      ],
    },
    moreExamples: [{
      title: "Apply a discount and a coupon",
      question: "A store takes 20% off and then subtracts a 5-dollar coupon. How much is an item originally priced at 60 dollars?",
      steps: [
        "Write $D(p)=0.8p$ and $C(p)=p-5$. The rule is $C(D(p))=0.8p-5$.",
        "At 60 dollars the customer pays $48-5=43$. Reversing the order would give $0.8(55)=44$.",
      ],
    }],
    pitfall: "The symbol between the function names indicates composition. Multiplying the two outputs gives a different operation.",
    lesson: {
      quick: {
        question: "Which function acts first in $f(g(5))$?",
        choices: [
          { text: "$f$", feedback: "The outer function waits for its input." },
          { text: "$g$", correct: true, feedback: "The 5 goes directly into $g$." },
          { text: "Both at once", feedback: "One rule needs the output of the other." },
          { text: "Whichever is simpler", feedback: "The parentheses decide the order." },
        ],
      },
      review: [
        {
          question: "If $g(2)=6$ and $f(x)=x+1$, what is $f(g(2))$?",
          choices: [
            { text: "$2$", feedback: "That is the starting input." },
            { text: "$3$", feedback: "Apply $f$ to the output 6." },
            { text: "$6$", feedback: "This is the intermediate value." },
            { text: "$7$", correct: true, feedback: "Feed 6 into $f$ and add 1." },
          ],
        },
        {
          question: "If $f(x)=x^2$ and $g(x)=x+1$, what is $f(g(x))$?",
          choices: [
            { text: "$(x+1)^2$", correct: true, feedback: "The square applies to the whole inner result." },
            { text: "$x^2+1$", feedback: "This applies $f$ first." },
            { text: "$2(x+1)$", feedback: "Square the result instead of doubling it." },
            { text: "$x^2+x$", feedback: "Multiply $x+1$ by itself." },
          ],
        },
        {
          question: "Which output of $g$ cannot be used in $\\sqrt{g(x)}$ over the reals?",
          choices: [
            { text: "$0$", feedback: "The square root of zero is zero." },
            { text: "$1$", feedback: "The square root of 1 is 1." },
            { text: "$-1$", correct: true, feedback: "The input to a real square root must be nonnegative." },
            { text: "$4$", feedback: "The square root of 4 is 2." },
          ],
        },
      ],
      takeaways: [
        "Start with the innermost input.",
        "Pass the whole result into the next rule.",
        "Check that the intermediate value belongs to the next function’s domain.",
      ],
    },
    check: {
      question: "For $f(x)=\\sqrt x$ and $g(x)=x-4$, what is the domain of $f(g(x))$?",
      solution: "The square root receives $x-4$. Requiring $x-4\\ge0$ gives $[4,\\infty)$.",
    },
  },
  {
    slug: "polynomial-graphs",
    title: "Polynomial graphs, multiplicity, and end behavior",
    skill: "Nonlinear functions",
    skillCode: "FUNC.POLYNOMIAL",
    related: ["factor-and-remainder-theorems", "reading-graph-features", "polynomial-operations"],
    intro: "Predict what happens at each zero and where the two ends of a polynomial graph point.",
    sections: [
      {
        title: "Does the sign change?",
        text: "The multiplicity of a zero counts how many times its factor occurs. In $y=x^2$, zero has multiplicity 2. Both $-1$ and 1 give positive heights, so the graph turns at the axis. In $y=x^3$, zero has multiplicity 3. The heights switch from negative to positive, so the graph crosses even though it flattens at zero.",
        diagram: "crossOrTurn",
      },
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
      title: "Read the powers of the factors",
      question: "Where does $P(x)=(x-2)^2(x+1)$ touch or cross the axis?",
      steps: [
        "The factors vanish at 2 and $-1$.",
        "At 2 the squared factor has even multiplicity, so the graph touches and turns.",
        "At $-1$ the factor $x+1$ occurs once. Its sign changes and the graph crosses. The leading term is $x^3$, so the left tail points down and the right tail up.",
      ],
    },
    moreExamples: [{
      title: "Sketch a cubic with a negative leading term",
      question: "Sketch the key features of $p(x)=-(x+2)^2(x-1)$.",
      steps: [
        "At $-2$ the factor is squared, so the graph touches. At 1 it crosses. At zero the height is 4.",
        "The leading term is $-x^3$. The left tail rises and the right tail falls. The graph stays above the axis on either side of $-2$ nearby.",
      ],
    }],
    pitfall: "A repeated zero can still be a crossing. Check whether its multiplicity is odd or even.",
    lesson: {
      quick: {
        question: "What does $y=(x-4)^2$ do at $x=4$?",
        choices: [
          { text: "Crosses upward", feedback: "The square stays nonnegative on both sides." },
          { text: "Crosses downward", feedback: "The graph stays above the axis nearby." },
          { text: "Has a hole", feedback: "Polynomials are defined at every real input." },
          { text: "Touches and turns", correct: true, feedback: "The repeated factor has even multiplicity." },
        ],
      },
      review: [
        {
          question: "What is the multiplicity of 2 in $(x-2)^3(x+5)$?",
          choices: [
            { text: "$1$", feedback: "The first factor repeats." },
            { text: "$2$", feedback: "2 is the zero itself." },
            { text: "$3$", correct: true, feedback: "The factor $x-2$ occurs three times." },
            { text: "$4$", feedback: "4 is the degree of the entire polynomial." },
          ],
        },
        {
          question: "Which way do the ends of $y=-x^4+2$ point?",
          choices: [
            { text: "Both down", correct: true, feedback: "Even degree gives matching ends and the leading minus points them down." },
            { text: "Both up", feedback: "Check the leading minus." },
            { text: "Left down, right up", feedback: "An even degree gives matching ends." },
            { text: "Left up, right down", feedback: "Opposite ends require odd degree." },
          ],
        },
        {
          question: "Which graph crosses the axis at zero?",
          choices: [
            { text: "$y=x^2$", feedback: "The square touches and turns." },
            { text: "$y=x^3$", correct: true, feedback: "The cube changes sign at zero." },
            { text: "$y=x^4$", feedback: "A fourth power is nonnegative on both sides." },
            { text: "$y=x^2+1$", feedback: "This curve stays above the axis." },
          ],
        },
      ],
      takeaways: [
        "Find each zero and count the copies of its factor.",
        "Even multiplicity gives a turn at the axis. Odd multiplicity gives a crossing.",
        "The leading coefficient sets the right tail’s direction. Degree tells you whether the tails agree.",
      ],
    },
    check: {
      question: "How does $(x-3)^3(x+1)$ behave at 3 and at the two ends?",
      solution: "The triple root makes it cross at 3. Its positive fourth-degree leading term sends both ends up.",
    },
  },
  {
    slug: "exponential-versus-linear",
    title: "Recognizing exponential and linear growth",
    skill: "Nonlinear functions",
    skillCode: "FUNC.EXPONENTIAL",
    related: ["exponential-growth-and-decay", "comparing-functions", "linear-functions"],
    intro: "Use equally spaced observations to decide whether a quantity grows by adding or multiplying.",
    sections: [
      {
        title: "Two patterns can start the same way",
        text: "Two clubs each start with 5 members and reach 10 the next week. One adds five members each week. The other doubles its membership each week. Both rules fit the first two counts. Switch between them and look at week 2, when the predictions first disagree.",
        diagram: "growthBars",
      },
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
      title: "Use a third count to choose a model",
      question: "A club has 5, 10 and 15 members in weeks 0, 1 and 2. Which model fits, and what does it predict for week 3?",
      steps: [
        "The increases are $10-5=5$ and $15-10=5$.",
        "The ratios are $10/5=2$ and $15/10=1.5$. The multiplier changed.",
        "Use the linear rule $M(t)=5+5t$. Week 3 gives $5+15=20$ members.",
      ],
    },
    moreExamples: [{
      title: "Predict with a constant multiplier",
      question: "A population has values 80, 120, and 180 at months 0, 1, and 2. Predict month 3 under the matching model.",
      steps: [
        "The differences are 40 and 60. Both ratios are 1.5, so an exponential model is $P(t)=80(1.5)^t$.",
        "Multiply 180 by 1.5 to get 270. The increase from month 2 to month 3 is 90.",
      ],
    }],
    pitfall: "A growth factor of 1.5 represents a 50% increase. The initial 100% is already included.",
    lesson: {
      quick: {
        question: "A club starts at 5 members and doubles each week. How many members are there after two weeks?",
        choices: [
          { text: "$10$", feedback: "10 is the count after one week." },
          { text: "$20$", correct: true, feedback: "Two doublings give 5, then 10, then 20." },
          { text: "$15$", feedback: "15 comes from adding 5 each week." },
          { text: "$25$", feedback: "Multiply by 2 twice." },
        ],
      },
      review: [
        {
          question: "Which sequence has a constant difference?",
          choices: [
            { text: "$3,7,11$", correct: true, feedback: "Both jumps add 4." },
            { text: "$3,6,12$", feedback: "The jumps are 3 and 6." },
            { text: "$2,5,9$", feedback: "The jumps are 3 and 4." },
            { text: "$4,8,10$", feedback: "The jumps are 4 and 2." },
          ],
        },
        {
          question: "What is the weekly multiplier for counts of 6, 18 and 54 in consecutive weeks?",
          choices: [
            { text: "$12$", feedback: "12 is the first difference." },
            { text: "$6$", feedback: "6 is the starting count." },
            { text: "$2$", feedback: "Doubling 6 would give 12." },
            { text: "$3$", correct: true, feedback: "Both $18/6$ and $54/18$ equal 3." },
          ],
        },
        {
          question: "A value drops by 10% each month. Which factor gives next month’s value?",
          choices: [
            { text: "$1.1$", feedback: "That models a 10% increase." },
            { text: "$0.1$", feedback: "This is the fraction lost." },
            { text: "$0.9$", correct: true, feedback: "You keep 90% of the current value." },
            { text: "$-0.1$", feedback: "Multiply by the fraction that remains." },
          ],
        },
      ],
      takeaways: [
        "Compare changes across equal time intervals.",
        "A constant difference fits a linear model.",
        "A constant positive ratio between consecutive positive amounts fits an exponential model.",
      ],
    },
    check: {
      question: "An amount falls from 200 to 128 over two equal periods by the same percent each period. Find the factor.",
      solution: "The two-period factor is $128/200=0.64$. Its positive square root is 0.8, a 20% decrease each period.",
    },
  },
];
