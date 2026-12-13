import type { Chapter } from "./sat-textbook";

export const foundationReadings: Chapter[] = [
  {
    slug: "signed-arithmetic",
    title: "Signs, powers, and order of operations",
    skillCode: "NUM.ORDER_OPS",
    relatedVideoSkills: ["NUM.INTEGER_OPS"],
    intro:
      "A negative sign can belong to a number or tell you to subtract. Parentheses make that distinction visible before you calculate.",
    sections: [
      {
        title: "Decide what the exponent acts on",
        text: "In $(-3)^2$, both factors are negative, so the product is 9. In $-3^2$, the exponent acts on 3 first, giving $-(3^2)=-9$. Rewriting a power as repeated multiplication is a reliable way to check its sign.",
      },
      {
        title: "Track subtraction as a change",
        text: "Subtracting $-5$ has the same effect as adding 5. Once powers and products are evaluated, combine additions and subtractions from left to right. Keeping one expression per line makes a lost sign easier to catch.",
      },
    ],
    example: {
      question: "Evaluate $-2^2-3(1-5)$.",
      steps: [
        "The power gives $-4$, and the parentheses give $-4$.",
        "The product is $3(-4)=-12$. The remaining subtraction gives $-4-(-12)=8$.",
      ],
    },
    pitfall:
      "Putting parentheses around a base can change the value of a power. Copy them exactly.",
    check: {
      question: "What is $(-2)^3-(-4)^2$?",
      solution: "The powers are $-8$ and $16$, so the result is $-24$.",
    },
  },
  {
    slug: "number-forms",
    title: "Fractions, decimals, and kinds of numbers",
    skillCode: null,
    relatedVideoSkills: ["NUM.FRACTIONS", "NUM.DECIMALS", "NUM.REAL_NUMBERS"],
    intro:
      "Changing the form of a number can turn an awkward calculation into a short one. The value stays the same through each conversion.",
    sections: [
      {
        title: "Recognize an exact representation",
        text: "A rational number can be expressed as a ratio of integers with nonzero denominator. Its decimal terminates or repeats. A nonterminating decimal with no repeating pattern is irrational. A finite display on a calculator can be a rounded approximation of either kind.",
      },
      {
        title: "Choose a useful form",
        text: "For $0.375$ of a quantity, write $375/1000=3/8$. Divide the quantity by 8, then triple it. For money, a decimal can be more convenient because hundredths correspond to cents.",
      },
    ],
    example: {
      question:
        "A spool holds 24 meters. Three pieces of length 1.25 meters are cut off. What fraction of the spool remains?",
      steps: [
        "The cut pieces use $3(1.25)=3.75$ meters, leaving $20.25$ meters.",
        "Divide the remainder by the original length. Multiplying numerator and denominator of $20.25/24$ by 4 gives $81/96=27/32$.",
      ],
    },
    pitfall:
      "A fraction of the original uses the original amount in the denominator.",
    check: {
      question: "Which is larger, $5/12$ or $0.42$?",
      solution:
        "Cross-multiply $5/12$ and $42/100$. Since $500<504$, $0.42$ is larger.",
    },
  },
  {
    slug: "scientific-notation",
    title: "Scientific notation and estimation",
    skillCode: "NUM.SCI_NOTATION",
    relatedVideoSkills: ["NUM.ESTIMATION"],
    intro:
      "Use a power of ten to track scale while the leading number carries the precision. An estimate helps catch a misplaced decimal point.",
    sections: [
      {
        title: "Normalize the coefficient",
        text: "For a positive number, write $a\\times10^n$ with $1\\le a<10$. Moving the decimal one place left divides the coefficient by ten, so raise the exponent by one to compensate.",
      },
      {
        title: "Estimate before multiplying",
        text: "Multiply the coefficients and add the exponents. If the product coefficient reaches ten, normalize again. Rounding the original factors to one significant digit gives a quick check on the order of magnitude.",
      },
    ],
    example: {
      question:
        "Each sensor reading occupies $2.4\\times10^3$ bytes. Estimate and then calculate the space for $5\\times10^4$ readings.",
      steps: [
        "Rounding $2.4$ to 2 suggests about $10^8$ bytes.",
        "The exact product is $12\\times10^7=1.2\\times10^8$ bytes. Its scale agrees with the estimate.",
      ],
    },
    pitfall:
      "A negative exponent makes a positive number small. It does not make the number negative.",
    check: {
      question: "Write $0.000072$ in scientific notation.",
      solution: "$7.2\\times10^{-5}$.",
    },
  },
  {
    slug: "function-inputs",
    title: "Function notation, domain, and range",
    skillCode: "FUNC.DOMAIN_RANGE",
    relatedVideoSkills: ["FUNC.CONCEPT"],
    intro:
      "A function assigns one output to each allowed input. Start by determining which inputs the rule accepts, then work out what values can emerge.",
    sections: [
      {
        title: "Check the input restrictions",
        text: "Over the reals, an even root needs a nonnegative radicand, and a denominator must be nonzero. If the same expression is both a square root and a denominator, its radicand must be strictly positive.",
      },
      {
        title: "Describe the outputs",
        text: "Range asks which outputs actually occur. Try an equation $y=f(x)$ and ask whether an allowed input can produce a proposed $y$. A graph offers the same test by drawing a horizontal line at that height.",
      },
    ],
    example: {
      question: "Find the domain and range of $f(x)=\\sqrt{x-2}+3$.",
      steps: [
        "Require $x-2\\ge0$, so the domain is $[2,\\infty)$.",
        "The square root starts at zero and attains every nonnegative value. Adding 3 gives range $[3,\\infty)$. The endpoint occurs at $x=2$.",
      ],
    },
    pitfall:
      "Keep the input restriction and the output restriction attached to their respective variables.",
    check: {
      question: "Find the domain of $g(x)=1/\\sqrt{x+4}$.",
      solution: "The denominator must be positive, giving $x>-4$.",
    },
  },
  {
    slug: "piecewise-rules",
    title: "Piecewise functions and boundary points",
    skillCode: "FUNC.PIECEWISE",
    intro:
      "Some rules change when the input crosses a threshold. Choose the applicable interval before substituting a number.",
    sections: [
      {
        title: "Follow the inequality signs",
        text: "The condition beside each formula tells you when to use it. A filled endpoint on a graph includes the boundary value. An open endpoint shows a value approached through that piece.",
      },
      {
        title: "Translate a tiered price",
        text: "A flat charge for the first two hours followed by an hourly rate applies the new rate only to the extra time. Use $t-2$ to count those extra hours.",
      },
    ],
    example: {
      question:
        "A locker costs 6 dollars for up to 2 hours and 1.50 dollars per additional hour, prorated continuously. What does 4.5 hours cost?",
      steps: [
        "Use the second rule because $4.5>2$. The extra time is $4.5-2=2.5$ hours.",
        "The cost is $6+1.5(2.5)=9.75$ dollars. At exactly 2 hours the first rule gives 6 dollars.",
      ],
    },
    pitfall:
      "A per-hour rate in a second tier may apply only to the portion above the threshold.",
    check: {
      question:
        "If $f(x)=x+4$ for $x<1$ and $f(x)=2x$ for $x\\ge1$, what are $f(0)$ and $f(1)$?",
      solution:
        "The first rule gives $f(0)=4$. The second includes the endpoint and gives $f(1)=2$.",
    },
  },
];

