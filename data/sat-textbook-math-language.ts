import type { Chapter } from "./sat-textbook.ts";
import { check } from "./foundation-questions.ts";
import { languageSets } from "./math-language-practice.ts";

export const mathLanguage: Chapter[] = [
  {
    slug: "translating-words-into-math",
    title: "Translating words into math",
    skillCode: null,
    leadVideo: { title: "Writing expressions from a word problem · Khan Academy", url: "https://www.youtube.com/watch?v=IEKU6tubTEw" },
    supplementaryVideos: [{ title: "Writing an inequality from word problems", url: "https://www.youtube.com/watch?v=OSwKV-Qpe5c" }],
    foundationSets: languageSets.words,
    related: ["variables-and-terms", "reading-math-notation", "linear-word-problems"],
    intro: "Two friends each buy a notebook. One delivery fee covers both books. Would you double the fee too? The words tell you which amounts repeat and which happen once.",
    sections: [
      {
        title: "Decide what repeats",
        text: "Let $x$ be the price of one notebook in dollars. Two notebooks and one delivery fee of 3 dollars cost $2x+3$. If each notebook ships separately for 3 dollars, the cost becomes $2(x+3)$. The parentheses put the fee inside the repeated group.",
        diagram: "wordGroups",
      },
      {
        title: "Find the starting amount",
        text: "Read “four less than a number” as a direction. Start with the number, then remove 4. That gives $x-4$. In “a number subtracted from four,” the starting amount is 4, giving $4-x$. Try 10 for the number. Four less than 10 should be 6.",
      },
      {
        title: "Keep the units with the numbers",
        text: "A rate tells you how much goes with one unit. If a printer makes 12 pages per minute, multiply by $m$ minutes to get $12m$ pages. To find how many minutes it takes to print $p$ pages, divide the pages by the rate and write $p/12$.",
      },
      {
        title: "Choose a relationship",
        text: "An expression describes an amount. An equation says two amounts match. An inequality describes a limit. If a ride costs $4+2m$ dollars and your budget is 18 dollars, spending exactly 18 is allowed. Write $4+2m\\le18$. Test a value just beyond the limit to check the direction.",
        table: {
          headers: ["Words", "Math", "Is 8 allowed?"],
          rows: [["Exactly 8","$x=8$","Yes"],["At least 8","$x\\ge8$","Yes"],["More than 8","$x>8$","No"],["At most 8","$x\\le8$","Yes"],["Fewer than 8","$x<8$","No"]],
          caption: "Use the boundary itself to decide whether equality belongs.",
        },
      },
    ],
    example: {
      title: "Compare two people",
      question: "Maya has 5 fewer cards than twice the number Leo has. If Leo has $n$ cards and Maya has 17, how many does Leo have?",
      steps: [
        "Twice Leo’s count is $2n$. Remove 5 to describe Maya’s count, $2n-5$.",
        "Set it equal to 17. Add 5 to both sides of $2n-5=17$ to get $2n=22$, so $n=11$.",
        "Read the story again. Twice 11 is 22 and five fewer is 17.",
      ],
    },
    moreExamples: [{
      title: "Work with a spending limit",
      question: "A fair charges 6 dollars for admission and 4 dollars per ride. With 25 dollars, what is the greatest number of rides you can buy?",
      steps: [
        "Let $r$ count rides. Admission is paid once, so $6+4r\\le25$.",
        "Subtract 6 and divide by 4 to get $r\\le4.75$. You can buy only whole rides.",
        "Four rides cost 22 dollars including admission. Five cost 26 dollars. The maximum is 4.",
      ],
    }],
    pitfall: "The order of the words can hide the starting amount. Ask what gets reduced or divided, and try a small number to check your expression.",
    lesson: {
      quick: check("Which expression means three less than $n$?", "B",
        ["$3-n$", "This starts at 3 and removes n."], ["$n-3$", "Start at n and subtract 3."],
        ["$n+3$", "This makes the number larger."], ["$3n$", "This takes three copies of n."]),
      review: [
        check("Which expression means twice the sum of $x$ and 4?", "D",
          ["$2x+4$", "Only x is doubled here."], ["$x+8$", "Only 4 is doubled here."],
          ["$2x+2$", "Each group needs a 4."], ["$2(x+4)$", "Parentheses make the entire sum repeat twice."]),
        check("A taxi charges 5 dollars once and 2 dollars per mile. What is the cost for $m$ miles?", "A",
          ["$5+2m$", "Only the two-dollar charge repeats."], ["$5m+2$", "This repeats the starting fee."],
          ["$7m$", "That charges both amounts every mile."], ["$5+m$", "One mile adds 2 dollars."]),
        check("A room holds at most 12 people. Which rule applies to the count $p$?", "C",
          ["$p<12$", "This would turn away the twelfth person."], ["$p\\ge12$", "That makes 12 the minimum."],
          ["$p\\le12$", "Twelve is allowed and any larger count is too many."], ["$p=12$", "Smaller groups can enter too."]),
      ],
      takeaways: ["Name the variable and its units.", "Group amounts that repeat together.", "Test the boundary and a nearby value."],
    },
    check: { question: "A repair bill of 53 dollars includes a flat fee of 8 dollars and three equal hourly charges. What was the hourly rate?",
      solution: "Write $8+3h=53$. The three hours cost 45 dollars after removing the fee. Divide by 3 to get 15 dollars per hour." },
  },
  {
    slug: "reading-math-notation",
    title: "Reading mathematical notation",
    skillCode: null,
    leadVideo: { title: "How to read an inequality · Math with Mr. J", url: "https://www.youtube.com/watch?v=0hgrUP0qwSw" },
    supplementaryVideos: [{ title: "An introduction to absolute value equations · Math with Mr. J", url: "https://www.youtube.com/watch?v=cOPVyzw8hg8" }],
    foundationSets: languageSets.notation,
    related: ["translating-words-into-math", "absolute-value-distance", "compound-inequalities", "function-notation"],
    intro: "A pool sign says swimmers must be at least 2 meters from a diving board. Does exactly 2 meters count? One small line under a comparison symbol decides.",
    sections: [
      {
        title: "Read the comparison aloud",
        text: "The pointed end of $<$ or $>$ faces the smaller value. Read $x>2$ as “x is greater than two.” The extra bar in $x\\ge2$ allows equality. On a number line, a filled circle includes the endpoint and an open circle leaves it out. The arrow shows which other numbers work.",
        diagram: "boundaryMarks",
      },
      {
        title: "Read both conditions",
        text: "In $-1<x\\le4$, the middle number has two jobs. It must be greater than $-1$ and less than or equal to 4. The value 4 passes both tests. The value $-1$ fails the first. Reversing the reading direction keeps the meaning if you flip the symbol, so $2<x$ also means $x>2$.",
      },
      {
        title: "Recognize equality and estimates",
        text: "An equals sign connects values that match exactly. The symbol $\\ne$ means “is different from.” Use $\\approx$ for an approximation. For instance, $1/3\\approx0.33$ but $1/3\\ne0.33$. Keep the exact value while you calculate.",
      },
      {
        title: "Find where an operation begins and ends",
        text: "A fraction bar groups its entire top and bottom. Absolute value bars give distance from zero, so $|-5|=5$. A square root sign asks for the nonnegative square root. Read the whole expression under its horizontal bar before taking the root.",
        table: {
          headers: ["Notation", "How to read it", "Value"],
          rows: [["$3(2+4)$","Multiply 3 by the sum","18"],["$\\frac{8+4}{2}$","Divide the sum by 2","6"],["$|2-7|$","Distance between 2 and 7","5"],["$\\sqrt{9+7}$","Square root of the sum","4"]],
          caption: "Read the group first, then apply the outside operation.",
        },
      },
      {
        title: "Know what the question asks for",
        text: "If $f$ names a function, $f(3)$ means the output for input 3. If $f(x)=2x+5$, then $f(3)=11$. A number next to parentheses, as in $2(3)$, means multiplication instead. Use the definition given in the question.",
      },
    ],
    example: {
      title: "Check the two ends",
      question: "Which integers satisfy $-2\\le x<2$?",
      steps: [
        "The left comparison includes $-2$, so begin there.",
        "The right comparison excludes 2. The last allowed integer is 1.",
        "List the integers in order. They are $-2$, $-1$, 0 and 1.",
      ],
    },
    moreExamples: [{
      title: "Read a distance",
      question: "If $|x-4|=3$, which values of $x$ work?",
      steps: [
        "The bars mean the distance between x and 4 is three units.",
        "Move three left of 4 to get 1 or three right to get 7.",
        "Check both. $|1-4|=|-3|=3$ and $|7-4|=|3|=3$.",
      ],
    }],
    pitfall: "The square root symbol gives one nonnegative value, so $\\sqrt{25}=5$. The equation $x^2=25$ asks for every value whose square is 25, so both 5 and $-5$ work.",
    lesson: {
      quick: check("Which statement includes 2 and all greater numbers?", "C",
        ["$x>2$", "This leaves out exactly 2."], ["$x\\le2$", "This includes numbers to the left of 2."],
        ["$x\\ge2$", "The bar includes 2 and the comparison allows larger values."], ["$x=2$", "Only the endpoint works here."]),
      review: [
        check("Which value satisfies $1<x\\le3$?", "A",
          ["3", "Three is above 1 and equal to the allowed upper limit."], ["1", "The smaller endpoint is open."],
          ["0", "The value must exceed 1."], ["4", "The upper limit is 3."]),
        check("What does $a\\ne b$ say?", "D",
          ["a is larger", "Either value could be larger."], ["a is smaller", "The symbol gives no order."],
          ["The values match", "The slash through the equals sign rules that out."], ["The values differ", "The sign rules out equality."]),
        check("What is $|3-8|$?", "B",
          ["$-5$", "This is the number inside the bars. Take its distance from zero."], ["5", "The distance from negative five to zero is five."],
          ["11", "Subtract inside the bars first."], ["0", "Only zero has zero distance from zero."]),
      ],
      takeaways: ["Read comparisons in words and check equality.", "Test both sides of a chained inequality.", "Identify the entire group before calculating."],
    },
    check: { question: "If $f(x)=|x-6|$, what is $f(2)$ and is it less than 4?",
      solution: "Substitute 2 to get $|2-6|=|-4|=4$. It equals 4, so the strict comparison $f(2)<4$ is false." },
  },
  {
    slug: "sat-answer-entry",
    title: "Entering answers on SAT Math",
    skillCode: null,
    leadVideo: { title: "Student-produced response instructions · Settele Tutoring", url: "https://www.youtube.com/watch?v=wUVxI6Lw7KI" },
    supplementaryVideos: [{ title: "Using fractions for SAT numeric answers", url: "https://www.youtube.com/watch?v=i_1dcVOa18o" }],
    reference: { title: "College Board directions · PDF, page 7", url: "https://satsuite.collegeboard.org/media/pdf/english-sat-test-directions-bb.pdf#page=7" },
    foundationSets: languageSets.entry,
    related: ["fractions-and-mixed-numbers", "simplifying-fractions", "percentages", "reading-math-notation"],
    intro: "You solved a problem and got five sixths. The calculator shows a long string of threes. What should you type? The short fraction 5/6 keeps the exact value and fits easily.",
    sections: [
      {
        title: "Count the characters",
        text: "In a student-produced response, you type a number. You have five characters for the value. A negative answer gets room for a leading minus, making six characters in all. A decimal point or fraction slash uses one space. Try the entries below to see which spaces they use.",
        diagram: "responseBoxes",
      },
      {
        title: "Answer the exact question",
        text: "Read the last sentence before typing. If $x=6$ and the problem asks for $2x$, enter 12. If the question allows several correct values, choose one. Leave off labels, units, commas and currency or percent signs. For a price of 1,250 dollars, type 1250.",
      },
      {
        title: "Keep a short fraction exact",
        text: "Write one numerator, a slash and one denominator. Change a mixed number into an improper fraction or a decimal. For example, two and a quarter becomes 9/4 or 2.25. Typing 21/4 would mean twenty-one fourths. If a fraction is too long, use its decimal value.",
      },
      {
        title: "Handle a decimal that keeps going",
        text: "A decimal that ends and fits can stay as it is. When a decimal is too long, keep digits through the fourth digit, counting a written leading zero. Either cut off the remaining digits or use the next digit to round. The point takes a character but never counts as a digit.",
        table: {
          headers: ["Value", "Fits", "Why"],
          rows: [["$3/8$","3/8 or .375","Both are exact."],["$2/3$",".6666 or .6667","Omit the leading zero and keep four decimal places."],["$2/3$","0.666 or 0.667","The written zero takes one digit."],["$-1/3$","-1/3 or -.3333","The minus uses the extra space."]],
          caption: "For two thirds, .67 stops too early. An exact answer like .5 needs no padding.",
        },
      },
      {
        title: "Separate a percent from its decimal",
        text: "If the prompt asks what percent of 80 is 12, compute $12/80=0.15$ and multiply by 100. Enter 15. If the prompt asks for the proportion as a decimal, enter 0.15. The wording determines which value to enter.",
      },
    ],
    example: {
      title: "Enter a negative mixed number",
      question: "Your result is negative two and a half. What can you type?",
      steps: [
        "Two wholes make four halves. One more half gives five halves.",
        "Apply the minus to the whole amount. The entry -5/2 uses four characters.",
        "The decimal -2.5 also fits. Choose one of these exact answers.",
      ],
    },
    moreExamples: [{
      title: "Shorten a long fraction",
      question: "The answer is $125/384$. How can you enter it as a decimal?",
      steps: [
        "The fraction needs seven characters. Division gives $0.3255208\\ldots$.",
        "Omit the zero before the decimal point. Keep the first four digits to enter .3255.",
        "With the leading zero, keep three places after the point. The next digit is 5, so rounding gives 0.326.",
      ],
    }],
    pitfall: "A short decimal is fine when it is exact. For a repeating result, stopping at two decimal places can lose credit. Use a short exact fraction when you can.",
    lesson: {
      quick: check("Which entry gives two and a half in an accepted SAT answer format?", "D",
        ["21/2", "This divides 21 by 2."], ["2 1/2", "Convert the mixed number before typing."],
        ["2.05", "Five hundredths is smaller than half."], ["5/2", "Five halves equal two and a half."]),
      review: [
        check("Which decimal represents two thirds to the required precision and fits the five spaces in the answer box?", "C",
          [".67", "There is still space for more digits of this repeating answer."], ["0.66", "This leaves an unused space."],
          [".6667", "Rounding the fourth 6 upward fills the five spaces."], [".66667", "The point and five digits need six spaces."]),
        check("A problem asks for the number of dollars. The total is 1,200 dollars. What do you enter?", "B",
          ["1,200", "Remove the thousands separator."], ["1200", "The four digits give the requested amount."],
          ["1200 dollars", "Omit the unit."], ["1.2", "The prompt asks for the full amount in dollars."]),
        check("A question asks for one solution of $x^2=9$. Which entry works?", "A",
          ["-3", "Substitute the entire number. $(-3)^2=9$, so this one solution is enough."], ["3, -3", "Select just one of the solutions."],
          ["±3", "Use a single numeric value."], ["9", "Nine squared is 81."]),
      ],
      takeaways: ["Enter one value in the units requested.", "Use an exact fraction or decimal when it fits.", "For a long decimal, count digits and characters separately."],
    },
    check: { question: "A student types -0.33 for negative one third. Give an exact entry and a decimal entry that use the available space correctly.",
      solution: "The exact entry is -1/3. For a decimal, -0.333 uses all six spaces. Leaving out the leading zero also allows -.3333." },
  },
];
