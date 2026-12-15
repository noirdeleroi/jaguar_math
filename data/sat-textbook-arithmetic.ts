import type { Chapter, ConceptQuestion } from "./sat-textbook.ts";
import { arithmeticSets } from "./foundation-practice.ts";

type Option = [text: string, feedback: string];
function check(question: string, key: "A" | "B" | "C" | "D", ...options: [Option, Option, Option, Option]): ConceptQuestion {
  return {
    question,
    choices: options.map(([text, feedback], i) => ({
      text, feedback, ...("ABCD"[i] === key ? { correct: true as const } : {}),
    })),
  };
}

const factorsVideo = { title: "Factors vs. multiples · Math with Mr. J", url: "https://www.youtube.com/watch?v=N_S_wrN8ue8" };
const primeVideo = { title: "Prime factorization · Math with Mr. J", url: "https://www.youtube.com/watch?v=EXU4ai9aViE" };

export const arithmeticLessons: Chapter[] = [
  {
    slug: "factors-and-multiples",
    title: "Factors, multiples and prime numbers",
    skillCode: null,
    leadVideo: factorsVideo,
    supplementaryVideos: [primeVideo],
    foundationSets: arithmeticSets.factors,
    related: ["gcf-and-lcm", "perfect-squares-and-cubes", "factoring-quadratics"],
    intro: "You have 12 tiles. Can you arrange them in equal rows of 4? What about rows of 5? A complete rectangle tells you exactly which numbers divide 12 evenly.",
    sections: [
      {
        title: "Look for full rows",
        text: "A factor is a whole number that divides another number without a remainder. In $3\\times4=12$, both 3 and 4 are factors of 12. Read the same fact the other way and 12 is a multiple of both 3 and 4. In this lesson we list positive factors and positive multiples.",
        diagram: "factorRows",
      },
      {
        title: "Find all the pairs",
        text: "Try row lengths 1, 2, 3 and so on. Each time the division comes out evenly, record both the row length and the number of rows. Once those numbers start swapping places, you have all the pairs. For a square such as 16, count the middle factor in $4\\times4$ only once.",
      },
      {
        title: "Test divisibility quickly",
        text: "An even last digit means the number is divisible by 2. A last digit of 0 or 5 means it is divisible by 5. For 3, add the digits. In 132 they add to $1+3+2=6$, a multiple of 3, so 132 is divisible by 3. To list multiples of 3, start at 3 and keep adding 3.",
      },
      {
        title: "Break a number into primes",
        text: "A prime number has exactly two positive factors, 1 and itself. The number 1 has only one factor. A whole number greater than 1 with more than two factors is composite. Split a composite number into a product and keep splitting until every factor is prime. Keep repeated factors, since each one contributes to the product.",
      },
    ],
    example: {
      title: "List every factor of 12",
      question: "Which positive row lengths make complete rectangles with 12 tiles?",
      steps: [
        "One row of 12 and two rows of 6 give the pairs $(1,12)$ and $(2,6)$.",
        "Three rows of 4 give $(3,4)$. Four rows of 3 repeat that pair.",
        "Read both numbers in every pair. The factors are 1, 2, 3, 4, 6 and 12.",
      ],
    },
    moreExamples: [{
      title: "Use prime factors to test a claim",
      question: "Is 84 a multiple of 14?",
      steps: [
        "Split $84=7\\times12$. Next split $12=2\\times2\\times3$.",
        "Since $14=2\\times7$, take one 2 and the 7 from the product.",
        "The remaining $2\\times3$ gives 6. We can write $84=14\\times6$, so yes.",
      ],
    }],
    pitfall: "Keep the direction straight. You can divide 20 by 5 evenly, so 5 is a factor of 20 and 20 is a multiple of 5.",
    lesson: {
      quick: check("Which number is a factor of 12?", "C",
        ["5", "Two groups of 5 leave 2 tiles."], ["8", "One group of 8 leaves 4 tiles."],
        ["4", "Three groups of 4 make exactly 12."], ["24", "24 is a multiple of 12. It is too large to be a positive factor."]),
      review: [
        check("Which number is a multiple of 7?", "B",
          ["1", "1 divides 7, so it is a factor."], ["28", "Four groups of 7 make 28."],
          ["27", "This is one short of four groups of 7."], ["15", "Two groups of 7 make 14, leaving 1."]),
        check("Which number is prime?", "D",
          ["1", "A prime needs two different positive factors."], ["9", "The factor 3 also divides 9."],
          ["15", "You can split 15 into 3 times 5."], ["13", "Only 1 and 13 divide it evenly."]),
        check("Which is the complete prime factorization of 18?", "A",
          ["$2\\times3\\times3$", "These three primes multiply to 18."], ["$2\\times9$", "Split the 9 into two 3s."],
          ["$3\\times6$", "The 6 can still be split into 2 and 3."], ["$2\\times3$", "That product gives 6. You need another factor of 3."]),
      ],
      takeaways: ["Find factors by dividing and record them in pairs.", "Make multiples by multiplying.", "A complete prime factorization keeps every repeated prime."],
    },
    check: { question: "A number between 30 and 40 is divisible by both 3 and 4. What is it?",
      solution: "The multiples of 4 in that gap are 32 and 36. Only 36 has a digit sum divisible by 3." },
  },
  {
    slug: "gcf-and-lcm",
    title: "Greatest common factor and least common multiple",
    skillCode: null,
    leadVideo: { title: "GCF and LCM explained · Math with Mr. J", url: "https://www.youtube.com/watch?v=zvaxUJOv6jM" },
    supplementaryVideos: [factorsVideo],
    foundationSets: arithmeticSets.common,
    related: ["factors-and-multiples", "simplifying-fractions", "fractions-and-mixed-numbers"],
    intro: "The numbers 8 and 12 can lead to two different answers. How many identical kits can you make from 8 counters and 12 blocks? When will timers that ring every 8 and 12 minutes next ring together?",
    sections: [
      {
        title: "Decide what the answer represents",
        text: "For identical kits, the number of kits must divide each supply exactly. Choose the largest shared divisor, called the greatest common factor (GCF). For timers, the elapsed time must be a multiple of both periods. Choose the smallest positive shared multiple, called the least common multiple (LCM). Switch the picture to compare.",
        diagram: "commonGroups",
      },
      {
        title: "List multiples to find a meeting time",
        text: "One timer rings at 8, 16, 24 and 32 minutes. The other rings at 12, 24 and 36 minutes. The first match after the start is 24. Check by dividing. One timer has completed three cycles and the other has completed two.",
      },
      {
        title: "Use prime factors for larger numbers",
        text: "Write $8=2\\times2\\times2$ and $12=2\\times2\\times3$. Pair up matching primes. The two shared 2s give the GCF of 4. For the LCM, take all three 2s needed by 8 and the extra 3 needed by 12. Their product is 24. Count each matched pair just once.",
      },
      {
        title: "Connect this to fractions",
        text: "The GCF helps you reduce a fraction in one step. The LCM of two denominators tells you the fewest equal pieces per whole that can represent both fractions with their given denominators. For eighths and twelfths, divide each whole into 24 equal pieces.",
      },
    ],
    example: {
      title: "Pack as many identical kits as possible",
      question: "How many kits use all 8 counters and 12 blocks if each kit has the same contents?",
      steps: [
        "The possible kit counts for the counters are 1, 2, 4 and 8.",
        "For the blocks they are 1, 2, 3, 4, 6 and 12. The biggest number in both lists is 4.",
        "Divide both supplies by 4. Each kit gets 2 counters and 3 blocks.",
      ],
    },
    moreExamples: [{
      title: "Find the next departure together",
      question: "Two buses leave together at 9:00. One leaves every 12 minutes and the other every 18 minutes. When do they next leave together?",
      steps: [
        "The first route leaves after 12, 24 and 36 minutes. The second leaves after 18 and 36 minutes.",
        "The first common time is 36 minutes after the start.",
        "The question asks for a clock time. Add 36 minutes to get 9:36.",
      ],
    }],
    pitfall: "Multiplying the two numbers always gives a common multiple, but it can be too large. Multiplying 8 by 12 gives 96, even though the timers already meet at 24.",
    lesson: {
      quick: check("What is the GCF of 8 and 12?", "B",
        ["2", "Both are even, but a larger factor also works."], ["4", "Both divide evenly by 4, and no larger shared factor works."],
        ["8", "8 leaves a remainder when dividing 12."], ["24", "24 is a multiple of both numbers."]),
      review: [
        check("What is the LCM of 3 and 4?", "C",
          ["1", "1 is a shared factor."], ["7", "Adding the numbers gives 7, which neither divides."],
          ["12", "12 is the first positive number in both lists of multiples."], ["24", "24 works, but 12 comes first."]),
        check("Which operation finds the greatest number of identical bags using all 12 pens and 20 pencils?", "A",
          ["GCF", "The number of bags must divide both supplies."], ["LCM", "An LCM gives a shared multiple, too many bags here."],
          ["Addition", "32 counts all items without matching their types."], ["Subtraction", "The difference is 8, which cannot divide 12 evenly."]),
        check("What is the least common denominator for $1/6$ and $1/9$?", "D",
          ["3", "3 divides both denominators, but sixths cannot be rewritten as whole numbers of thirds."],
          ["9", "9 is not a multiple of 6."], ["54", "Both divide 54, but a smaller number works."],
          ["18", "18 is three groups of 6 and two groups of 9."]),
      ],
      takeaways: ["The greatest shared divisor gives the most identical groups.", "The least positive shared multiple gives the first repeat.", "Check which units the question asks for."],
    },
    check: { question: "A floor is 24 inches by 36 inches. What is the side length of the largest square tile that covers it with identical whole tiles in straight rows?",
      solution: "The side length must divide 24 and 36. Their GCF is 12, so the tiles have 12-inch sides. Two rows of three cover the floor." },
  },
  {
    slug: "simplifying-fractions",
    title: "Simplifying fractions and canceling factors",
    skillCode: null,
    leadVideo: { title: "Simplifying fractions step by step · Math with Mr. J", url: "https://www.youtube.com/watch?v=R-FXE3g8GpU" },
    relatedVideoSkills: ["NUM.FRACTIONS"],
    foundationSets: arithmeticSets.reduce,
    related: ["gcf-and-lcm", "fractions-and-mixed-numbers", "number-forms", "rational-expression-operations"],
    intro: "Maya eats 8 of the 12 pieces in a chocolate bar. Her friend says she ate two thirds of the bar. Could both descriptions be right?",
    sections: [
      {
        title: "Change the pieces, keep the amount",
        text: "The denominator counts equal pieces in one whole. The numerator counts the pieces you have. Grouping the pieces in pairs halves both counts. Each new piece is twice as big, so the amount stays the same. Switch from twelfths to sixths and then to thirds.",
        diagram: "fractionGroups",
      },
      {
        title: "Know when to stop",
        text: "A fraction is in simplest form when the only positive factor shared by its numerator and denominator is 1. You can divide by a common factor several times, or divide once by the greatest common factor. Keep dividing both counts by the same number.",
      },
      {
        title: "Cancel factors, keep sums together",
        text: "In $\\frac{3\\times5}{3\\times7}$ the matching factors give $3/3=1$, leaving $5/7$. In $\\frac{3+5}{3+7}$ the 3s are being added. Add first to get $8/10=4/5$. Crossing out the 3s would change the value.",
      },
      {
        title: "Check by rebuilding the original",
        text: "Multiply both parts of the simplified fraction by the number you divided by. If this rebuilds the original fraction, the two values match. A denominator must always be different from zero.",
      },
    ],
    example: {
      title: "Regroup the chocolate",
      question: "Write $8/12$ in simplest form.",
      steps: [
        "Group every two pieces together. This gives 4 shaded pairs out of 6 pairs.",
        "Group those pairs in twos again. You now have 2 out of 3 groups.",
        "The only factor shared by 2 and 3 is 1. The simplest form is $2/3$.",
      ],
    },
    moreExamples: [{
      title: "Simplify a fraction with a sum",
      question: "A team won 9 home games and 6 away games out of 25 games. What fraction of its games did it win?",
      steps: [
        "Count all wins first. The numerator is $9+6=15$.",
        "The fraction is $15/25$. Its greatest common factor is 5.",
        "Divide 15 and 25 by 5 to get $3/5$. Multiplying both by 5 recovers the original counts.",
      ],
    }],
    pitfall: "Subtracting the same number from the top and bottom changes most fractions. For example, subtracting 1 from both parts of $2/4$ gives $1/3$, even though $2/4$ is one half.",
    lesson: {
      quick: check("Which fraction equals $8/12$ in simplest form?", "D",
        ["$4/6$", "That is the right amount. Divide both counts by 2 once more."],
        ["$8/3$", "You divided only the denominator by 4."], ["$2/12$", "The bottom count also needs to be divided by 4."],
        ["$2/3$", "Dividing both 8 and 12 by 4 leaves no shared factor above 1."]),
      review: [
        check("Which fraction is already in simplest form?", "A",
          ["$5/8$", "The only common factor of 5 and 8 is 1."], ["$6/9$", "Both counts divide by 3."],
          ["$4/10$", "Both counts are even."], ["$7/21$", "Divide both counts by 7."]),
        check("If $12/18=k/3$, what is $k$?", "C",
          ["1", "One third would be 6 out of 18."], ["6", "6 is the divisor used to turn 18 into 3."],
          ["2", "Divide both counts by 6. The numerator becomes 2."], ["12", "When the denominator shrinks, the numerator must shrink in the same ratio."]),
        check("What is the value of $\\frac{2+4}{2+6}$?", "B",
          ["$2/3$", "Crossing out the added 2s changes the fraction."], ["$3/4$", "Add first to get 6 over 8, then divide both counts by 2."],
          ["$1/2$", "The numerator is 6, not half of 8."], ["$4/3$", "Keep the numerator on top. The original value is below 1."]),
      ],
      takeaways: ["Group equal pieces without changing the amount.", "Divide both parts by their GCF to reduce in one step.", "Only common factors of the entire numerator and denominator can cancel."],
    },
    check: { question: "A bracelet contains 12 red, 6 blue and 9 white beads. What fraction of all the beads are colored red or blue?",
      solution: "There are 18 red or blue beads out of 27 total. Dividing both by 9 gives $2/3$." },
  },
  {
    slug: "perfect-squares-and-cubes",
    title: "Perfect squares, cubes and their roots",
    skillCode: null,
    leadVideo: { title: "Square roots and cube roots · Math with Mr. J", url: "https://www.youtube.com/watch?v=Sjpkp8-0t1s" },
    relatedVideoSkills: ["ALG.RADICALS"],
    foundationSets: arithmeticSets.powers,
    related: ["factors-and-multiples", "signed-arithmetic", "simplifying-radicals", "pythagorean-distance"],
    intro: "Nine tiles make a square with three tiles along each edge. How many blocks would it take to build a solid cube three blocks wide, three deep and three tall?",
    sections: [
      {
        title: "From one layer to a solid",
        text: "The small raised number tells you how many copies of the base to multiply. A square with side 3 covers $3^2=3\\times3=9$ square units. Stack three layers of nine blocks to get $3^3=3\\times3\\times3=27$ cubic units.",
        diagram: "squareAndCube",
      },
      {
        title: "Read roots as a question",
        text: "A square root asks which nonnegative number, multiplied by itself, gives this value. So $\\sqrt{49}=7$. A cube root asks which number you can use as all three factors. Since $(-2)^3=-8$, the cube root of $-8$ is $-2$.",
        table: {
          caption: "Use these products to recognize familiar roots.",
          headers: ["Base", "Square", "Cube"],
          rows: Array.from({ length: 10 }, (_,i) => [String(i+1), String((i+1)**2), String((i+1)**3)]),
        },
      },
      {
        title: "Recognize perfect powers",
        text: "A perfect square is the square of an integer. A perfect cube is the cube of an integer. Some numbers belong to both groups. For example, $64=8^2$ and $64=4^3$. When a number is missing from the table, look for nearby squares or cubes to estimate its root.",
      },
      {
        title: "Separate a root from an equation",
        text: "The symbol $\\sqrt{25}$ asks for one value, 5. The equation $x^2=25$ asks for all numbers whose square is 25. It has two solutions, 5 and $-5$. In a length problem only the positive solution makes sense.",
      },
    ],
    example: {
      title: "Count the hidden blocks",
      question: "How many unit cubes fill a solid cube with edge length 4?",
      steps: [
        "The bottom layer has four rows of four blocks, so it contains 16 blocks.",
        "There are four such layers. Count $4\\times16=64$ unit cubes.",
        "Working backward, $\\sqrt[3]{64}=4$ gives the edge length.",
      ],
    },
    moreExamples: [{
      title: "Locate a root without a calculator",
      question: "A square garden has area 70 square meters. Between which consecutive whole numbers is its side length in meters?",
      steps: [
        "The side is $\\sqrt{70}$ meters. Find the squares just below and above 70.",
        "A side of 8 gives area 64. A side of 9 gives area 81.",
        "Since $64<70<81$, the side length is between 8 and 9 meters.",
      ],
    }],
    pitfall: "Read $4^3$ as three factors of 4. Multiplying 4 by 3 counts three groups of four, only 12 blocks.",
    lesson: {
      quick: check("How many unit cubes fill a cube with edge length 3?", "A",
        ["27", "Three layers of nine make 27."], ["9", "That counts one layer."],
        ["6", "Adding two edge lengths does not count the blocks."], ["18", "That counts only two layers of nine."]),
      review: [
        check("Which number is a perfect square?", "D",
          ["12", "12 lies between 9 and 16."], ["18", "18 lies between 16 and 25."],
          ["27", "27 is a perfect cube and lies between the squares 25 and 36."], ["36", "Six rows of six make 36."]),
        check("What is $\\sqrt{81}$?", "B",
          ["$-9$", "The square root symbol selects the nonnegative root."], ["9", "The number 9 is nonnegative and its square is 81."],
          ["40.5", "Halving 81 answers a division question."], ["$9$ and $-9$", "Both solve the equation $x^2=81$. The symbol asks for just one value."]),
        check("What is $\\sqrt[3]{125}$?", "C",
          ["25", "That is the number of blocks in just one layer of a cube with edge 5."],
          ["3", "The small 3 tells you how many equal factors to use."], ["5", "Five layers of 25 give 125."], ["15", "Cubing 15 would give more than 125."]),
      ],
      takeaways: ["A square counts area and a cube counts volume.", "Use the matching root to find an edge length.", "Nearby perfect squares help you estimate a square root."],
    },
    check: { question: "A cube has volume 216 cubic centimeters. What is the area of one face?",
      solution: "Since $6^3=216$, the edge is 6 cm. A face is a square with area $6^2=36$ square centimeters." },
  },
];