export const extraAlgebra: Chapter[] = [
  {
    slug: "rearranging-formulas",
    title: "Rearranging formulas with several variables",
    skillCode: "ALG.REARRANGE_FORMULAS",
    skill: "Linear equations in one variable",
    intro:
      "When you solve for a letter, the other letters act as known quantities. Leave the units and any restrictions attached to the result.",
    sections: [
      {
        title: "Undo the outer operation",
        text: "Look at the last operation applied to the target. In $A=\\tfrac12 h(b+c)$, multiply by 2 before dividing by the sum. That keeps the grouped expression intact.",
      },
      {
        title: "Gather repeated appearances",
        text: "If the target appears in several terms, move those terms to one side and factor it out. Division is valid only when the factor you divide by is nonzero.",
      },
    ],
    example: {
      question:
        "Solve $P=2L+2W$ for $W$ and use the result for a rectangle with $P=38$ and $L=12$.",
      steps: [
        "Subtract $2L$ and divide by 2 to get $W=(P-2L)/2$.",
        "Substitute the known values to obtain $(38-24)/2=7$. Check that $2(12)+2(7)=38$.",
      ],
    },
    pitfall:
      "When dividing a sum, divide every term or enclose the full numerator in parentheses.",
    check: {
      question: "Solve $y=mx+b$ for $x$ assuming $m\\ne0$.",
      solution: "$x=(y-b)/m$.",
    },
  },
  {
    slug: "absolute-value-distance",
    title: "Absolute value as distance",
    skillCode: "ALG.ABSOLUTE_VALUE",
    skill: "Linear inequalities in one or two variables",
    intro:
      "The expression $|x-h|$ measures distance from $h$ on a number line. Thinking in distances explains why an equation can produce two answers.",
    sections: [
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
      question:
        "A part should measure 50 mm with a tolerance of 0.3 mm. Which measurements pass inspection?",
      steps: [
        "Write the permitted deviation as $|x-50|\\le0.3$.",
        "Subtract and add the tolerance to obtain $49.7\\le x\\le50.3$. A measurement of 50.31 mm lies outside.",
      ],
    },
    pitfall:
      "An absolute value is nonnegative. An equation that requires a negative distance has no real solution.",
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
    skillCode: "ALG.EXPONENT_RULES",
    relatedVideoSkills: ["ALG.RADICALS", "ALG.RATIONAL_EXPONENTS"],
    skill: "Equivalent expressions",
    intro:
      "Exponents count repeated factors and extend naturally to roots. Identify the base before combining powers.",
    sections: [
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
      question: "Simplify $(27x^6)^{2/3}$ for $x>0$.",
      steps: [
        "Take the cube root first. The cube root of 27 is 3 and the cube root of $x^6$ is $x^2$.",
        "Square the result to get $(3x^2)^2=9x^4$.",
      ],
    },
    pitfall: "An exponent on parentheses applies to every factor inside.",
    check: {
      question: "Evaluate $16^{-3/4}$.",
      solution:
        "The fourth root of 16 is 2. Cube it and take the reciprocal to get $1/8$.",
    },
  },
  {
    slug: "polynomial-division",
    title: "Polynomial division, remainders, and zeros",
    skillCode: "ALG.POLYNOMIAL_DIVISION",
    relatedVideoSkills: ["ALG.POLYNOMIAL_ZEROS", "FUNC.POLYNOMIAL"],
    skill: "Equivalent expressions",
    intro:
      "Division connects the arithmetic of polynomials to their graphs. A zero remainder identifies a factor and a horizontal intercept.",
    sections: [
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
      question: "Divide $x^3-4x+3$ by $x-1$.",
      steps: [
        "The leading term is $x^2$. Subtract $x^3-x^2$ to leave $x^2-4x+3$.",
        "The next term is $x$. Subtract $x^2-x$ to leave $-3x+3$.",
        "The final term is $-3$ and the remainder is zero. The quotient is $x^2+x-3$, and $x=1$ is a zero.",
      ],
    },
    pitfall:
      "When subtracting a product, reverse the sign of every term in that product.",
    check: {
      question: "What is the remainder when $x^3+2x-1$ is divided by $x+2$?",
      solution: "Evaluate at $-2$ to get $-8-4-1=-13$.",
    },
  },
  {
    slug: "rational-functions",
    title: "Rational functions, holes, and asymptotes",
    skillCode: "FUNC.RATIONAL",
    relatedVideoSkills: ["ALG.RATIONAL_EXPRESSIONS"],
    skill: "Equivalent expressions",
    intro:
      "A quotient of polynomials can have missing points or branches near a forbidden input. Factor first so that you can distinguish the two behaviors.",
    sections: [
      {
        title: "Keep the original domain",
        text: "Record every input where the original denominator is zero. Cancel common factors to describe the curve elsewhere. A canceled factor produces a hole if the simplified rule stays finite there.",
      },
      {
        title: "Read behavior near a remaining denominator zero",
        text: "If the simplified denominator tends to zero while the numerator stays nonzero, the graph has a vertical asymptote. For large inputs, compare the leading powers to determine whether the graph approaches a horizontal line.",
      },
    ],
    example: {
      question: "Analyze $f(x)=(x^2-1)/((x-1)(x+2))$.",
      steps: [
        "The original denominator excludes $1$ and $-2$. Cancel $x-1$ to obtain $(x+1)/(x+2)$ on that domain.",
        "Substituting 1 into the simplified rule gives $2/3$, so the hole is at $(1,2/3)$. At $x=-2$ there is a vertical asymptote.",
        "The leading coefficients have ratio 1, giving the horizontal asymptote $y=1$.",
      ],
    },
    pitfall:
      "A canceled input remains excluded even if the simplified formula produces a finite output there.",
    check: {
      question: "Where is the hole in $(x^2-9)/(x-3)$?",
      solution:
        "The simplified rule is $x+3$ with $x=3$ excluded, so the hole is at $(3,6)$.",
    },
  },
];

