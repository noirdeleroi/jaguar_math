import { reviewSets } from "./foundation-review-practice.ts";
import type { Chapter } from "./sat-textbook";

export const foundationReadings: Chapter[] = [
  {
    slug: "signed-arithmetic",
    foundationSets: reviewSets["signed-arithmetic"],
    title: "Signs, powers, and order of operations",
    skillCode: "NUM.ORDER_OPS",
    relatedVideoSkills: ["NUM.INTEGER_OPS"],
    related: ["signed-integers", "decimal-operations"],
    intro: "Spot exactly what a power acts on, then use the order of operations to keep track of signs in a longer expression.",
    sections: [
      {
        title: "What gets squared?",
        text: "The base is the number or group that the exponent tells you to repeat. In $-3^2$, only the $3$ is squared. The minus sign takes the opposite of the result. In $(-3)^2$, the parentheses put the minus sign inside the base. Switch between the two expressions and watch which factors appear.",
        diagram: "powerBase",
      },
      {
        title: "Which operation comes next?",
        text: "Work inside grouping symbols first. Within each group, evaluate powers, then multiply and divide from left to right. Finish with addition and subtraction from left to right. A fraction bar groups everything above it and everything below it.",
      },
      {
        title: "Why left to right matters",
        text: "Multiplication and division share the same priority. Imagine sharing 12 apples among 3 people, then doubling each share. For $12\\div3\\times2$, each share starts at 4 and doubles to 8. Writing $12\\div(3\\times2)$ instead would split the apples among 6 people.",
      },
      {
        title: "Group the top and bottom separately",
        text: "Read $(12-4)/(1+3)$ as a division of two results. The top gives 8 and the bottom gives 4, so the value is 2. If you enter the fraction in a calculator on one line, keep both pairs of parentheses. The expression $12-4/1+3$ would give 11.",
      },
    ],
    example: {
      title: "Compare two squares",
      question: "Which is larger, $-4^2$ or $(-4)^2$?",
      steps: [
        "In $-4^2$, square the 4 first. Take the opposite to get $-(4\\times4)=-16$.",
        "In $(-4)^2$, both factors are negative. Their product is $(-4)(-4)=16$.",
        "On a number line, $16$ is to the right of $-16$, so $(-4)^2$ is larger.",
      ],
    },
    moreExamples: [{
      title: "Keep the subtraction sign",
      question: "Evaluate $-2^2-3(1-5)$.",
      steps: [
        "Start inside the parentheses. Since $1-5=-4$, the expression becomes $-2^2-3(-4)$.",
        "The exponent acts on 2 alone, so $-2^2=-4$. The product $3(-4)$ is $-12$.",
        "Now subtract the product. Subtracting a negative adds its opposite, so $-4-(-12)=-4+12=8$.",
      ],
    }],
    pitfall: "A square means two equal factors. For $5^2$, write $5\\times5$. Multiplying $5$ by the exponent would give only $10$.",
    lesson: {
      quick: {
        question: "Which product shows what $(-5)^2$ means?",
        choices: [
          { text: "$-(5\\cdot5)$", feedback: "This leaves the minus sign outside. The parentheses include it in the base." },
          { text: "$2(-5)$", feedback: "That doubles the base. A square multiplies the base by itself." },
          { text: "$(-5)(-5)$", correct: true, feedback: "The entire group $(-5)$ appears twice, so the result is positive 25." },
          { text: "$(-5)(-2)$", feedback: "The exponent tells you how many copies of the base to use. Both factors should be the same." },
        ],
      },
      review: [
        {
          question: "What is $-6^2$?",
          choices: [
            { text: "$36$", feedback: "That would be $(-6)^2$. Look for parentheses around the negative sign." },
            { text: "$-36$", correct: true, feedback: "Square the 6 to get 36, then take its opposite." },
            { text: "$-12$", feedback: "This doubles 6. A square uses 6 as both factors." },
            { text: "$12$", feedback: "A power of 2 means two factors of 6, and the leading minus still applies." },
          ],
        },
        {
          question: "In $7+2(5-1)$, which calculation comes first?",
          choices: [
            { text: "$5-1$", correct: true, feedback: "The parentheses group the subtraction. The result is $7+2(4)$." },
            { text: "$7+2$", feedback: "The 2 is multiplying a group. Work out that group before adding." },
            { text: "$2\\times5$", feedback: "The 2 multiplies the entire difference. Evaluate the parentheses first." },
            { text: "$2-1$", feedback: "The 2 is outside the parentheses. Look at the two numbers inside." },
          ],
        },
        {
          question: "What is $18\\div3\\times2$?",
          choices: [
            { text: "$3$", feedback: "That groups $3\\times2$ together. There are no parentheses asking you to do that." },
            { text: "$6$", feedback: "That is the first step. One multiplication remains." },
            { text: "$9$", feedback: "That divides 18 by 2. Begin with the division by 3." },
            { text: "$12$", correct: true, feedback: "Division and multiplication have equal priority. Start on the left with $18\\div3=6$, then double it." },
          ],
        },
      ],
      takeaways: [
        "Identify the base before evaluating a power.",
        "Within each group, work through powers, products and quotients, then sums and differences.",
        "Work from left to right within each pair of operations.",
      ],
    },
    check: {
      question: "What is $(-2)^3-(-4)^2$?",
      solution: "Three negative factors give $(-2)^3=-8$. Two give $(-4)^2=16$. The difference is $-8-16=-24$.",
    },
  },
  {
    slug: "number-forms",
    foundationSets: reviewSets["number-forms"],
    title: "Fractions, decimals, and kinds of numbers",
    skillCode: null,
    relatedVideoSkills: ["NUM.FRACTIONS", "NUM.DECIMALS", "NUM.REAL_NUMBERS"],
    related: ["fractions-and-mixed-numbers", "decimal-operations", "classifying-real-numbers"],
    intro: "Move between a fraction and a decimal without changing the amount, and tell an exact value from a rounded one.",
    sections: [
      {
        title: "One area, two ways to count",
        text: "Imagine a square sheet of paper folded into four equal squares. Shade three of them. Now draw a grid of 100 small squares over the same sheet. Each quarter contains 25 small squares, so the shaded area covers 75 hundredths. Switch the grid to see why $3/4=0.75$.",
        diagram: "hundredthsGrid",
      },
      {
        title: "When the digits keep going",
        text: "A rational number can be written as a fraction of two integers with a nonzero denominator. Its decimal either ends, like $0.75$, or eventually repeats a block of digits. When you divide 1 by 3, the same remainder keeps coming back, so $1/3=0.333\\ldots$ with the 3 repeating forever.",
      },
      {
        title: "Exact or approximate?",
        text: "An irrational number such as $\\sqrt{2}$ has a decimal that continues forever without a repeating block. A calculator may show $1.4142$. That finite decimal is a rational approximation. Keep the square root symbol when you need the exact value.",
      },
      {
        title: "Choose the form that helps",
        text: "For $0.375$ of 24, try $375/1000=3/8$. Divide 24 into eight groups of 3 and take three groups to get 9. Decimals are handy for adding lengths measured to the nearest hundredth.",
      },
      {
        title: "Use a percentage to name the same share",
        text: "One percent means one part in a hundred. If 18 of 24 students walk to school, the fraction $18/24$ reduces to $3/4$. That is $75/100$, so the decimal is $0.75$ and the percentage is 75 percent. Each form describes the same group of students.",
      },
    ],
    example: {
      title: "Turn a decimal into a fraction",
      question: "Write $0.6$ as a fraction in simplest form.",
      steps: [
        "The 6 sits in the tenths place, so $0.6=6/10$.",
        "Pair the ten pieces into five equal groups. Six pieces fill three groups. Dividing both numbers by 2 gives $3/5$.",
        "Check by dividing the numerator by the denominator. $3\\div5=0.6$.",
      ],
    },
    moreExamples: [{
      title: "Find the fraction left on a spool",
      question: "Three pieces of ribbon, each 1.25 meters long, are cut from a 24-meter spool. What fraction remains?",
      steps: [
        "The pieces use $3(1.25)=3.75$ meters. Subtract to find $24-3.75=20.25$ meters left.",
        "Compare the remaining length to the original length. The fraction is $20.25/24$.",
        "Multiply both numbers by 4 to count quarter meters. That gives $81/96$. Divide both by 3 to get $27/32$.",
      ],
    }],
    pitfall: "The decimal $0.33$ stops after two places. Three copies add up to $0.99$, so $0.33$ falls a little short of $1/3$.",
    lesson: {
      quick: {
        question: "Which fraction is exactly $0.25$?",
        choices: [
          { text: "$25/10$", feedback: "That reads as 25 tenths. The 5 is in the hundredths place." },
          { text: "$1/2$", feedback: "Half a square covers 50 of the 100 small squares. Look for 25." },
          { text: "$3/4$", feedback: "Three quarters cover 75 hundredths. How much does one quarter cover?" },
          { text: "$1/4$", correct: true, feedback: "Twenty-five hundredths reduce to one quarter when you divide both numbers by 25." },
        ],
      },
      review: [
        {
          question: "Which decimal equals $4/5$?",
          choices: [
            { text: "$0.8$", correct: true, feedback: "Double the numerator and denominator to get $8/10$, or eight tenths." },
            { text: "$0.45$", feedback: "Writing the two digits side by side gives 45 hundredths. Divide 4 by 5 instead." },
            { text: "$0.08$", feedback: "This is eight hundredths. Rewrite fifths as tenths." },
            { text: "$1.25$", feedback: "That is $5\\div4$. The fraction $4/5$ is less than one." },
          ],
        },
        {
          question: "Which number equals $1/3$ exactly?",
          choices: [
            { text: "$0.3$", feedback: "Three copies give $0.9$, which falls short of one." },
            { text: "$0.33$", feedback: "Multiplying by 3 gives $0.99$. You need the 3s to keep going." },
            { text: "$0.333\\ldots$", correct: true, feedback: "The 3 repeats forever. Each step of the division leaves the same remainder, so you keep getting another 3." },
            { text: "$0.34$", feedback: "Three copies give $1.02$, a little more than one." },
          ],
        },
        {
          question: "Which number is irrational?",
          choices: [
            { text: "$0.75$", feedback: "This decimal ends, so it can be written as $75/100$." },
            { text: "$\\sqrt{2}$", correct: true, feedback: "Its decimal never ends or settles into a repeating block." },
            { text: "$2/3$", feedback: "This is already a ratio of integers. Its repeating decimal is rational." },
            { text: "$\\sqrt{9}$", feedback: "The square root is exactly 3, which can be written as $3/1$." },
          ],
        },
      ],
      takeaways: [
        "Divide the numerator by the denominator to convert a fraction to a decimal.",
        "Use the place of the last digit to turn a terminating decimal into a fraction.",
        "Terminating and eventually repeating decimals are rational. Preserve exact values until you need to round.",
      ],
    },
    check: {
      question: "Which is larger, $5/12$ or $0.42$?",
      solution: "Use a common denominator of 300. The fraction $5/12$ is $125/300$, while $0.42=42/100=126/300$. The decimal is larger by $1/300$.",
    },
  },
  {
    slug: "scientific-notation",
    foundationSets: reviewSets["scientific-notation"],
    title: "Scientific notation and estimation",
    skillCode: "NUM.SCI_NOTATION",
    relatedVideoSkills: ["NUM.ESTIMATION"],
    related: ["decimal-operations", "estimation-and-bounds"],
    intro: "Use powers of ten to write very large and very small measurements, and estimate a product before calculating its exact value.",
    sections: [
      {
        title: "Follow the place value",
        text: "Each time you multiply by 10, every digit becomes worth ten times as much. A negative exponent reverses that scaling. Multiplying by $10^{-2}$ means dividing by 10 twice. Start with $3.2$ and compare the two paths.",
        diagram: "powersOfTen",
      },
      {
        title: "Choose one leading digit",
        text: "For a positive number, scientific notation has the form $a\\times10^n$, where $1\\le a<10$ and $n$ is an integer. The coefficient $a$ has one nonzero digit before the decimal point. For $45{,}000$, start with $4.5$. Four multiplications by 10 restore the original size, so write $4.5\\times10^4$.",
      },
      {
        title: "Multiply in two parts",
        text: "Multiply the coefficients first. Then add the exponents because the powers share the same base. For example, $10^2\\times10^3$ contains two factors of 10 followed by three more, for a total of five.",
      },
      {
        title: "Keep the value when you regroup",
        text: "If the new coefficient is 12, write it as $1.2\\times10$. That extra factor of 10 raises the exponent by one. Rounding the original coefficients first helps you catch an answer that is ten times too large or too small.",
      },
      {
        title: "Compare and divide measurements",
        text: "Normalize both numbers before comparing them. The number $1.2\\times10^5$ is larger than $6\\times10^4$ because it has an extra power of ten. To find how many times as large, write the first as $12\\times10^4$. Dividing by $6\\times10^4$ cancels the matching powers and leaves 2.",
      },
    ],
    example: {
      title: "Write a tiny measurement",
      question: "A grain of sand is $0.0006$ meters wide. Write its width in scientific notation.",
      steps: [
        "Use 6 as the coefficient because it is the first nonzero digit.",
        "Count how many times you divide 6 by 10 to reach the width. The values go from 6 to $0.6$, $0.06$, $0.006$ and $0.0006$.",
        "Four divisions give $6\\times10^{-4}$ meters. The negative exponent makes the width small and the coefficient stays positive.",
      ],
    },
    moreExamples: [{
      title: "Estimate storage space",
      question: "Each sensor reading uses $2.4\\times10^3$ bytes. How much space do $5\\times10^4$ readings need?",
      steps: [
        "Estimate with 2 instead of $2.4$. The coefficients give $2\\times5=10$ and the powers give $10^7$, so expect about $10^8$ bytes.",
        "Now multiply exactly. The coefficients give $2.4\\times5=12$. Add the exponents to get $3+4=7$.",
        "Write $12\\times10^7$ as $1.2\\times10^8$ bytes. This is close to the estimate.",
      ],
    }],
    pitfall: "Count shifts between decimal positions. In $0.005$, the 5 is three places to the right of the point, so the exponent is $-3$ even though only two zeros sit between the point and the 5.",
    lesson: {
      quick: {
        question: "What is $4\\times10^{-2}$ in decimal form?",
        choices: [
          { text: "$400$", feedback: "Multiplying by 100 uses a positive exponent. Here you divide by 100." },
          { text: "$0.04$", correct: true, feedback: "Dividing 4 by 10 twice gives $0.4$ and then $0.04$." },
          { text: "$-0.04$", feedback: "The negative exponent tells you to divide. The coefficient 4 stays positive." },
          { text: "$0.4$", feedback: "That is one division by 10. Take one more step." },
        ],
      },
      review: [
        {
          question: "Which coefficient fits standard scientific notation for a positive number?",
          choices: [
            { text: "$0.7$", feedback: "The coefficient must be at least 1." },
            { text: "$70$", feedback: "The coefficient needs just one digit before the decimal point." },
            { text: "$10$", feedback: "Ten is the upper boundary. Write it as $1\\times10^1$." },
            { text: "$7$", correct: true, feedback: "Seven is at least 1 and less than 10." },
          ],
        },
        {
          question: "Which power equals $10^2\\times10^3$?",
          choices: [
            { text: "$10^5$", correct: true, feedback: "Two factors of 10 followed by three more make five factors." },
            { text: "$10^6$", feedback: "Multiplying the exponents would apply to a power raised to another power. Here, count all the factors." },
            { text: "$10^1$", feedback: "Subtracting exponents is used for division. The two powers here are multiplied." },
            { text: "$10^3$", feedback: "That accounts only for the second power. Include the two factors from the first." },
          ],
        },
        {
          question: "How can you rewrite $12\\times10^4$ in standard scientific notation?",
          choices: [
            { text: "$1.2\\times10^3$", feedback: "Both parts became smaller. One must grow to compensate for the other." },
            { text: "$1.2\\times10^4$", feedback: "You divided the coefficient by 10. Multiply the power of ten by 10 to compensate." },
            { text: "$1.2\\times10^5$", correct: true, feedback: "Moving a factor of 10 from 12 to the power increases its exponent from 4 to 5." },
            { text: "$12\\times10^5$", feedback: "The coefficient is still too large, and the value increased tenfold." },
          ],
        },
      ],
      takeaways: [
        "For a positive number, keep the coefficient between 1 inclusive and 10 exclusive.",
        "A negative exponent means repeated division by 10.",
        "Multiply coefficients, add exponents, then check the leading digit and the scale.",
      ],
    },
    check: {
      question: "Write $0.000072$ in scientific notation.",
      solution: "Start with $7.2$. Divide by 10 five times to recover the original number. The result is $7.2\\times10^{-5}$.",
    },
  },
  {
    slug: "function-inputs",
    foundationSets: reviewSets["function-inputs"],
    supplementaryVideos: [{ title: "Domain and range from a graph · Khan Academy India", url: "https://www.youtube.com/watch?v=A5kAC-L83lY" }],
    title: "Function notation, domain, and range",
    skillCode: "FUNC.DOMAIN_RANGE",
    relatedVideoSkills: ["FUNC.CONCEPT"],
    related: ["function-notation", "piecewise-rules"],
    intro: "Tell the domain from the range, then use square roots and denominators to decide which inputs a formula can accept.",
    sections: [
      {
        title: "Which numbers go in and which come out?",
        text: "Suppose the only allowed inputs are $-2$, $0$ and $2$. The rule $f(x)=x^2$ sends them to 4, 0 and 4. The domain lists the inputs. The range collects the distinct outputs that actually occur. Follow the arrows to see why there are fewer outputs than inputs here.",
        diagram: "domainRange",
      },
      {
        title: "Check the input restrictions",
        text: "Over the reals, an even root needs a nonnegative radicand, and a denominator must be nonzero. If the same expression is both a square root and a denominator, its radicand must be strictly positive.",
      },
      {
        title: "Describe the outputs",
        text: "Range asks which outputs actually occur. Try an equation $y=f(x)$ and ask whether an allowed input can produce a proposed $y$. A graph offers the same test by drawing a horizontal line at that height.",
      },
      {
        title: "Read a graph in two directions",
        text: "For a segment from $(-2,1)$ to $(3,5)$ with both endpoints filled, trace its shadow on the horizontal axis. The domain is $-2\\le x\\le3$. Its shadow on the vertical axis gives the range $1\\le y\\le5$. If the graph shows only the two dots, the values between them no longer count.",
      },
    ],
    example: {
      title: "Read a set of points",
      question: "A graph consists of just $(1,5)$, $(2,5)$ and $(4,7)$. What are its domain and range?",
      steps: [
        "Read the first coordinate of each point. The domain is $\\{1,2,4\\}$.",
        "Read the second coordinates. Both of the first two points are at height 5, so list 5 once. The range is $\\{5,7\\}$.",
        "There is no point at $x=3$. A gap between two allowed inputs can stay empty.",
      ],
    },
    moreExamples: [{
      title: "Find where a square root begins",
      question: "Find the domain and range of $f(x)=\\sqrt{x-2}+3$.",
      steps: [
        "Require $x-2\\ge0$, so the domain is $[2,\\infty)$.",
        "The square root starts at zero and attains every nonnegative value. Adding 3 gives range $[3,\\infty)$. The endpoint occurs at $x=2$.",
      ],
    }],
    pitfall: "Keep the input restriction and the output restriction attached to their respective variables.",
    lesson: {
      quick: {
        question: "A rule takes only 2 and 3 as inputs. Both give 7. What is the range?",
        choices: [
          { text: "$\\{2,3\\}$", feedback: "Those are the inputs." },
          { text: "$\\{2,7\\}$", feedback: "The 2 is an input. Only the outputs belong in the range." },
          { text: "$\\{7\\}$", correct: true, feedback: "Both arrows end at 7. Write the shared value once." },
          { text: "$\\{0,7\\}$", feedback: "Neither input produces zero." },
        ],
      },
      review: [
        {
          question: "Which input is forbidden for $f(x)=1/(x-2)$?",
          choices: [
            { text: "$2$", correct: true, feedback: "At 2 the denominator is zero. Division by zero is undefined." },
            { text: "$0$", feedback: "Zero gives a denominator of $-2$, which works." },
            { text: "$-2$", feedback: "Subtracting 2 from $-2$ gives $-4$, a valid divisor." },
            { text: "$1$", feedback: "A denominator of $-1$ is allowed." },
          ],
        },
        {
          question: "What is the smallest real input allowed for $g(x)=\\sqrt{x-4}$?",
          choices: [
            { text: "$-4$", feedback: "That would put $-8$ under the root." },
            { text: "$0$", feedback: "At zero, the expression under the root is negative." },
            { text: "$5$", feedback: "Five works, but a square root also accepts zero inside." },
            { text: "$4$", correct: true, feedback: "At $x=4$ the root is zero. Smaller inputs would give a negative radicand." },
          ],
        },
        {
          question: "Which output is impossible for $h(x)=x^2$ on real inputs?",
          choices: [
            { text: "$1$", feedback: "The input 1 gives this value." },
            { text: "$-1$", correct: true, feedback: "Every real square is zero or positive." },
            { text: "$0$", feedback: "Try the input zero." },
            { text: "$4$", feedback: "Both 2 and $-2$ square to 4." },
          ],
        },
      ],
      takeaways: [
        "Domain asks which inputs are allowed. Range asks which outputs are reached.",
        "A square root over the real numbers can include zero. A denominator must exclude zero.",
        "On a graph, read domain along the horizontal axis and range along the vertical axis.",
      ],
    },
    check: {
      question: "Find the domain of $g(x)=1/\\sqrt{x+4}$.",
      solution: "For a real square root, $x+4$ must be at least zero. At $x=-4$, the square root equals zero, which would make the denominator zero. That rules out the endpoint. We need $x+4>0$, so the domain is $(-4,\\infty)$.",
    },
  },
  {
    slug: "piecewise-rules",
    foundationSets: reviewSets["piecewise-rules"],
    supplementaryVideos: [{ title: "Evaluating a piecewise function · Khan Academy", url: "https://www.youtube.com/watch?v=hg2HR9zJFq4" }],
    title: "Piecewise functions and boundary points",
    skillCode: "FUNC.PIECEWISE",
    related: ["function-notation", "function-inputs", "linear-inequalities"],
    intro: "Choose the right formula at a boundary and use a piecewise rule to calculate a price that changes after a time limit.",
    sections: [
      {
        title: "Which piece owns the boundary?",
        text: "A piecewise function uses different rules on different parts of its domain. Suppose $f(x)=x+1$ for $x<2$ and $f(x)=5$ for $x\\ge2$. At 2 the first line has an open circle at height 3. The second has a filled circle at height 5. Only the filled point gives the output.",
        diagram: "piecewiseBoundary",
      },
      {
        title: "Follow the inequality signs",
        text: "The condition beside each formula tells you when to use it. A filled endpoint on a graph includes the boundary value. An open endpoint shows a value approached through that piece.",
      },
      {
        title: "Translate a tiered price",
        text: "A flat charge for the first two hours followed by an hourly rate applies the new rate only to the extra time. Use $t-2$ to count those extra hours.",
      },
      {
        title: "Test the boundary from both sides",
        text: "For the rule above, try 1.9, 2 and 2.1. The outputs are 2.9, 5 and 5. Just below 2 the first expression still applies. At 2 the rule changes. Write down the condition that passes before doing any arithmetic.",
      },
    ],
    example: {
      title: "Check the switch",
      question: "Use $x+1$ for $x<2$ and 5 for $x\\ge2$. Find $f(1)$ and $f(2)$.",
      steps: [
        "Compare 1 with the boundary. Since $1<2$, use $x+1$ and get $f(1)=2$.",
        "For input 2, look for the condition that includes equality. The rule for $x\\ge2$ gives $f(2)=5$.",
        "The output jumps from the rising piece to the flat piece. A function can have a jump and still give just one answer at each input.",
      ],
    },
    moreExamples: [{
      title: "Pay only for extra hours",
      question: "A locker costs 6 dollars for up to 2 hours and 1.50 dollars per additional hour, prorated continuously. What does 4.5 hours cost?",
      steps: [
        "Use the second rule because $4.5>2$. The extra time is $4.5-2=2.5$ hours.",
        "The cost is $6+1.5(2.5)=9.75$ dollars. At exactly 2 hours the first rule gives 6 dollars.",
      ],
    }],
    pitfall: "A per-hour rate in a second tier may apply only to the portion above the threshold.",
    lesson: {
      quick: {
        question: "Use $x+1$ for $x<2$ and 5 for $x\\ge2$. What is the output at 2?",
        choices: [
          { text: "$3$", feedback: "Three is the open point. The first condition excludes 2." },
          { text: "$2$", feedback: "Two is the input. Find the height of the filled point." },
          { text: "$1$", feedback: "The second piece is constant. Read its height." },
          { text: "$5$", correct: true, feedback: "The second condition includes 2, and its rule returns 5." },
        ],
      },
      review: [
        {
          question: "Which condition includes the input 3?",
          choices: [
            { text: "$x<3$", feedback: "A strict less-than sign excludes the endpoint." },
            { text: "$x\\ge3$", correct: true, feedback: "The equality bar allows 3 itself." },
            { text: "$x>3$", feedback: "A strict greater-than sign excludes the endpoint." },
            { text: "$x\\le2$", feedback: "This stops at 2." },
          ],
        },
        {
          question: "For $x<4$, a function uses $2x$. What is its value at 3?",
          choices: [
            { text: "$6$", correct: true, feedback: "Three is below 4, so double it." },
            { text: "$8$", feedback: "Four is the boundary. Substitute the given input." },
            { text: "$3$", feedback: "The rule doubles the input." },
            { text: "$5$", feedback: "The 2 multiplies the input." },
          ],
        },
        {
          question: "A flat fee covers the first 2 hours. How many extra hours are charged for a 5-hour stay?",
          choices: [
            { text: "$5$", feedback: "The first two hours are covered." },
            { text: "$2$", feedback: "Two is the included time." },
            { text: "$3$", correct: true, feedback: "Subtract the included time. $5-2=3$." },
            { text: "$7$", feedback: "Remove the included hours from the total." },
          ],
        },
      ],
      takeaways: [
        "Compare the input with the boundary before calculating.",
        "An open endpoint excludes that point. A filled endpoint includes it.",
        "For a price per extra unit, subtract the units already covered.",
      ],
    },
    check: {
      question: "If $f(x)=x+4$ for $x<1$ and $f(x)=2x$ for $x\\ge1$, what are $f(0)$ and $f(1)$?",
      solution: "The first rule gives $f(0)=4$. The second includes the endpoint and gives $f(1)=2$.",
    },
  },
];

