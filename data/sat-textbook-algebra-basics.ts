import type { Chapter } from "./sat-textbook.ts";
import { check } from "./foundation-questions.ts";
import { algebraSets } from "./algebra-basics-practice.ts";

function video(title: string, id: string) {
  return { title, url: "https://www.youtube.com/watch?v=" + id };
}

export const algebraBasics: Chapter[] = [
  {
    slug: "variables-and-terms",
    title: "Variables, terms and coefficients",
    skillCode: null,
    leadVideo: video("Parts of an algebraic expression · Math with Mr. J", "ZXTZY-SzIK8"),
    supplementaryVideos: [video("Evaluating expressions · Math with Mr. J", "k-KiWkV81fQ")],
    foundationSets: algebraSets.terms,
    related: ["distributive-property", "combining-like-terms", "evaluating-expressions"],
    intro: "Three sealed bags hold the same number of beads. Two more beads sit on the table. Can you describe the total before you open a bag?",
    sections: [
      {
        title: "Give the unknown a name",
        text: "Let $x$ stand for the number of beads in one bag. A variable is a symbol for a value. Use the same value for every $x$ in a calculation. Writing $3x$ means three times that value, so the total is $3x+2$. Try changing the number of beads in each bag.",
        diagram: "termParts",
      },
      {
        title: "Read one term at a time",
        text: "An expression describes a value. At the outermost level, split it at addition or subtraction signs and keep each sign with the term that follows. In $5x-2y+8$, the three terms are $5x$, $-2y$ and $8$. A product such as $5x$ stays together. So does a group like $2(x+1)$ until you expand it.",
      },
      {
        title: "Find the numbers doing different jobs",
        text: "A coefficient is the number multiplying a variable part. The coefficient of $y$ in $-2y$ is $-2$. The term $8$ is a constant because it has no variable. A letter alone has an invisible coefficient of 1, so $x=1x$ and $-x=(-1)x$.",
      },
      {
        title: "Evaluate or solve?",
        text: "To evaluate $3x+2$ at $x=4$, replace the letter with 4 and calculate. An equation such as $3x+2=14$ says two values are equal. To solve it, find which value of $x$ makes that statement true.",
      },
    ],
    example: {
      title: "Read a rental price",
      question: "A bike rental costs $6+4h$ dollars for $h$ hours. What stays fixed, and what does a three-hour ride cost?",
      steps: [
        "The constant 6 is the starting fee. The coefficient 4 tells us each hour adds 4 dollars.",
        "Replace $h$ with 3. Multiply first to get $6+4(3)=6+12=18$ dollars.",
      ],
    },
    moreExamples: [{
      title: "Keep a negative input together",
      question: "Evaluate $-t+5$ when $t=-3$.",
      steps: [
        "The first term means $(-1)t$. Put the input in parentheses to get $(-1)(-3)+5$.",
        "Two negative factors give a positive product. The result is $3+5=8$.",
      ],
    }],
    pitfall: "In $7-3x$, the minus belongs to the second term. Keeping $-3x$ together preserves its meaning when you move it.",
    lesson: {
      quick: check("Which symbol is the variable in $4p+9$?", "B",
        ["4", "This counts copies of the variable."], ["$p$", "The value of p can change."],
        ["9", "The 9 stays fixed."], ["$4p$", "This is the whole variable term. Pick only its letter."]),
      review: [
        check("What is the coefficient of $m$ in $8-5m$?", "C",
          ["8", "That is the constant."], ["5", "Include the subtraction sign."],
          ["$-5$", "The term is negative five times m."], ["$m$", "This names the variable. Find its multiplier."]),
        check("How many terms does $2a+3b-1$ have?", "D",
          ["1", "The whole expression contains several parts."], ["2", "Include the constant as a term too."],
          ["5", "Keep each letter with its multiplier."], ["3", "The terms are $2a$, $3b$ and $-1$."]),
        check("What is $2x+3$ when $x=5$?", "A",
          ["13", "Twice 5 is 10, then add 3."], ["10", "Add the constant after multiplying."],
          ["16", "Only x gets multiplied by 2."], ["28", "The adjacent 2 and x mean multiplication."]),
      ],
      takeaways: ["Define what each letter measures.", "Keep each term with its sign.", "Use parentheses when substituting negative numbers."],
    },
    check: { question: "A rule has the form $ax+5$. At $x=3$ its value is 17. What is the coefficient $a$?",
      solution: "Subtract the fixed 5 from 17. Three copies of a give 12, so $a=4$." },
  },
  {
    slug: "distributive-property",
    title: "The distributive property",
    skillCode: null,
    leadVideo: video("The distributive property explained · Math with Mr. J", "Jkb1-ekHTg4"),
    supplementaryVideos: [video("An introduction to distribution · Math with Mr. J", "CTw40jSAUx0")],
    foundationSets: algebraSets.distribute,
    related: ["variables-and-terms", "combining-like-terms", "equivalent-expressions"],
    intro: "Three teams each get one pack of x cards and two extra cards. Count team by team or count all the packs first. Both ways should give the same total.",
    sections: [
      {
        title: "Count the same cards two ways",
        text: "One team gets $x+2$ cards. Three teams get $3(x+2)$. Separate the packs from the extras. Three packs give $3x$ cards and three pairs of extras give 6. The expressions $3(x+2)$ and $3x+6$ agree for every pack size.",
        diagram: "packTiles",
      },
      {
        title: "Multiply every term",
        text: "The distributive property says $a(b+c)=ab+ac$. With subtraction, carry the sign along, so $a(b-c)=ab-ac$. The factor outside the parentheses multiplies each term inside exactly once. This also works with three or more terms.",
      },
      {
        title: "Read a leading minus as a factor",
        text: "A minus directly before a group means multiplication by $-1$. In $-(x-4)$, multiplying $x$ by $-1$ gives $-x$. Multiplying $-4$ by $-1$ gives $+4$. Together they give $-x+4$.",
      },
      {
        title: "Run the rule backward",
        text: "Factoring pulls a common multiplier out of a sum. Both $8x$ and 12 contain a factor of 4, so $8x+12=4(2x+3)$. Divide each term by 4 to find what belongs inside. Expand again to check.",
      },
    ],
    example: {
      title: "Use a negative multiplier",
      question: "Expand $-3(2x-5)$.",
      steps: [
        "Multiply the first term to get $(-3)(2x)=-6x$.",
        "Multiply the signed constant to get $(-3)(-5)=15$. The result is $-6x+15$.",
        "Try $x=1$. Both $-3(2-5)$ and $-6+15$ give 9.",
      ],
    },
    moreExamples: [{
      title: "Keep an outside term separate",
      question: "Expand $7+2(3y+4)$ and simplify.",
      steps: [
        "Only 2 multiplies the group. Copy the 7, then write $7+6y+8$.",
        "The fixed amounts total 15. The expression becomes $6y+15$.",
      ],
    }],
    pitfall: "The expression $5(x+1)$ contains five copies of 1. Writing $5x+1$ loses four of them. Try $x=0$ to see the difference.",
    lesson: {
      quick: check("Expand $2(x+3)$.", "C",
        ["$2x+3$", "The 3 also gets doubled."], ["$x+6$", "Double the variable term too."],
        ["$2x+6$", "Multiply both terms by 2."], ["$5x$", "The 3 is a constant, so keep it separate from x."]),
      review: [
        check("Expand $4(y-2)$.", "A",
          ["$4y-8$", "Four copies of negative 2 give negative 8."], ["$4y+8$", "A positive multiplier keeps the minus."],
          ["$4y-2$", "Multiply the second term by 4 too."], ["$y-8$", "Each copy contains y. There are four copies."]),
        check("Which expression equals $-(x-6)$?", "D",
          ["$-x-6$", "The second term also changes sign."], ["$x+6$", "Multiply x by negative 1 too."],
          ["$x-6$", "The leading minus affects the whole group."], ["$-x+6$", "Both signs reverse under multiplication by negative 1."]),
        check("Factor 3 out of $6x+9$.", "B",
          ["$3(6x+3)$", "Divide the first term by 3 too."], ["$3(2x+3)$", "Expanding restores both original terms."],
          ["$3(2x+9)$", "Nine divided by 3 is 3."], ["$3(2x-3)$", "The original constant is positive."]),
      ],
      takeaways: ["Multiply every term inside the group.", "Include the sign of the outside factor.", "Check a factorization by expanding it."],
    },
    check: { question: "Find $k$ if $-2(3x+k)=-6x+10$ for every $x$.",
      solution: "The constant comes from $-2k$. Divide 10 by $-2$ to get $k=-5$. Expanding $-2(3x-5)$ confirms it." },
  },
  {
    slug: "combining-like-terms",
    title: "Combining like terms",
    skillCode: null,
    leadVideo: video("Combining like terms · Khan Academy", "CLWpkv6ccpA"),
    supplementaryVideos: [video("More complicated like terms · Khan Academy", "FNnmseBlvaY")],
    foundationSets: algebraSets.combine,
    related: ["variables-and-terms", "distributive-property", "polynomial-operations"],
    intro: "You have two packs of stickers and one loose sticker. A friend gives you three more packs of the same size and two loose stickers. You can count the packs even before you know their size.",
    sections: [
      {
        title: "Sort before adding",
        text: "Let $x$ be the number of stickers per pack. The total is $2x+1+3x+2$. Group the packs and group the loose stickers. Five packs and three loose stickers give $5x+3$. Each pack still holds the same number of stickers.",
        diagram: "groupTokens",
      },
      {
        title: "Match the entire variable part",
        text: "Like terms have the same variables raised to the same powers. The terms $4x^2$ and $-x^2$ match. A term in $x$ belongs in another group. Order within a product makes no difference, so $xy$ and $yx$ match. Constants can always be combined with other constants.",
      },
      {
        title: "Add the signed coefficients",
        text: "Distribution in reverse gives $ax+bx=(a+b)x$. Keep each sign attached as you group. For $-x+6x$, the coefficients add to $-1+6=5$, giving $5x$. If the coefficients sum to zero, the whole group disappears.",
      },
      {
        title: "Know when to stop",
        text: "In $3x+4$ there are no more matches. At $x=2$ this expression gives 10, while $7x$ gives 14. A single input where two expressions disagree is enough to show that the rewrite fails.",
      },
    ],
    example: {
      title: "Group a subtraction correctly",
      question: "Simplify $8x-3-5x+7$.",
      steps: [
        "Read the four signed terms as $8x$, $-3$, $-5x$ and $+7$.",
        "Group them as $(8x-5x)+(-3+7)$. The variable terms give $3x$ and the constants give 4.",
        "Write $3x+4$. At $x=1$, both expressions give 7.",
      ],
    },
    moreExamples: [{
      title: "Separate powers",
      question: "Simplify $2t^2+4t-t^2-4t$.",
      steps: [
        "The two square terms give $(2-1)t^2=t^2$.",
        "The two linear terms cancel because $4t-4t=0$. Only $t^2$ remains.",
      ],
    }],
    pitfall: "Addition counts copies, so $x+x=2x$. Multiplication makes a power, so $x$ times $x$ gives $x^2$.",
    lesson: {
      quick: check("Which term is like $3x$?", "D",
        ["$3y$", "The letter must match."], ["$3x^2$", "The exponent on x must match."],
        ["3", "This is a constant."], ["$-7x$", "Both variable parts are x to the first power."]),
      review: [
        check("What is $4a+2a$?", "B",
          ["$6a^2$", "Addition leaves the power alone."], ["$6a$", "Four copies and two copies make six."],
          ["$8a$", "Add the coefficients instead of multiplying."], ["6", "Keep the common variable."]),
        check("Simplify $5b-b$.", "A",
          ["$4b$", "Subtract the invisible coefficient 1 from 5."], ["$5b$", "One copy of b was removed."],
          ["4", "Four copies of b remain."], ["$6b$", "The second term has coefficient negative 1."]),
        check("Simplify $2x+4+3$.", "C",
          ["$9x$", "Only the first term has x."], ["$5x+4$", "The 3 belongs with the 4."],
          ["$2x+7$", "Combine the constants and keep the two x copies."], ["$2x+12$", "The constants are added together."]),
      ],
      takeaways: ["Match letters and powers.", "Add signed coefficients and keep the variable part.", "Combine constants separately."],
    },
    check: { question: "What value of $k$ makes $7x+2+kx$ equal 2 for every $x$?",
      solution: "The x terms must cancel. Their coefficient is $7+k$, so $k=-7$." },
  },
  {
    slug: "equations-with-fractions",
    title: "Solving equations with fractions",
    skillCode: null,
    leadVideo: video("Clearing denominators · Mario’s Math Tutoring", "K3mwDRYrVW0"),
    supplementaryVideos: [video("Solving equations with fractions · Angie Teaches Math", "4UJXdD0pI_A")],
    foundationSets: algebraSets.fractions,
    related: ["gcf-and-lcm", "distributive-property", "linear-equations-one-variable"],
    intro: "A third of a ribbon plus one extra meter measures four meters. How long was the whole ribbon? Make three copies of the measurement to see what changes.",
    sections: [
      {
        title: "Keep both sides equal",
        text: "Let $x$ be the ribbon length in meters. The equation $x/3+1=4$ compares equal lengths. Multiplying both sides by the same nonzero number keeps exactly the same solutions. Three copies turn three thirds into a whole.",
        diagram: "clearThirds",
      },
      {
        title: "Choose a common multiple",
        text: "List the denominators. Pick a positive number divisible by all of them. The least common multiple usually keeps the products small. With denominators 4 and 6, use 12. Then $12(x/4)=3x$ and $12(x/6)=2x$.",
      },
      {
        title: "Multiply the whole equation",
        text: "Imagine parentheses around each side. Distribute the multiplier to every term, including whole numbers. A fraction bar also groups its numerator. Multiplying $(x+5)/3$ by 3 leaves the entire sum $x+5$.",
      },
      {
        title: "Check which values are allowed",
        text: "A denominator can never equal zero. If a denominator contains a letter, record the forbidden values before multiplying. For $2/(x-1)$, exclude $x=1$. Check any answer in the original equation.",
      },
    ],
    example: {
      title: "Use two denominators",
      question: "Solve $x/4+x/6=5$.",
      steps: [
        "The least common multiple of 4 and 6 is 12. Multiply both sides by 12.",
        "This gives $3x+2x=60$. Combine to get $5x=60$, then divide by 5 to find $x=12$.",
        "Check the original fractions. $12/4+12/6=3+2=5$.",
      ],
    },
    moreExamples: [{
      title: "Keep the numerator together",
      question: "Solve $(x-2)/5+1=3$.",
      steps: [
        "Multiply each side by 5. The fraction becomes $x-2$, the 1 becomes 5 and the 3 becomes 15.",
        "Now $x-2+5=15$, so $x+3=15$ and $x=12$.",
        "Substitute to check. $(12-2)/5+1=2+1=3$.",
      ],
    }],
    pitfall: "In $x/2+3=7$, doubling both sides gives $x+6=14$. The 3 is part of the left side and must double too.",
    lesson: {
      quick: check("Which multiplier clears the fraction in $x/5=3$ in one step?", "A",
        ["5", "Five fifths give the whole x."], ["3", "Three fifths still has a denominator."],
        ["2", "Doubling gives two fifths of x."], ["1", "Multiplying by 1 leaves the fraction unchanged."]),
      review: [
        check("What is the least positive common multiple of 2 and 3?", "C",
          ["2", "Two is not divisible by 3."], ["3", "Three is not even."],
          ["6", "Six divides evenly by both 2 and 3."], ["12", "This works, but a smaller common multiple exists."]),
        check("Multiply $x/2+1=4$ by 2. What results?", "B",
          ["$x+1=8$", "Double the 1 too."], ["$x+2=8$", "Every term on both sides doubles."],
          ["$x+2=4$", "Double the right side too."], ["$2x+2=8$", "Two halves give one whole x."]),
        check("Solve $(x+1)/3=2$.", "D",
          ["7", "Subtract 1 after multiplying by 3."], ["6", "Six equals the entire numerator."],
          ["3", "At 3, the numerator is only 4."], ["5", "Five plus one gives 6, and a third of 6 is 2."]),
      ],
      takeaways: ["Choose a common multiple of all denominators.", "Multiply every term on both sides.", "Check the original denominators and equality."],
    },
    check: { question: "Can $(x-2)/(x-2)=3$ have a solution?",
      solution: "The denominator excludes 2. At every other value the fraction equals 1. Clearing the denominator gives $x-2=3(x-2)$, whose only candidate is the forbidden value 2. There is no solution." },
  },
  {
    slug: "zero-and-negative-exponents",
    title: "Zero and negative exponents",
    skillCode: null,
    leadVideo: video("Zero and negative exponents · Cole’s World of Mathematics", "9gFJyIrzDMc"),
    supplementaryVideos: [video("Negative exponents · Math with Mr. J", "wSracfsnFI8")],
    foundationSets: algebraSets.exponents,
    related: ["perfect-squares-and-cubes", "powers-and-roots", "scientific-notation"],
    intro: "A photo starts four units wide. Each time you shrink it by half, its width goes from 4 to 2 to 1. What happens if you keep shrinking it?",
    sections: [
      {
        title: "Step down one power at a time",
        text: "Start with $2^2=4$. Lowering the exponent by one divides the value by the base, so $2^1=2$. Divide by 2 again to get $2^0=1$. Keep going to reach a half and then a quarter.",
        diagram: "powerSteps",
      },
      {
        title: "Why zero gives one",
        text: "For any nonzero base $a$, dividing a power by itself gives 1. Subtracting the exponents gives the same result written another way, $a^3/a^3=a^{3-3}=a^0$. This reasoning needs a nonzero divisor. It does not give a value for $0^0$.",
      },
      {
        title: "Take the reciprocal",
        text: "The reciprocal of a nonzero number is 1 divided by that number. For a positive integer $n$ and $a$ different from zero, $a^{-n}=1/a^n$. For a fraction, flip the whole base first. For instance, $(2/3)^{-2}=(3/2)^2=9/4$.",
      },
      {
        title: "Find the exact base",
        text: "In $3x^{-2}$, only x carries the exponent, giving $3/x^2$. In $(3x)^{-2}$ the entire product is the base, giving $1/(9x^2)$. Both forms require a nonzero x.",
      },
    ],
    example: {
      title: "Tell two minus signs apart",
      question: "Compare $(-2)^{-2}$ and $-2^{-2}$.",
      steps: [
        "Parentheses put the first minus inside the base. The reciprocal of $(-2)^2$ is $1/4$.",
        "In the second expression the base is 2. Evaluate $2^{-2}$ first, then apply the outside minus to get $-1/4$.",
      ],
    },
    moreExamples: [{
      title: "Scale a measurement",
      question: "A map uses $7$ times $10^{-2}$ meters for a path. How many meters is that?",
      steps: [
        "Rewrite the power as $1/10^2=1/100$.",
        "Seven hundredths of a meter is $7/100=0.07$ meters.",
      ],
    }],
    pitfall: "A negative exponent tells you to take a reciprocal. A positive base stays positive. Zero cannot have a negative exponent because division by zero is undefined.",
    lesson: {
      quick: check("What is $7^0$?", "B",
        ["0", "An exponent of zero gives the result of dividing a nonzero power by itself."], ["1", "Every nonzero base to the zero power equals 1."],
        ["7", "That would be 7 to the first power."], ["$1/7$", "That uses exponent negative one."]),
      review: [
        check("What is $3^{-2}$?", "D",
          ["$-9$", "The exponent calls for a reciprocal."], ["9", "This is the positive second power."],
          ["$1/6$", "The denominator comes from 3 times 3."], ["$1/9$", "Square 3 and take the reciprocal."]),
        check("What is $(2/5)^{-1}$?", "A",
          ["$5/2$", "The reciprocal swaps numerator and denominator."], ["$-2/5$", "Changing the sign does not take the reciprocal."],
          ["$2/5$", "A power of positive one would keep this fraction."], ["$4/25$", "This is the square of the original fraction."]),
        check("Which base is forbidden in $b^{-1}$?", "C",
          ["1", "Its reciprocal is 1."], ["$-1$", "A negative nonzero base has a reciprocal."],
          ["0", "This would require division by zero."], ["2", "Its reciprocal is one half."]),
      ],
      takeaways: ["A nonzero base to the zero power equals 1.", "A negative exponent takes a reciprocal.", "Parentheses decide what gets raised to a power."],
    },
    check: { question: "Which integer $n$ makes $2^n=1/8$?",
      solution: "Since $2^3=8$, taking the reciprocal gives $2^{-3}=1/8$. The exponent is $-3$." },
  },
];