export const extraData: Chapter[] = [
  {
    slug: "percentiles-and-normal-scores",
    title: "Percentiles and normal distributions",
    skillCode: "STAT.NORMAL_DISTRIBUTION",
    relatedVideoSkills: ["STAT.DATA_DISPLAYS", "STAT.PERCENTILES"],
    skill: "One-variable data: Distributions and measures of center and spread",
    intro:
      "A score of 80 could be ordinary in one class and unusually high in another. Rank and distance from the mean answer different comparison questions.",
    sections: [
      {
        title: "Read position from a display",
        text: "In a histogram, add the counts up to a bin boundary and divide by the total to estimate the fraction below it. A bin containing the cutoff generally hides the exact count you need.",
      },
      {
        title: "Measure distance in standard deviations",
        text: "A z-score is $(x-\\mu)/\\sigma$. If the distribution is approximately normal, about 68% of observations lie within one standard deviation of the mean. Symmetry then leaves about 16% in each tail.",
      },
    ],
    example: {
      question:
        "A nearly normal distribution has mean 70 and standard deviation 5. About what percent score below 75?",
      steps: [
        "The z-score is $(75-70)/5=1$.",
        "About 50% lie below the mean and about 34% lie between the mean and one standard deviation above it. Together that is about 84%.",
      ],
    },
    pitfall:
      "The 68% rule depends on the distribution's shape. A z-score alone does not determine a percentile.",
    check: {
      question:
        "A value of 58 comes from a distribution with mean 64 and standard deviation 3. Find its z-score.",
      solution:
        "$(58-64)/3=-2$. The value is two standard deviations below the mean.",
    },
  },
  {
    slug: "sets-and-venn-diagrams",
    title: "Counting with Venn diagrams",
    skillCode: "STAT.SET_OPERATIONS",
    skill: "Probability and conditional probability",
    intro:
      "A survey respondent can belong to two groups. A Venn diagram makes that overlap visible before you turn counts into probabilities.",
    sections: [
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
      question:
        "Of 40 students, 22 play music, 18 play sports, and 7 do both. What is the probability a randomly chosen student does neither?",
      steps: [
        "There are $22+18-7=33$ students in the union.",
        "That leaves $40-33=7$ outside both circles. The probability is $7/40$.",
      ],
    },
    pitfall:
      "The phrase ‘music or sports’ includes students who do both unless the question says ‘exactly one’.",
    check: {
      question: "In that survey, how many students do exactly one activity?",
      solution:
        "Music only accounts for 15 and sports only for 11. Together they give 26.",
    },
  },
  {
    slug: "permutations-and-combinations",
    title: "Choosing teams and assigning roles",
    skillCode: "PROB.PERM_COMB",
    relatedVideoSkills: ["PROB.COUNTING_PRINCIPLES"],
    intro:
      "Imagine swapping two chosen people. If the swap changes the outcome, keep the ordering in your count.",
    sections: [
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
      question:
        "How many committees of three can be chosen from seven volunteers?",
      steps: [
        "Choosing three people in order gives $7\\cdot6\\cdot5=210$ lists.",
        "Each committee gives six lists, so there are $210/6=35$ committees.",
      ],
    },
    pitfall:
      "Dividing by the team size only works for teams of two. Count all rearrangements of the chosen group.",
    check: {
      question:
        "How many ways can seven volunteers fill three distinct offices?",
      solution: "Order matters, so the answer is $7\\cdot6\\cdot5=210$.",
    },
  },
  {
    slug: "expected-value",
    title: "Expected value and the cost to play",
    skillCode: "PROB.EXPECTED_VALUE",
    intro:
      "An expected value describes the average outcome over many repetitions. It can be a number that never occurs on one play.",
    sections: [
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
      question:
        "A game costs 2 dollars and pays 9 dollars on one face of a fair die. What is the expected net gain?",
      steps: [
        "The winning net gain is 7 dollars. On the other five faces the net gain is negative 2 dollars.",
        "The expected net gain is $7(1/6)-2(5/6)=-0.50$ dollars per play.",
      ],
    },
    pitfall:
      "Subtract the entry fee exactly once. You can subtract it after averaging gross payouts or include it in every net outcome.",
    check: {
      question: "What entry fee would make the same game fair on average?",
      solution:
        "The gross expected payout is $9/6=1.50$ dollars. Charging that amount gives zero expected net gain.",
    },
  },
  {
    slug: "testing-a-claim",
    title: "Testing a claim about a population",
    skillCode: "STAT.INFERENCE",
    intro:
      "A sample can differ from a population claim through chance alone. A hypothesis test asks how surprising the sample would be under a specified claim.",
    sections: [
      {
        title: "State the claim before seeing the data",
        text: "For a claim about a proportion, write a null value such as $p=0.5$. The alternative determines which outcomes count as more extreme. A one-sided test looks in the direction specified in advance.",
      },
      {
        title: "Compare with a chance model",
        text: "Under a fair-coin model, each particular sequence of independent tosses has the same probability. For a test, add the probabilities of the observed result and outcomes more extreme in the direction of the alternative.",
      },
    ],
    example: {
      question:
        "A coin lands heads on all five tosses. Test for a bias toward heads using a 5% significance level.",
      steps: [
        "Assume independent tosses and set the null to $p=0.5$ against $p>0.5$.",
        "Five heads is the most extreme count possible. Its null probability is $(1/2)^5=0.03125$.",
        "Since this is below 0.05, reject the fair-coin hypothesis at the chosen level.",
      ],
    },
    pitfall:
      "A p-value describes outcomes under the null model. It does not give the probability that the null hypothesis is true.",
    check: {
      question:
        "For the same five tosses, what changes if the alternative was a bias in either direction?",
      solution:
        "All tails is equally extreme. The two-sided p-value is $2/32=0.0625$, above 0.05.",
    },
  },
];