export const extraAlgebra: Chapter[] = [
  {
    slug: "rearranging-formulas",
    title: "Rearranging formulas with several variables",
    skill: "Linear equations in one variable",
    skillCode: "ALG.REARRANGE_FORMULAS",
    related: ["linear-equations-one-variable", "linear-word-problems"],
    intro: "Rearrange a formula to make a chosen variable the subject, then test the rearranged version with real numbers.",
    sections: [
      {
        title: "Which step do you undo first?",
        text: "A rental costs $C=3h+2$ dollars for $h$ hours. Going forward, multiply the hours by 3 and add the fee of 2. To recover the hours from the total, reverse the steps. Remove the fee before dividing the remaining cost by 3.",
        diagram: "reverseFormula",
      },
      {
        title: "Undo the outer operation",
        text: "Look at the last operation applied to the target. In $A=\\tfrac12 h(b+c)$, multiply by 2 to get $2A=h(b+c)$. Divide by the whole sum to obtain $h=2A/(b+c)$ when $b+c\\ne0$.",
      },
      {
        title: "Gather repeated appearances",
        text: "If $P=ax+bx$, both terms contain $x$. The distributive property lets you write $P=(a+b)x$. Now the variable appears only once, so $x=P/(a+b)$ whenever $a+b\\ne0$.",
      },
    ],
    example: {
      title: "Turn a cost into hours",
      question: "Solve $C=3h+2$ for $h$. How long was a 17-dollar rental?",
      steps: [
        "Subtract 2 from both sides to get $C-2=3h$.",
        "Divide the entire difference by 3. This gives $h=(C-2)/3$.",
        "Use $C=17$. The rental lasted $(17-2)/3=5$ hours. Check that $3(5)+2=17$.",
      ],
    },
    moreExamples: [{
      title: "Find a rectangle’s width",
      question: "Solve $P=2L+2W$ for $W$ and use the result for a rectangle with $P=38$ and $L=12$.",
      steps: [
        "Subtract $2L$ and divide by 2 to get $W=(P-2L)/2$.",
        "Substitute the known values to obtain $(38-24)/2=7$. Check that $2(12)+2(7)=38$.",
      ],
    }],
    pitfall: "When dividing a sum, divide every term or enclose the full numerator in parentheses.",
    lesson: {
      quick: {
        question: "To isolate $h$ in $C=3h+2$, what removes the fixed fee?",
        choices: [
          { text: "Add 2 to both sides", feedback: "Adding increases the fixed term." },
          { text: "Divide only $C$ by 3", feedback: "Both sides of the equation must change together." },
          { text: "Subtract 3 from both sides", feedback: "Three multiplies the hours. The added fee is 2." },
          { text: "Subtract 2 from both sides", correct: true, feedback: "Subtracting 2 leaves just $3h$ on the right." },
        ],
      },
      review: [
        {
          question: "If $A=lw$ and $l>0$, what is $w$?",
          choices: [
            { text: "$A/l$", correct: true, feedback: "Division by $l$ undoes multiplication by $l$." },
            { text: "$A-l$", feedback: "Subtraction undoes addition. Here the variables are multiplied." },
            { text: "$l/A$", feedback: "The area goes on top because it is being divided by the length." },
            { text: "$Al$", feedback: "Multiplying by the length again adds another factor." },
          ],
        },
        {
          question: "Which expression equals $ax+bx$?",
          choices: [
            { text: "$a+b+x$", feedback: "The variable multiplies both coefficients." },
            { text: "$abx$", feedback: "The terms are added, so add the coefficients." },
            { text: "$(a+b)x$", correct: true, feedback: "Distributing $x$ gives both original terms." },
            { text: "$a+bx$", feedback: "The first term also has a factor of $x$." },
          ],
        },
        {
          question: "For $y=mx$, which value of $m$ prevents division by $m$?",
          choices: [
            { text: "$1$", feedback: "Dividing by 1 leaves a value unchanged." },
            { text: "$0$", correct: true, feedback: "Division by zero is undefined. Here $m=0$ would make $y=0$ for every $x$." },
            { text: "$-1$", feedback: "Negative divisors are allowed in an equation." },
            { text: "$2$", feedback: "A positive divisor of 2 is valid." },
          ],
        },
      ],
      takeaways: [
        "Identify the variable you want alone. Undo its outermost operation first.",
        "If the variable occurs in multiple terms, factor it out before dividing.",
        "Keep sums grouped and divide only by nonzero quantities.",
      ],
    },
    check: {
      question: "Solve $y=mx+b$ for $x$ assuming $m\\ne0$.",
      solution: "$x=(y-b)/m$.",
    },
  },
  {
    slug: "absolute-value-distance",
    title: "Absolute value as distance",
    skill: "Linear inequalities in one or two variables",
    skillCode: "ALG.ABSOLUTE_VALUE",
    related: ["compound-inequalities", "linear-inequalities", "signed-integers"],
    intro: "Read absolute value as distance, locate two possible endpoints and turn a tolerance into a range of acceptable values.",
    sections: [
      {
        title: "How far from the target?",
        text: "The bars in $|x-3|$ measure how far $x$ lies from 3 on a number line. Locations 1 and 5 are both two units away. Compare being exactly two units away with being at most two units away. Does the center itself count?",
        diagram: "targetDistance",
      },
      {
        title: "Locate both endpoints",
        text: "If $|x-3|=5$, the point lies five units to the left or right of 3. The endpoints are $-2$ and 8. Isolate the absolute value before interpreting the distance.",
      },
      {
        title: "Turn a tolerance into an interval",
        text: "A maximum permitted deviation includes every point between the endpoints. A minimum permitted deviation describes the two outside regions. Equality in the original comparison determines whether to include the boundary.",
      },
    ],
    example: {
      title: "Find both possible locations",
      question: "Solve $|x-3|=2$.",
      steps: [
        "The target is 3 and the distance is 2. Travel 2 units left to reach $3-2=1$.",
        "Travel the same distance right to reach $3+2=5$.",
        "Check both. We get $|1-3|=|-2|=2$ and $|5-3|=|2|=2$.",
      ],
    },
    moreExamples: [{
      title: "Check a manufacturing tolerance",
      question: "A part should measure 50 mm with a tolerance of 0.3 mm. Which measurements pass inspection?",
      steps: [
        "Write the permitted deviation as $|x-50|\\le0.3$.",
        "Subtract and add the tolerance to obtain $49.7\\le x\\le50.3$. A measurement of 50.31 mm lies outside.",
      ],
    }],
    pitfall: "An absolute value is nonnegative. An equation that requires a negative distance has no real solution.",
    lesson: {
      quick: {
        question: "How far is 1 from 3 on the number line?",
        choices: [
          { text: "$-2$", feedback: "The signed difference is negative, but distance has no direction." },
          { text: "$2$", correct: true, feedback: "Two unit steps take you from 1 to 3." },
          { text: "$3$", feedback: "Three is the location of the target." },
          { text: "$4$", feedback: "Adding the coordinates does not measure their separation." },
        ],
      },
      review: [
        {
          question: "Which equation has no real solution?",
          choices: [
            { text: "$|x|=-1$", correct: true, feedback: "A distance cannot be negative." },
            { text: "$|x|=0$", feedback: "Zero is exactly zero units from itself." },
            { text: "$|x|=1$", feedback: "Both 1 and $-1$ have this distance." },
            { text: "$|x|=2$", feedback: "Two units from zero is possible in either direction." },
          ],
        },
        {
          question: "What is the center of $|x-7|\\le2$?",
          choices: [
            { text: "$2$", feedback: "Two is the allowed distance." },
            { text: "$-7$", feedback: "The expression inside the bars becomes zero at positive 7." },
            { text: "$9$", feedback: "Nine is the upper endpoint." },
            { text: "$7$", correct: true, feedback: "At $x=7$, the distance $|x-7|$ is zero." },
          ],
        },
        {
          question: "Which value is within 1 unit of 5, including the endpoints?",
          choices: [
            { text: "$3$", feedback: "Three is two units below 5." },
            { text: "$7$", feedback: "Seven is two units above 5." },
            { text: "$4$", correct: true, feedback: "Four is one unit below 5, so it lies on the included boundary." },
            { text: "$0$", feedback: "Zero is five units from 5." },
          ],
        },
      ],
      takeaways: [
        "In $|x-c|$, the center is $c$. A distance can be zero or positive.",
        "For a positive distance, equality gives two points. A maximum distance gives the interval between them.",
        "A minimum positive distance gives two outside regions. Use the equality bar to decide whether to include endpoints.",
      ],
    },
    check: {
      question: "Solve $2|x+1|=8$.",
      solution: "The distance from $-1$ is 4, giving $x=-5$ or $x=3$.",
    },
  },
];

export const extraAdvanced: Chapter[] = [
  {
    slug: "powers-and-roots",
    title: "Exponent rules, radicals, and fractional powers",
    skill: "Equivalent expressions",
    skillCode: "ALG.EXPONENT_RULES",
    relatedVideoSkills: ["ALG.RADICALS", "ALG.RATIONAL_EXPONENTS"],
    related: ["rational-exponents", "simplifying-radicals", "signed-arithmetic"],
    intro: "Use groups of factors to decide when exponents add and when they multiply.",
    sections: [
      {
        title: "Count the copies of the base",
        text: "In $2^2\\cdot2^3$, two copies of 2 sit beside three more. That makes five factors. In $(2^2)^3$, the outer 3 repeats the entire pair three times. Switch between the pictures and count the factors before evaluating.",
        diagram: "factorGroups",
      },
      {
        title: "Combine powers of the same base",
        text: "Multiplying $a^ma^n$ adds exponents. Raising a power to another power multiplies exponents. A negative exponent takes a reciprocal and requires a nonzero base.",
      },
      {
        title: "Read a fractional exponent",
        text: "For positive $a$, $a^{m/n}=(\\sqrt[n]{a})^m$. Taking the root first can keep the arithmetic small. When simplifying an even root over all real numbers, account for its nonnegative output, as in $\\sqrt{x^2}=|x|$.",
      },
    ],
    example: {
      title: "Compare two similar expressions",
      question: "Which is larger, $3^2\\cdot3^2$ or $(3^2)^3$?",
      steps: [
        "The product has two pairs of threes, so it equals $3^{2+2}=3^4$.",
        "The nested power has three pairs, so it equals $3^{2\\cdot3}=3^6$.",
        "Each extra factor of 3 makes the value larger. The second expression wins, $729$ to $81$.",
      ],
    },
    moreExamples: [{
      title: "Take the root before raising the power",
      question: "Simplify $(27x^6)^{2/3}$ for $x>0$.",
      steps: [
        "Take the cube root first. The cube root of 27 is 3 and the cube root of $x^6$ is $x^2$.",
        "Square the result to get $(3x^2)^2=9x^4$.",
      ],
    }],
    pitfall: "An exponent on parentheses applies to every factor inside.",
    lesson: {
      quick: {
        question: "Simplify $5^2\\cdot5^3$.",
        choices: [
          { text: "$5^6$", feedback: "Count two factors and three more." },
          { text: "$5^5$", correct: true, feedback: "There are $2+3=5$ factors of 5." },
          { text: "$10^5$", feedback: "Both groups use the same base 5." },
          { text: "$25^6$", feedback: "Keep the common base and add the exponents." },
        ],
      },
      review: [
        {
          question: "Write $(x^3)^2$ as one power.",
          choices: [
            { text: "$x^5$", feedback: "Two groups each have three factors." },
            { text: "$2x^3$", feedback: "Squaring means multiplying the group by itself." },
            { text: "$x^6$", correct: true, feedback: "Two copies of $x^3$ contain six factors of $x$." },
            { text: "$x^9$", feedback: "The outer exponent repeats the group twice." },
          ],
        },
        {
          question: "What is $25^{1/2}$?",
          choices: [
            { text: "$5$", correct: true, feedback: "The square root of 25 is 5." },
            { text: "$12.5$", feedback: "The exponent asks for a square root, not half the base." },
            { text: "$50$", feedback: "Find the number whose square is 25." },
            { text: "$625$", feedback: "That is the square of 25." },
          ],
        },
        {
          question: "If $x=-4$, what is $\\sqrt{x^2}$?",
          choices: [
            { text: "$-4$", feedback: "A principal square root is nonnegative." },
            { text: "$16$", feedback: "Now take the square root of 16." },
            { text: "$\\pm4$", feedback: "The radical symbol returns a single nonnegative value." },
            { text: "$4$", correct: true, feedback: "Squaring gives 16 and its principal square root is 4." },
          ],
        },
      ],
      takeaways: [
        "Add exponents when multiplying powers of the same base.",
        "Multiply exponents when raising a power to a power.",
        "For a positive base, the denominator of a fractional exponent tells you which root to take.",
      ],
    },
    check: {
      question: "Evaluate $16^{-3/4}$.",
      solution: "The fourth root of 16 is 2. Cube it and take the reciprocal to get $1/8$.",
    },
  },
  {
    slug: "polynomial-division",
    title: "Polynomial division, remainders, and zeros",
    skill: "Equivalent expressions",
    skillCode: "ALG.POLYNOMIAL_DIVISION",
    relatedVideoSkills: ["ALG.POLYNOMIAL_ZEROS", "FUNC.POLYNOMIAL"],
    related: ["polynomial-operations", "factor-and-remainder-theorems", "polynomial-graphs"],
    intro: "Find a polynomial quotient and remainder, then multiply back to check your work.",
    sections: [
      {
        title: "What fits and what is left?",
        text: "Think of $13=3\\cdot4+1$. The 4 counts complete groups and the 1 sits outside. Polynomial division follows the same pattern. In the picture, the rectangle is the divisor times the quotient. The separate unit square is the remainder. It has lower degree than the divisor, so division stops there.",
        diagram: "divisionPieces",
      },
      {
        title: "Track each subtraction",
        text: "Divide leading terms to find the next term of the quotient. Multiply the divisor by that term and subtract the whole product. Write a zero coefficient for a missing power to align like terms.",
      },
      {
        title: "Interpret the remainder",
        text: "Dividing $P(x)$ by $x-r$ gives $P(x)=(x-r)Q(x)+R$. Substituting $r$ yields $P(r)=R$. If $R=0$, the factor $x-r$ gives a zero. A root of even multiplicity typically appears as a touch and turn, while an odd multiplicity crosses the axis.",
      },
    ],
    example: {
      title: "Divide with one unit left over",
      question: "Divide $x^2+3x+3$ by $x+1$.",
      steps: [
        "Divide $x^2$ by $x$ to get $x$. Subtract $x(x+1)$ from the polynomial to leave $2x+3$.",
        "Divide $2x$ by $x$ to get 2. Subtract $2(x+1)$ to leave 1.",
        "The quotient is $x+2$ and the remainder is 1. Check by expanding $(x+1)(x+2)+1$.",
      ],
    },
    moreExamples: [{
      title: "Divide a cubic with a missing term",
      question: "Divide $x^3-4x+3$ by $x-1$.",
      steps: [
        "The leading term is $x^2$. Subtract $x^3-x^2$ to leave $x^2-4x+3$.",
        "The next term is $x$. Subtract $x^2-x$ to leave $-3x+3$.",
        "The final term is $-3$ and the remainder is zero. The quotient is $x^2+x-3$, and $x=1$ is a zero.",
      ],
    }],
    pitfall: "When subtracting a product, reverse the sign of every term in that product.",
    lesson: {
      quick: {
        question: "In $P(x)=(x+1)(x+2)+1$, what is the remainder on division by $x+1$?",
        choices: [
          { text: "$x+2$", feedback: "That is the quotient." },
          { text: "$2$", feedback: "The 2 belongs to the quotient." },
          { text: "$0$", feedback: "The product alone misses one unit." },
          { text: "$1$", correct: true, feedback: "The separate constant 1 remains after removing the product." },
        ],
      },
      review: [
        {
          question: "When dividing $x^3+2x$ by $x-1$, what is the first quotient term?",
          choices: [
            { text: "$x^2$", correct: true, feedback: "The leading terms give $x^3/x=x^2$." },
            { text: "$x^3$", feedback: "Divide by the leading $x$ first." },
            { text: "$2x$", feedback: "Start with the highest power." },
            { text: "$-1$", feedback: "Use the leading term of the divisor." },
          ],
        },
        {
          question: "What remains after subtracting $x^2+x$ from $x^2+4x+2$?",
          choices: [
            { text: "$5x+2$", feedback: "Subtract the second $x$ term too." },
            { text: "$3x+2$", correct: true, feedback: "The squares cancel and $4x-x=3x$. The 2 stays." },
            { text: "$3x$", feedback: "The constant has nothing to cancel it." },
            { text: "$2x^2+5x+2$", feedback: "Subtract the whole second polynomial." },
          ],
        },
        {
          question: "If division by $x-4$ leaves zero remainder, what is $P(4)$?",
          choices: [
            { text: "$4$", feedback: "4 is the input for the test." },
            { text: "$-4$", feedback: "The divisor vanishes at positive 4." },
            { text: "$0$", correct: true, feedback: "At 4 the product vanishes, leaving the zero remainder." },
            { text: "$1$", feedback: "Only the remainder survives at 4." },
          ],
        },
      ],
      takeaways: [
        "Divide the leading terms, multiply back and subtract.",
        "Stop when the remainder is zero or its degree is smaller than the divisor’s.",
        "Check that divisor times quotient plus remainder gives the original polynomial.",
      ],
    },
    check: {
      question: "What is the remainder when $x^3+2x-1$ is divided by $x+2$?",
      solution: "Evaluate at $-2$ to get $-8-4-1=-13$.",
    },
  },
  {
    slug: "rational-functions",
    title: "Rational functions, holes, and asymptotes",
    skill: "Nonlinear functions",
    practiceTopic: "Transforming rational functions",
    leadVideo: {
      title: "Graphing a rational function with asymptotes | Brian McLogan",
      url: "https://www.youtube.com/watch?v=tPbEARadcmE",
    },
    skillCode: "FUNC.RATIONAL",
    relatedVideoSkills: ["ALG.RATIONAL_EXPRESSIONS"],
    related: ["function-transformations", "finding-inputs-from-outputs", "rational-and-radical-equations", "rational-expression-operations", "reading-graph-features"],
    intro: "How do you move both branches of a reciprocal graph together? Track its two asymptotes and a point on the curve, then check for holes left by canceled factors.",
    sections: [
      {
        title: "Look just beside the missing input",
        text: "Both graphs exclude $x=1$. The first rule, $(x-1)/(x-1)$, gives 1 everywhere else. Its missing point has a clear height. For $1/(x-1)$, moving from $x=1.1$ to $1.01$ sends the output from 10 to 100. The closer you get from the right, the higher it climbs.",
        diagram: "missingPoint",
      },
      {
        title: "Move the two guide lines",
        text: "The graph of $y=1/x$ approaches $x=0$ and $y=0$. Replace $x$ with $x-2$ to shift it two units right. Now add 1 outside the fraction to lift the curve one unit. Follow the marked point from $(1,1)$ to $(3,2)$ as the two asymptotes move.",
        diagram: "reciprocalShift",
      },
      {
        title: "Read all three parameters",
        text: "In $y=a/(x-h)+k$ with $a\\ne0$, the vertical asymptote is $x=h$ and the horizontal one is $y=k$. At $x=h+1$, the denominator is 1, so the height is $k+a$. A larger $|a|$ increases the vertical distance from $y=k$ at each fixed input. A negative $a$ reflects the positive version across that line.",
      },
      {
        title: "Keep the original domain",
        text: "Record every input where the original denominator is zero. Cancel common factors to describe the curve elsewhere. A canceled factor produces a hole if the simplified rule stays finite there.",
      },
      {
        title: "Read behavior near a remaining denominator zero",
        text: "If the simplified denominator tends to zero while the numerator stays nonzero, the graph has a vertical asymptote. For large inputs, compare the leading powers to determine whether the graph approaches a horizontal line. For equal degrees, divide the leading coefficients. If the numerator has smaller degree, the horizontal asymptote is $y=0$. A larger numerator degree gives no horizontal asymptote.",
      },
    ],
    example: {
      title: "Find the missing height",
      question: "Where is the hole in $f(x)=(x^2-4)/(x-2)$?",
      steps: [
        "The original denominator rules out $x=2$.",
        "Factor the top as $(x-2)(x+2)$. For every allowed input, the rule becomes $x+2$.",
        "The line would have height $2+2=4$ there. Draw an open circle at $(2,4)$.",
      ],
    },
    moreExamples: [{
      title: "Find a hole and two asymptotes",
      question: "Analyze $f(x)=(x^2-1)/((x-1)(x+2))$.",
      steps: [
        "The original denominator excludes $1$ and $-2$. Cancel $x-1$ to obtain $(x+1)/(x+2)$ on that domain.",
        "Substituting 1 into the simplified rule gives $2/3$, so the hole is at $(1,2/3)$. At $x=-2$ there is a vertical asymptote.",
        "The leading coefficients have ratio 1, giving the horizontal asymptote $y=1$.",
      ],
    }, {
      title: "Rebuild a rule from the graph",
      question: "A curve of the form $y=a/(x-h)+k$ has asymptotes $x=2$ and $y=1$. It passes through $(4,-2)$. Find its rule.",
      steps: [
        "Use the asymptotes to write $y=a/(x-2)+1$.",
        "Substitute the point. From $-2=a/2+1$ we get $-3=a/2$, so $a=-6$.",
        "The rule is $y=-6/(x-2)+1$. To the right of $x=2$, its outputs lie below 1, just as the point does.",
      ],
    }],
    pitfall: "A canceled input remains excluded even if the simplified formula produces a finite output there.",
    lesson: {
      quick: {
        question: "What happens at $x=1$ on the graph of $y=1/(x-1)$?",
        choices: [
          { text: "A zero", feedback: "The numerator is always 1, so the output cannot be zero." },
          { text: "A hole at height 1", feedback: "Nearby outputs grow in magnitude instead of approaching 1." },
          { text: "A vertical asymptote", correct: true, feedback: "The denominator approaches zero while the numerator stays 1." },
          { text: "A point at height 1", feedback: "That would divide 1 by zero at this input." },
        ],
      },
      review: [
        {
          question: "How does $y=1/(x-4)$ move the graph of $y=1/x$?",
          choices: [
            { text: "Right 4", correct: true, feedback: "The denominator becomes zero at 4, moving the vertical guide right." },
            { text: "Left 4", feedback: "A shift left would use x plus 4 inside the denominator." },
            { text: "Up 4", feedback: "A vertical shift adds 4 outside the fraction." },
            { text: "Down 4", feedback: "The subtraction is inside the denominator, so the movement is horizontal." },
          ],
        },
        {
          question: "What is the horizontal asymptote of $y=2/(x+1)-3$?",
          choices: [
            { text: "$x=-1$", feedback: "This gives the vertical asymptote." },
            { text: "$y=2$", feedback: "Two controls the scale. The fraction tends to zero far away." },
            { text: "$y=3$", feedback: "Keep the sign of the constant outside the fraction." },
            { text: "$y=-3$", correct: true, feedback: "As the fraction approaches zero the remaining height is negative 3." },
          ],
        },
        {
          question: "The curve $y=a/(x-2)+1$ passes through $(3,5)$. What is $a$?",
          choices: [
            { text: "$1$", feedback: "One is the denominator at this input." },
            { text: "$4$", correct: true, feedback: "The denominator is 1. Subtract 1 from the height 5 to get 4." },
            { text: "$5$", feedback: "The height includes the upward shift." },
            { text: "$6$", feedback: "Undo the vertical shift by subtraction." },
          ],
        },
      ],
      takeaways: [
        "In $a/(x-h)+k$, track the guides $x=h$ and $y=k$, then use a point to recover the scale.",
        "List the original denominator’s zeros before simplifying.",
        "A finite value in the reduced rule gives the height of a hole at an excluded input.",
        "A zero denominator with a nonzero numerator in the reduced rule signals a vertical asymptote.",
      ],
    },
    moreChecks: [
      { question: "What is missing from the graph of $y=x/x$?", solution: "$(0,1)$. The height is always 1 where defined, but zero is excluded." },
      { question: "Where is the vertical asymptote of $1/(x+3)$?", solution: "$x=-3$. As $x$ approaches $-3$, the denominator approaches zero." },
      { question: "Which rule agrees with $(x^2-1)/(x-1)$ everywhere it is defined?", solution: "$x+1$. Cancel $x-1$ from $(x-1)(x+1)$ for $x\\ne1$." },
      { question: "As $x$ grows very large, which height does $2x/(x+1)$ approach?", solution: "$2$. Dividing top and bottom by $x$ gives $2/(1+1/x)$, which approaches 2." },
    ],
    check: {
      question: "Where is the hole in $(x^2-9)/(x-3)$?",
      solution: "The simplified rule is $x+3$ with $x=3$ excluded, so the hole is at $(3,6)$.",
    },
  },
];