export const extraGeometry: Chapter[] = [
  {
    slug: "motions-on-the-coordinate-plane",
    title: "Rigid motions and dilations on the coordinate plane",
    skillCode: "GEO.TRANSFORMATIONS",
    relatedVideoSkills: ["GEO.COORDINATE"],
    intro:
      "A transformation gives a rule for moving every point. Test it on two endpoints to see what happens to the segment between them.",
    sections: [
      {
        title: "Translate, reflect, or rotate",
        text: "A translation adds the same vector to both endpoints. Reflection across the vertical axis sends $(x,y)$ to $(-x,y)$. A counterclockwise quarter turn about the origin sends it to $(-y,x)$.",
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
      question:
        "Rotate the segment from $(1,2)$ to $(4,6)$ a quarter turn counterclockwise about the origin. How long is the image?",
      steps: [
        "The image endpoints are $(-2,1)$ and $(-6,4)$.",
        "The horizontal change is $-4$ and the vertical change is 3. The length is $\\sqrt{16+9}=5$, the same as the original.",
      ],
    },
    pitfall:
      "Rotations depend on their center. The quarter-turn rule here assumes the origin.",
    check: {
      question:
        "Reflect $(-3,5)$ across the horizontal axis, then translate 2 units right.",
      solution: "Reflection gives $(-3,-5)$. Translation gives $(-1,-5)$.",
    },
  },
  {
    slug: "proving-triangle-congruence",
    title: "Triangle congruence and polygon proofs",
    skillCode: "GEO.CONGRUENCE",
    relatedVideoSkills: ["GEO.POLYGONS", "GEO.GEOMETRIC_REASONING"],
    skill: "Lines, angles, and triangles",
    intro:
      "Drawing a diagonal turns a polygon question into a triangle question. Congruence lets you carry information across that diagonal.",
    sections: [
      {
        title: "Name the corresponding parts",
        text: "SSS uses three pairs of equal sides. SAS uses two sides and the angle between them. Name the vertices in matching order so you can identify which angles correspond afterward.",
      },
      {
        title: "Use the shared side",
        text: "A diagonal belongs to both triangles it forms. Mark that side equal to itself, then look for two other pairs supplied by the problem. Use the resulting congruence to justify a new equality.",
      },
    ],
    example: {
      question:
        "A kite has $AB=AD$ and $BC=DC$. Why does diagonal $AC$ bisect angle $BAD$?",
      steps: [
        "Compare triangles $ABC$ and $ADC$. Two side pairs are given and $AC$ is shared.",
        "SSS proves congruence. The corresponding angles $BAC$ and $CAD$ are equal, so $AC$ bisects the angle.",
      ],
    },
    pitfall:
      "Three equal angle pairs establish similarity. To prove congruence you also need information that fixes the size.",
    check: {
      question:
        "How does triangulating a convex pentagon from one vertex give its interior angle sum?",
      solution:
        "Two diagonals split it into three triangles. Their angles fill the pentagon, giving $3(180^\\circ)=540^\\circ$.",
    },
  },
];