export const extraData: Chapter[] = [
  {
    slug: "percentiles-and-normal-scores",
    title: "Percentiles and normal distributions",
    skill: "One-variable data: Distributions and measures of center and spread",
    skillCode: "STAT.NORMAL_DISTRIBUTION",
    relatedVideoSkills: ["STAT.DATA_DISPLAYS", "STAT.PERCENTILES"],
    related: ["one-variable-data", "percentile-rank", "measuring-spread"],
    intro: "Compare a score with the mean and read the fraction of scores below a cutoff.",
    sections: [
      {
        title: "What does the shaded area count?",
        text: "Picture a smooth curve over a large set of scores. The whole area represents 100% of the scores. A percentile describes position using the share below a cutoff in this continuous model. With a normal curve centered at 70, half the area lies below 70. Move the cutoff to 75 and watch the shaded area grow.",
        diagram: "normalAreas",
      },
      {
        title: "Read position from a display",
        text: "In a histogram, add the counts up to a bin boundary and divide by the total to estimate the fraction below it. A bin containing the cutoff generally hides the exact count you need.",
      },
      {
        title: "Measure distance in standard deviations",
        text: "Subtract the mean $\\mu$ from a score $x$, then divide by the standard deviation $\\sigma>0$. The result $z=(x-\\mu)/\\sigma$ counts standard deviations above or below the mean. For an approximately normal shape, about 68% of observations lie within one standard deviation of the mean. That leaves about 16% in each tail.",
      },
    ],
    example: {
      title: "Find the low tail by symmetry",
      question: "Scores follow a normal model with mean 70 and standard deviation 5. About what percent fall below 65?",
      steps: [
        "The cutoff 65 is one standard deviation below 70 because $70-5=65$.",
        "About 68% of the area lies from 65 to 75, leaving about $100-68=32$ percent outside.",
        "Symmetry splits that area equally between the two tails. About $32/2=16$ percent fall below 65.",
      ],
    },
    moreExamples: [{
      title: "Find the area below a higher score",
      question: "A nearly normal distribution has mean 70 and standard deviation 5. About what percent score below 75?",
      steps: [
        "The z-score is $(75-70)/5=1$.",
        "About 50% lie below the mean and about 34% lie between the mean and one standard deviation above it. Together that is about 84%.",
      ],
    }],
    pitfall: "The 68% rule depends on the distribution's shape. A z-score alone does not determine a percentile.",
    lesson: {
      quick: {
        question: "In a normal model centered at 70, what percent lies below 70?",
        choices: [
          { text: "16%", feedback: "That is about one lower tail beyond one standard deviation." },
          { text: "34%", feedback: "That is about the area between the mean and one standard deviation above it." },
          { text: "68%", feedback: "This covers a band on both sides of the mean." },
          { text: "50%", correct: true, feedback: "The center divides the symmetric curve into two equal halves." },
        ],
      },
      review: [
        {
          question: "Mean 70, standard deviation 5. Which score is one standard deviation above the mean?",
          choices: [
            { text: "$65$", feedback: "That is one step below." },
            { text: "$70$", feedback: "That is the mean itself." },
            { text: "$75$", correct: true, feedback: "Move up one step of 5 from 70." },
            { text: "$80$", feedback: "That is two steps above." },
          ],
        },
        {
          question: "What is the z-score of a score equal to the mean, with positive standard deviation?",
          choices: [
            { text: "$0$", correct: true, feedback: "The distance from the mean is zero." },
            { text: "$1$", feedback: "This would be one standard deviation above." },
            { text: "$-1$", feedback: "This would be one standard deviation below." },
            { text: "$100$", feedback: "Use the difference between the score and the mean." },
          ],
        },
        {
          question: "A cutoff has 80% of the area to its left. About what percentile is it?",
          choices: [
            { text: "20th", feedback: "20% lies to the right." },
            { text: "80th", correct: true, feedback: "An 80th percentile cutoff has about 80% below it." },
            { text: "50th", feedback: "The 50th percentile divides the area in half." },
            { text: "100th", feedback: "Some area remains above the cutoff." },
          ],
        },
      ],
      takeaways: [
        "A z-score measures signed distance from the mean in standard deviations.",
        "Under a continuous model, the area to the left gives the share below a cutoff.",
        "The familiar 68% estimate applies to the middle band of an approximately normal distribution.",
      ],
    },
    check: {
      question: "A value of 58 comes from a distribution with mean 64 and standard deviation 3. Find its z-score.",
      solution: "$(58-64)/3=-2$. The value is two standard deviations below the mean.",
    },
  },
  {
    slug: "sets-and-venn-diagrams",
    title: "Counting with Venn diagrams",
    skill: "Probability and conditional probability",
    skillCode: "STAT.SET_OPERATIONS",
    related: ["probability", "two-way-tables", "compound-events"],
    intro: "Count people who belong to both groups, either group, exactly one group or neither.",
    sections: [
      {
        title: "Where do the students who do both go?",
        text: "Of 12 students, 7 draw and 5 sing. Two do both. Put those two in the overlap first. They already count toward each group total, so only 5 more belong in drawing and 3 more in singing. Switch from “both” to “either” to see which regions count.",
        diagram: "overlapCount",
      },
      {
        title: "Fill the overlap first",
        text: "The intersection contains everyone in both groups. Subtract the intersection from each group total to find the two exclusive regions.",
      },
      {
        title: "Count the union and its complement",
        text: "The union contains everyone in at least one group. Adding the two totals counts the overlap twice, so subtract it once. Anyone outside the union belongs to neither group.",
      },
    ],
    example: {
      title: "Find who is outside the circles",
      question: "In the group of 12, how many students neither draw nor sing?",
      steps: [
        "Count the three regions inside the circles once each. There are $5+2+3=10$ students.",
        "Subtract from the class total. The remaining $12-10=2$ students do neither.",
        "Check using the group totals. Adding 7 and 5 includes the overlap twice, so subtract 2 to get 10 inside.",
      ],
    },
    moreExamples: [{
      title: "Turn the outside count into a probability",
      question: "Of 40 students, 22 play music, 18 play sports, and 7 do both. What is the probability a randomly chosen student does neither?",
      steps: [
        "There are $22+18-7=33$ students in the union.",
        "That leaves $40-33=7$ outside both circles. The probability is $7/40$.",
      ],
    }],
    pitfall: "The phrase ‘music or sports’ includes students who do both unless the question says ‘exactly one’.",
    lesson: {
      quick: {
        question: "Seven students draw and two of them also sing. How many draw only?",
        choices: [
          { text: "$7$", feedback: "This includes the two singers." },
          { text: "$5$", correct: true, feedback: "Subtract the two in both groups from 7." },
          { text: "$9$", feedback: "The two singers were already counted." },
          { text: "$2$", feedback: "2 is the overlap." },
        ],
      },
      review: [
        {
          question: "Which region represents students who both draw and sing?",
          choices: [
            { text: "Drawing only", feedback: "This leaves out all singers." },
            { text: "Singing only", feedback: "This leaves out everyone who draws." },
            { text: "Outside both", feedback: "Those students do neither." },
            { text: "The overlap", correct: true, feedback: "The shared region belongs to both circles." },
          ],
        },
        {
          question: "Eight people swim, six run and three do both. How many do at least one?",
          choices: [
            { text: "$14$", feedback: "Adding totals counts three people twice." },
            { text: "$8$", feedback: "This misses the runners who do not swim." },
            { text: "$11$", correct: true, feedback: "Use $8+6-3=11$ to count each person once." },
            { text: "$17$", feedback: "Subtract one copy of the overlap." },
          ],
        },
        {
          question: "A class has 20 students and 16 are inside at least one circle. How many are outside both?",
          choices: [
            { text: "$4$", correct: true, feedback: "Subtract the 16 inside from 20." },
            { text: "$16$", feedback: "This counts students inside." },
            { text: "$20$", feedback: "This is the full class." },
            { text: "$36$", feedback: "The 16 are already part of the 20." },
          ],
        },
      ],
      takeaways: [
        "Put the intersection in the overlap first.",
        "For at least one group, add both totals and subtract the overlap once.",
        "For exactly one group, count the two outside portions of the circles and skip the overlap.",
      ],
    },
    check: {
      question: "Of 40 students, 22 play music, 18 play sports and 7 do both. How many do exactly one activity?",
      solution: "Music only accounts for 15 and sports only for 11. Together they give 26.",
    },
  },
  {
    slug: "permutations-and-combinations",
    title: "Choosing teams and assigning roles",
    skillCode: "PROB.PERM_COMB",
    relatedVideoSkills: ["PROB.COUNTING_PRINCIPLES"],
    related: ["organized-counting", "probability", "sets-and-venn-diagrams"],
    intro: "Decide when to count different orders separately and when they describe the same group.",
    sections: [
      {
        title: "What changes when two names swap?",
        text: "Ari, Bo and Cam want to help at a concert. For a host and a timekeeper, Ari then Bo is different from Bo then Ari. These ordered choices are permutations. For two helpers with the same job, both lists describe the same team. These unordered choices are combinations.",
        diagram: "teamPairs",
      },
      {
        title: "Count successive choices",
        text: "For a captain and a deputy chosen from six people, there are six choices followed by five. Multiplication gives 30 assignments because each first choice can be paired with five second choices.",
      },
      {
        title: "Remove repeated arrangements",
        text: "For a two-person team, each pair appears twice in the ordered list. For a team of three, each group appears $3!=6$ times. Divide the ordered count by the number of arrangements of one group.",
      },
    ],
    example: {
      title: "Turn ordered pairs into teams",
      question: "How many two-person teams can Ari, Bo and Cam form?",
      steps: [
        "There are 3 choices for the first person and 2 left for the second. This makes $3\\cdot2=6$ ordered lists.",
        "Each team appears twice, once in each order. Divide by 2 to get $6/2=3$ teams.",
        "List the pairs to check. They are Ari and Bo, Ari and Cam, and Bo and Cam.",
      ],
    },
    moreExamples: [{
      title: "Choose a committee of three",
      question: "How many committees of three can be chosen from seven volunteers?",
      steps: [
        "Choosing three people in order gives $7\\cdot6\\cdot5=210$ lists.",
        "Each committee gives six lists, so there are $210/6=35$ committees.",
      ],
    }],
    pitfall: "Dividing by the team size only works for teams of two. Count all rearrangements of the chosen group.",
    lesson: {
      quick: {
        question: "Ari and Bo swap places on a two-person team with identical jobs. How many different teams do those two orders describe?",
        choices: [
          { text: "$0$", feedback: "The pair forms a valid team." },
          { text: "$2$", feedback: "There are two lists, but the team members are the same." },
          { text: "$1$", correct: true, feedback: "Both orders contain the same two people." },
          { text: "$4$", feedback: "Count the distinct sets of members." },
        ],
      },
      review: [
        {
          question: "Which job makes the order of two chosen names matter?",
          choices: [
            { text: "Host and deputy", correct: true, feedback: "The first and second names receive different roles." },
            { text: "Two helpers with equal roles", feedback: "Swapping the names leaves the same helpers." },
            { text: "A pair of classmates", feedback: "The pair stays the same after a swap." },
            { text: "Two audience members", feedback: "The two audience members have the same role." },
          ],
        },
        {
          question: "Four students can fill two distinct roles. No one can do both. How many assignments are possible?",
          choices: [
            { text: "$4$", feedback: "After the first choice, the other role still needs a person." },
            { text: "$6$", feedback: "This counts pairs with identical jobs." },
            { text: "$16$", feedback: "The first student cannot be picked again." },
            { text: "$12$", correct: true, feedback: "There are 4 choices followed by 3, giving 12." },
          ],
        },
        {
          question: "How many orders are possible for three different names?",
          choices: [
            { text: "$3$", feedback: "Each first choice has two possible orders for the rest." },
            { text: "$6$", correct: true, feedback: "There are $3\\cdot2\\cdot1=6$ orders." },
            { text: "$9$", feedback: "The number of choices goes down after each pick." },
            { text: "$27$", feedback: "This would allow names to repeat." },
          ],
        },
      ],
      takeaways: [
        "Swap two names to test whether order matters.",
        "Multiply the number of available choices at each step.",
        "For an unordered team of three, divide the ordered count by $3\\cdot2\\cdot1=6$.",
      ],
    },
    check: {
      question: "How many ways can seven volunteers fill three distinct offices?",
      solution: "Order matters, so the answer is $7\\cdot6\\cdot5=210$.",
    },
  },
  {
    slug: "expected-value",
    title: "Expected value and the cost to play",
    skillCode: "PROB.EXPECTED_VALUE",
    related: ["probability", "one-variable-data", "compound-events"],
    intro: "Use probabilities to find an average payout and account for the cost of playing.",
    sections: [
      {
        title: "What would an average play pay?",
        text: "A spinner has four equal sections. One pays 8 points and the other three pay zero. Imagine landing on each section once. The four payouts share 8 points, an average of 2 per play. This is the expected payout even though no section pays 2. Actual sets of four spins can vary.",
        diagram: "prizeShares",
      },
      {
        title: "Build a payoff list",
        text: "List mutually exclusive outcomes and their probabilities. The probabilities should sum to one. If there is a cost to play, decide whether each payoff is gross or net before averaging.",
      },
      {
        title: "Weight the outcomes",
        text: "Multiply each payoff by its probability, then add. A rare large prize contributes in proportion to how often it occurs.",
      },
    ],
    example: {
      title: "Subtract the cost once",
      question: "Each spin costs 3 points. One of four equal sections pays 8 points and the rest pay zero. What is the expected net gain?",
      steps: [
        "Weight each payout by its chance. The prize contributes $8(1/4)=2$ points and the other sections contribute $0(3/4)=0$.",
        "The expected payout is 2 points. Subtract the cost to get $2-3=-1$ point per spin.",
        "Over many spins, the player would expect to lose about one point per spin on average.",
      ],
    },
    moreExamples: [{
      title: "Find the net gain for a die game",
      question: "A game costs 2 dollars and pays 9 dollars on one face of a fair die. What is the expected net gain?",
      steps: [
        "The winning net gain is 7 dollars. On the other five faces the net gain is negative 2 dollars.",
        "The expected net gain is $7(1/6)-2(5/6)=-0.50$ dollars per play.",
      ],
    }],
    pitfall: "Subtract the entry fee exactly once. You can subtract it after averaging gross payouts or include it in every net outcome.",
    lesson: {
      quick: {
        question: "One of four equal sections pays 8 points and the others pay zero. What is the expected payout before costs?",
        choices: [
          { text: "$8$", feedback: "8 is the prize on the winning section." },
          { text: "$4$", feedback: "The prize occurs on a quarter of the sections." },
          { text: "$0$", feedback: "A rare win still contributes to the average." },
          { text: "$2$", correct: true, feedback: "Weight the prize by its chance to get $8/4=2$." },
        ],
      },
      review: [
        {
          question: "An average payout is 5 points and entry costs 2. What is the expected net gain?",
          choices: [
            { text: "$3$", correct: true, feedback: "The player keeps $5-2=3$ points on average." },
            { text: "$7$", feedback: "The fee is paid by the player." },
            { text: "$5$", feedback: "This is the payout before the fee." },
            { text: "$-3$", feedback: "Subtract cost from payout in that order." },
          ],
        },
        {
          question: "A fair coin pays 6 points for heads and 2 for tails. What is the expected payout?",
          choices: [
            { text: "$6$", feedback: "Include the smaller prize as well." },
            { text: "$8$", feedback: "Divide the sum by 2 for two equally likely outcomes." },
            { text: "$4$", correct: true, feedback: "Each outcome has weight one half, giving $(6+2)/2=4$." },
            { text: "$2$", feedback: "Include the larger prize too." },
          ],
        },
        {
          question: "A game pays 1 or 5 points with equal chances. Can its expected payout be 3?",
          choices: [
            { text: "No, 3 is missing", feedback: "The long-run average can fall between possible payouts." },
            { text: "Yes, it is the average", correct: true, feedback: "The two equally likely values average to 3." },
            { text: "No, it must be 5", feedback: "The maximum is only one outcome." },
            { text: "Only if every play pays 3", feedback: "The average need not occur on any single play." },
          ],
        },
      ],
      takeaways: [
        "List every outcome, including zero payouts.",
        "Multiply each outcome by its probability and sum the results.",
        "Subtract a fixed fee once to turn an average gross payout into an average net gain.",
      ],
    },
    check: {
      question: "A fair die pays 9 dollars on one face and zero on the other five. What fee gives an expected net gain of zero?",
      solution: "The gross expected payout is $9/6=1.50$ dollars. Charging that amount gives zero expected net gain.",
    },
  },
  {
    slug: "testing-a-claim",
    title: "Testing a claim about a population",
    skillCode: "STAT.INFERENCE",
    related: ["probability", "sample-inference", "study-design"],
    intro: "Count outcomes at least as extreme as an observation under a stated chance model.",
    sections: [
      {
        title: "How surprising are two heads?",
        text: "Suppose you decide in advance to look for a coin that favors heads. Under the fair-coin model, three independent tosses give eight equally likely sequences. If you see two heads, count every sequence with two heads and include three heads too. Three heads would provide even stronger evidence in the direction you chose.",
        diagram: "coinEvidence",
      },
      {
        title: "State the claim before seeing the data",
        text: "For a claim about a proportion, write a null value such as $p=0.5$. The alternative determines which outcomes count as more extreme. A one-sided test looks in the direction specified in advance.",
      },
      {
        title: "Compare with a chance model",
        text: "Under a fair-coin model, each particular sequence of independent tosses has the same probability. For a test, add the probabilities of the observed result and outcomes more extreme in the direction of the alternative.",
      },
      {
        title: "Make a decision",
        text: "Choose a significance level before collecting data. For a 5% level, reject the null if the p-value is at most $0.05$. A larger p-value means the evidence is insufficient to reject it. A two-sided test counts extreme results in either direction.",
      },
    ],
    example: {
      title: "Count results at least as extreme",
      question: "A coin gives two heads in three independent tosses. For a test looking for extra heads, what is the p-value under a fair-coin model?",
      steps: [
        "List the sequences with exactly two heads. They are HHT, HTH and THH.",
        "Include HHH because three heads is more extreme in the chosen direction.",
        "Four of eight equally likely sequences qualify, so the p-value is $4/8=0.5$. This result is common under the fair-coin model.",
      ],
    },
    moreExamples: [{
      title: "Test a run of five heads",
      question: "A coin lands heads on all five tosses. Test for a bias toward heads using a 5% significance level.",
      steps: [
        "Assume independent tosses and set the null to $p=0.5$ against $p>0.5$.",
        "Five heads is the most extreme count possible. Its null probability is $(1/2)^5=0.03125$.",
        "Since this is below 0.05, reject the fair-coin hypothesis at the chosen level.",
      ],
    }],
    pitfall: "A p-value describes outcomes under the null model. It does not give the probability that the null hypothesis is true.",
    lesson: {
      quick: {
        question: "In three tosses, which result is more extreme than two heads when testing for extra heads?",
        choices: [
          { text: "One head", feedback: "One head goes in the other direction." },
          { text: "Three heads", correct: true, feedback: "All three tosses landing heads goes farther in the chosen direction." },
          { text: "No heads", feedback: "This is extreme in the opposite direction." },
          { text: "Two heads", feedback: "This equals the observation." },
        ],
      },
      review: [
        {
          question: "What chance of heads does a fair-coin null model use?",
          choices: [
            { text: "$0$", feedback: "A fair coin can show heads." },
            { text: "$1/4$", feedback: "The two faces are equally likely." },
            { text: "$1/2$", correct: true, feedback: "Heads and tails each have half the probability." },
            { text: "$1$", feedback: "A fair coin can also show tails." },
          ],
        },
        {
          question: "Assuming the null model, which probability is the p-value?",
          choices: [
            { text: "This result or more extreme", correct: true, feedback: "It measures how unusual the data would be under the null in the specified test." },
            { text: "The null is true", feedback: "The calculation assumes the null model while evaluating the data." },
            { text: "Only the exact result", feedback: "Include results that are more extreme too." },
            { text: "Only less extreme results", feedback: "Count the observed result and outcomes farther in the direction being tested." },
          ],
        },
        {
          question: "With a 5% significance level, which p-value leads to rejection?",
          choices: [
            { text: "$0.50$", feedback: "50% is above the cutoff." },
            { text: "$0.20$", feedback: "20% exceeds the cutoff." },
            { text: "$0.10$", feedback: "10% is still above 5%." },
            { text: "$0.03$", correct: true, feedback: "3% is smaller than the chosen 5% threshold." },
          ],
        },
      ],
      takeaways: [
        "State the null model and the direction of the test in advance.",
        "Include the observed result and outcomes more extreme in the chosen direction.",
        "A small p-value gives evidence against the null model. A large one leaves the question open.",
      ],
    },
    check: {
      question: "A coin lands heads on all five independent tosses. At a 5% significance level, what changes if you test for bias in either direction?",
      solution: "All tails is equally extreme. The two-sided p-value is $2/32=0.0625$, above 0.05.",
    },
  },
];

export const extraGeometry: Chapter[] = [
  {
    slug: "motions-on-the-coordinate-plane",
    title: "Rigid motions and dilations on the coordinate plane",
    skillCode: "GEO.TRANSFORMATIONS",
    relatedVideoSkills: ["GEO.COORDINATE"],
    related: ["similarity-and-scale", "circles", "function-transformations"],
    intro: "Track both endpoints of a segment to tell a rigid motion from a change in scale.",
    sections: [
      {
        title: "Does the segment keep its length?",
        text: "Take a segment from $(1,1)$ to $(3,1)$. A translation adds the same amounts to both endpoints, so the gap between them stays 2 units. A dilation centered at the origin with scale factor 2 doubles each coordinate. Switch between the moves and compare the lengths of the original and its image.",
        diagram: "segmentMotion",
      },
      {
        title: "Translate, reflect, or rotate",
        text: "A translation adds the same vector to both endpoints. Reflection across the horizontal axis sends $(x,y)$ to $(x,-y)$. Reflection across the vertical axis sends $(x,y)$ to $(-x,y)$. A counterclockwise quarter turn about the origin sends it to $(-y,x)$.",
      },
      {
        title: "Check a motion with distance",
        text: "Use the horizontal and vertical changes as the legs of a right triangle. A rigid motion preserves the hypotenuse even when the legs change direction.",
      },
      {
        title: "Dilate from a center",
        text: "A dilation with positive scale factor $k$ multiplies every distance from the center by $k$. With the origin as center, multiply both coordinates by $k$. From any other center, subtract its coordinates, scale the displacement, and add the center back.",
      },
    ],
    example: {
      title: "Move the same segment two ways",
      question: "Start with $A=(1,1)$ and $B=(3,1)$. Compare moving right 1 and up 2 with doubling both coordinates from the origin.",
      steps: [
        "For the translation, add 1 to each horizontal coordinate and 2 to each vertical coordinate. The new endpoints are $(2,3)$ and $(4,3)$.",
        "Their horizontal gap is $4-2=2$, equal to the original length.",
        "Start over for the dilation. The new endpoints are $(2,2)$ and $(6,2)$. The gap is $6-2=4$, twice the original length.",
      ],
    },
    moreExamples: [{
      title: "Rotate a segment and check its length",
      question: "Rotate the segment from $(1,2)$ to $(4,6)$ a quarter turn counterclockwise about the origin. How long is the image?",
      steps: [
        "The image endpoints are $(-2,1)$ and $(-6,4)$.",
        "The horizontal change is $-4$ and the vertical change is 3. The length is $\\sqrt{16+9}=5$, the same as the original.",
      ],
    }],
    pitfall: "Rotations depend on their center. The quarter-turn rule here assumes the origin.",
    lesson: {
      quick: {
        question: "A segment of length 5 moves 3 units right. What is its new length?",
        choices: [
          { text: "$8$", feedback: "The shift changes both endpoints equally." },
          { text: "$2$", feedback: "Neither end moves closer to the other." },
          { text: "$15$", feedback: "The shift is not a scale factor." },
          { text: "$5$", correct: true, feedback: "A translation keeps the distance between endpoints." },
        ],
      },
      review: [
        {
          question: "Dilate $(2,3)$ by a factor of 2 about the origin. Where does it go?",
          choices: [
            { text: "$(4,5)$", feedback: "Multiply each coordinate by 2." },
            { text: "$(4,6)$", correct: true, feedback: "Double 2 and 3 to get 4 and 6." },
            { text: "$(2,6)$", feedback: "Both coordinates must double." },
            { text: "$(1,1.5)$", feedback: "That uses a factor of one half." },
          ],
        },
        {
          question: "Reflect $(3,2)$ across the vertical axis.",
          choices: [
            { text: "$(3,-2)$", feedback: "This reflects across the horizontal axis." },
            { text: "$(-3,-2)$", feedback: "Only the horizontal coordinate changes sign." },
            { text: "$(-3,2)$", correct: true, feedback: "Move the same distance to the left and keep the height." },
            { text: "$(2,3)$", feedback: "Swapping coordinates reflects across $y=x$." },
          ],
        },
        {
          question: "A quarter-turn counterclockwise about the origin sends $(1,0)$ to which point?",
          choices: [
            { text: "$(0,1)$", correct: true, feedback: "The positive horizontal direction turns straight up." },
            { text: "$(0,-1)$", feedback: "That would be a clockwise turn." },
            { text: "$(-1,0)$", feedback: "This is a half-turn." },
            { text: "$(1,1)$", feedback: "Rotation preserves distance from the origin." },
          ],
        },
      ],
      takeaways: [
        "Apply the same rule to every point.",
        "Translations, rotations and reflections preserve distances.",
        "A dilation with positive scale factor $k$ multiplies all lengths by $k$.",
      ],
    },
    check: {
      question: "Reflect $(-3,5)$ across the horizontal axis, then translate 2 units right.",
      solution: "Reflection gives $(-3,-5)$. Translation gives $(-1,-5)$.",
    },
  },
  {
    slug: "proving-triangle-congruence",
    title: "Triangle congruence and polygon proofs",
    skill: "Lines, angles, and triangles",
    practiceTopic: "Which triangle facts are sufficient?",
    leadVideo: { title: "Triangle congruence on the SAT | EPIC Prep", url: "https://www.youtube.com/watch?v=aqpQkVytdEQ" },
    skillCode: "GEO.CONGRUENCE",
    relatedVideoSkills: ["GEO.POLYGONS", "GEO.GEOMETRIC_REASONING"],
    related: ["writing-geometry-proofs", "polygon-angle-sums", "similarity-and-scale"],
    intro: "Match corners and sides to decide when two triangles are exactly the same size and shape.",
    sections: [
      {
        title: "Could one triangle cover the other?",
        text: "Imagine cutting out a triangle and flipping the paper over. The corners move, but the lengths and angles stay the same. Two triangles that can line up exactly are congruent. In the picture, match each pair of equal sides first. Then look at the corners where those sides meet.",
        diagram: "matchingTriangles",
      },
      {
        title: "Name the corresponding parts",
        text: "SSS uses three pairs of equal sides. SAS uses two sides and the angle between them. Name the vertices in matching order so you can identify which angles correspond afterward.",
      },
      {
        title: "Use the shared side",
        text: "A diagonal belongs to both triangles it forms. Mark that side equal to itself, then look for two other pairs supplied by the problem. Use the resulting congruence to justify a new equality.",
      },
      {
        title: "Which measurements lock the shape?",
        text: "Picture a frame with a hinge at A. Try each set of facts below. With two angles fixed, you can enlarge the frame. With two sides and the angle between them fixed, the third side has to connect two fixed endpoints. With a different angle fixed, a second endpoint may still work.",
        diagram: "triangleTests",
      },
      {
        title: "Look for the included part",
        text: "An included angle sits between the two named sides. An included side joins the two named angles. Start by marking exactly what you know. You can turn or reflect either drawing to line up the matching parts.",
        table: {
          headers: ["Facts", "What is fixed?", "Conclusion"],
          rows: [
            ["AA", "Two angles", "Similar"],
            ["SSS", "Three sides", "Congruent"],
            ["SAS", "Two sides and their included angle", "Congruent"],
            ["ASA", "Two angles and their included side", "Congruent"],
            ["AAS", "Two angles and a different side", "Congruent"],
          ],
          caption: "Each row assumes the indicated parts match in both triangles.",
        },
      },
      {
        title: "Why two angles and one side work",
        text: "The angle sum fixes the third angle, so AA gives the same shape. A pair of equal corresponding sides then forces the scale factor to be 1. This explains both ASA and AAS. Equal sides in unrelated positions cannot establish that scale factor.",
      },
      {
        title: "When two sides leave a choice",
        text: "With SSA the given angle is opposite one of the known sides. The free endpoint of that side can sometimes reach two places on the same ray. One counterexample is enough to rule out SSA as a general test. A useful exception is a pair of right triangles with matching hypotenuses and one matching leg. The Pythagorean theorem fixes the remaining leg.",
      },
    ],
    example: {
      title: "Match corners by their neighbors",
      question: "In triangle $ABC$, the sides $AB,BC,AC$ measure 4, 3 and 5. In triangle $DEF$, the sides $DE,EF,DF$ measure 4, 3 and 5. Which angle matches angle $B$?",
      steps: [
        "The 4-unit sides match, as do the 3-unit sides and the 5-unit sides. Three equal side pairs establish congruence by SSS.",
        "At $B$, the sides of lengths 4 and 3 meet. In the second triangle those sides meet at $E$.",
        "Therefore angle $B$ equals angle $E$. Flipping the drawing leaves the matching corners unchanged.",
      ],
    },
    moreExamples: [{
      title: "Prove that a diagonal bisects an angle",
      question: "A kite has $AB=AD$ and $BC=DC$. Why does diagonal $AC$ bisect angle $BAD$?",
      steps: [
        "Compare triangles $ABC$ and $ADC$. Two side pairs are given and $AC$ is shared.",
        "SSS proves congruence. The corresponding angles $BAC$ and $CAD$ are equal, so $AC$ bisects the angle.",
      ],
    }, {
      title: "Distinguish ASA from AAS",
      question: "Angles A and B match D and E. Would $AC=DF$ be enough to prove triangles ABC and DEF congruent?",
      steps: [
        "The included sides are AB and DE. The given equal sides AC and DF each touch only one of the named angles.",
        "This is AAS. The third angles match because each triangle totals $180^\\circ$. The equal corresponding sides fix the scale at 1.",
      ],
    }, {
      title: "Build two triangles from the same facts",
      question: "Let $A=(0,0)$ and $C=(6,4)$. Point B is on the positive horizontal axis and $BC=5$. Does this determine AB?",
      steps: [
        "The foot of the perpendicular from C is $(6,0)$. The vertical distance is 4, so the horizontal distance from the foot to B is $\\sqrt{5^2-4^2}=3$.",
        "B can lie at $x=6-3=3$ or $x=6+3=9$. Both give the same AC, BC and angle A.",
        "The third side AB can measure 3 or 9. These triangles cannot be congruent.",
      ],
    }],
    pitfall: "Three equal angle pairs establish similarity. To prove congruence you also need information that fixes the size.",
    lesson: {
      quick: {
        question: "Two triangles have the same three angles. What must be true?",
        choices: [
          { text: "They have equal areas", feedback: "Scaling the sides changes the area." },
          { text: "They are similar", correct: true, feedback: "Two matching angles already fix the shape." },
          { text: "Their perimeters match", feedback: "A larger copy has a longer perimeter." },
          { text: "They are congruent", feedback: "The side lengths can still change." },
        ],
      },
      review: [
        {
          question: "The sides AB and AC are marked. Which angle would complete SAS?",
          choices: [
            { text: "Angle B", feedback: "AC does not touch B." },
            { text: "Angle C", feedback: "AB does not touch C." },
            { text: "Any angle", feedback: "Only the included angle completes SAS." },
            { text: "Angle A", correct: true, feedback: "Both named sides meet at A." },
          ],
        },
        {
          question: "Angles A and B match angles D and E, and $AB=DE$. Which test uses these facts directly?",
          choices: [
            { text: "ASA", correct: true, feedback: "The equal sides connect the two marked angles." },
            { text: "AAS", feedback: "The given side lies between the two marked angles." },
            { text: "SSS", feedback: "Only one matching side pair is given." },
            { text: "SAS", feedback: "SAS needs a second matching side pair." },
          ],
        },
        {
          question: "Two triangles are similar. Which extra fact guarantees congruence?",
          choices: [
            { text: "A third angle matches", feedback: "Similarity already gives all three angle pairs." },
            { text: "Both have an acute angle", feedback: "That holds for every triangle." },
            { text: "A corresponding side pair is equal", correct: true, feedback: "This makes the scale factor 1." },
            { text: "Both have a longest side", feedback: "That gives no comparison of their sizes." },
          ],
        },
      ],
      takeaways: [
        "Match vertices in order before comparing sides.",
        "For SAS, check where the two given sides meet.",
        "AA fixes the shape. One equal corresponding length fixes the size.",
      ],
    },
    moreChecks: [
      {
        question: "Triangles $ABC$ and $DEF$ are congruent in that order. Which vertex matches $B$?",
        solution: "$E$. Both letters are second in their triangle names.",
      },
      { question: "Name the test that uses three matching pairs of sides.", solution: "SSS. Each S represents one matching side pair." },
      { question: "Which angle lies between $AB$ and $BC$?", solution: "Angle $B$. The two sides meet at $B$." },
      {
        question: "Two triangles share a diagonal $AC$. What length equality can you use immediately?",
        solution: "$AC=AC$. Both triangles use the very same segment.",
      },
      {
        question: "How does triangulating a convex pentagon from one vertex give its interior angle sum?",
        solution: "Two diagonals split it into three triangles. Their angles fill the pentagon, giving $3(180^\\circ)=540^\\circ$.",
      },
    ],
    check: {
      question: "Triangles ABC and DEF are similar in that order. Suppose $AB=DF=8$. Must they be congruent?",
      solution: "No. AB corresponds to DE. For example, take AB, BC and AC to be 8, 6 and 4. Double them to get DE, EF and DF of 16, 12 and 8. The given equality holds even though the scale factor is 2.",
    },
  },
];
