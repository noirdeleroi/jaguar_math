import type { Chapter } from "./sat-textbook";

export const trigLessons: Chapter[] = [
  {
    slug: "exact-unit-circle-values",
    title: "Exact sine, cosine, and tangent on the unit circle",
    skillCode: "TRIG.UNIT_CIRCLE",
    related: ["special-right-triangles", "unit-circle-and-inverse-trig", "sine-cosine-tangent-graphs"],
    intro: "Read exact trig values from a right triangle drawn inside the unit circle.",
    sections: [
      {
        title: "Why do the coordinates trade places?",
        text: "Draw a radius of length 1 at 30° and drop a perpendicular to the horizontal axis. The short leg measures $1/2$ and the long leg measures $\\sqrt3/2$. Now switch to 60°. The same triangle stands taller, so its short leg is horizontal. The horizontal leg gives cosine and the vertical leg gives sine in this quadrant.",
        diagram: "unitLengths",
      },
      {
        title: "Build a first-quadrant point",
        text: "Scale a special right triangle to hypotenuse 1. At $\\pi/3$ the point is $(1/2,\\sqrt3/2)$. At $\\pi/6$ the coordinates switch because the acute angles are complementary.",
      },
      {
        title: "Reflect into other quadrants",
        text: "Use the acute reference angle to recover the coordinate magnitudes. Reflection across the vertical axis changes the sign of cosine. Tangent is sine divided by cosine and is undefined when the horizontal coordinate is zero.",
      },
    ],
    example: {
      title: "Read all three values at 30°",
      question: "Find the exact sine, cosine and tangent of $\\pi/6$.",
      steps: [
        "A turn of $\\pi/6$ is 30°. On a unit circle the point is $(\\sqrt3/2,1/2)$.",
        "Read the coordinates in order. Cosine is $\\sqrt3/2$ and sine is $1/2$.",
        "Divide sine by cosine. The halves cancel, giving $1/\\sqrt3=\\sqrt3/3$ for tangent.",
      ],
    },
    moreExamples: [{
      title: "Use signs in quadrant III",
      question: "Find all three trig values at $4\\pi/3$.",
      steps: [
        "The angle lies in quadrant III with reference angle $\\pi/3$. Both coordinates are negative, giving cosine $-1/2$ and sine $-\\sqrt3/2$.",
        "Divide the vertical coordinate by the horizontal one. The negatives cancel, so tangent is $\\sqrt3$.",
      ],
    }],
    pitfall: "The ordered pair starts with cosine. Swapping coordinates preserves the point’s distance from the origin but usually changes the angle.",
    lesson: {
      quick: {
        question: "At 30°, the unit-circle point is $(\\sqrt3/2,1/2)$. What is its sine?",
        choices: [
          { text: "$\\sqrt3/2$", feedback: "This is the horizontal coordinate." },
          { text: "$1$", feedback: "1 is the radius." },
          { text: "$1/2$", correct: true, feedback: "Sine is the vertical coordinate, the second entry." },
          { text: "$\\sqrt3$", feedback: "The sine cannot exceed 1." },
        ],
      },
      review: [
        {
          question: "What is $\\cos(\\pi/3)$?",
          choices: [
            { text: "$\\sqrt3/2$", feedback: "That is the height at 60°." },
            { text: "$1/2$", correct: true, feedback: "At 60° the short leg is horizontal and has length $1/2$." },
            { text: "$0$", feedback: "The horizontal coordinate reaches zero at 90°." },
            { text: "$-1/2$", feedback: "The point is in the first quadrant." },
          ],
        },
        {
          question: "In quadrant II, what are the signs of cosine and sine, in that order?",
          choices: [
            { text: "Negative, positive", correct: true, feedback: "The point is left of the vertical axis and above the horizontal axis." },
            { text: "Positive, negative", feedback: "This describes quadrant IV." },
            { text: "Both positive", feedback: "Both coordinates are positive in quadrant I." },
            { text: "Both negative", feedback: "Both coordinates are negative in quadrant III." },
          ],
        },
        {
          question: "When is tangent undefined?",
          choices: [
            { text: "When sine is zero", feedback: "A zero numerator gives tangent zero when cosine is nonzero." },
            { text: "When cosine is 1", feedback: "Division by 1 is allowed." },
            { text: "When sine equals cosine", feedback: "Equal nonzero values have quotient 1." },
            { text: "When cosine is zero", correct: true, feedback: "Tangent divides by cosine, so a zero denominator is forbidden." },
          ],
        },
      ],
      takeaways: [
        "The unit-circle coordinates are cosine first and sine second.",
        "Use a special triangle to find magnitudes and the quadrant to choose signs.",
        "Tangent is the vertical coordinate divided by the horizontal coordinate when the latter is nonzero.",
      ],
    },
    check: {
      question: "What are the sine and tangent at $3\\pi/2$?",
      solution: "The point is $(0,-1)$. Sine is $-1$ and tangent is undefined because the divisor is zero.",
    },
  },
  {
    slug: "sine-cosine-tangent-graphs",
    title: "Sketching sine, cosine, and tangent",
    skillCode: "TRIG.GRAPHS",
    related: ["exact-unit-circle-values", "periodic-motion", "shifting-trig-graphs"],
    intro: "Sketch one cycle from key angles and recognize where tangent has breaks.",
    sections: [
      {
        title: "Where does each graph begin?",
        text: "At angle zero, the unit-circle point is $(1,0)$. Its height gives sine, so the sine graph starts at zero. Its horizontal coordinate gives cosine, so the cosine graph starts at 1. Compare the curves at each quarter-turn. Then look at tangent, which divides the height by the horizontal coordinate.",
        diagram: "trigCurves",
      },
      {
        title: "Mark quarter turns",
        text: "At angles $0,\\pi/2,\\pi,3\\pi/2,2\\pi$, sine takes values $0,1,0,-1,0$. Cosine follows $1,0,-1,0,1$. Connect each sequence smoothly and repeat every $2\\pi$.",
      },
      {
        title: "Find breaks in tangent",
        text: "Tangent divides sine by cosine. Wherever cosine vanishes, draw a vertical asymptote. The branch through zero increases between $-\\pi/2$ and $\\pi/2$ and repeats every $\\pi$.",
      },
    ],
    example: {
      title: "Trace the first half-turn",
      question: "Find the values of sine and cosine at $0$, $\\pi/2$ and $\\pi$.",
      steps: [
        "At zero, the point $(1,0)$ gives sine 0 and cosine 1.",
        "After a quarter-turn the point is $(0,1)$. Sine reaches 1 while cosine reaches 0.",
        "At a half-turn the point is $(-1,0)$. Sine returns to zero and cosine reaches its minimum of $-1$.",
      ],
    },
    moreExamples: [{
      title: "Find tangent’s zeros and breaks",
      question: "Where does tangent equal zero and where is it undefined on $[0,2\\pi)$?",
      steps: [
        "Sine is zero at 0 and $\\pi$ in the interval. Cosine is nonzero there, so these are tangent’s zeros.",
        "Cosine vanishes at $\\pi/2$ and $3\\pi/2$. These angles give the two vertical asymptotes.",
      ],
    }],
    pitfall: "A steep tangent branch continues toward an asymptote. Connecting across the break adds points outside the domain.",
    lesson: {
      quick: {
        question: "Which graph starts at 1 when the angle is zero?",
        choices: [
          { text: "Cosine", correct: true, feedback: "The starting point on the unit circle has horizontal coordinate 1." },
          { text: "Sine", feedback: "Sine starts at height zero." },
          { text: "Tangent", feedback: "At zero the quotient is $0/1=0$." },
          { text: "All three", feedback: "Only one of these functions starts at 1." },
        ],
      },
      review: [
        {
          question: "What is $\\sin(\\pi/2)$?",
          choices: [
            { text: "$0$", feedback: "The horizontal coordinate is zero there." },
            { text: "$-1$", feedback: "The minimum occurs at the bottom of the circle." },
            { text: "Undefined", feedback: "Sine is defined at every real angle." },
            { text: "$1$", correct: true, feedback: "A quarter-turn reaches the highest point." },
          ],
        },
        {
          question: "What is the shortest positive period of $\\sin x$?",
          choices: [
            { text: "$\\pi$", feedback: "A half-turn reverses the sign of sine." },
            { text: "$2\\pi$", correct: true, feedback: "One complete turn repeats the entire wave." },
            { text: "$\\pi/2$", feedback: "A quarter-turn takes sine from zero to one." },
            { text: "$4\\pi$", feedback: "This covers two complete cycles." },
          ],
        },
        {
          question: "Why does $\\tan x$ have a break at $\\pi/2$?",
          choices: [
            { text: "Sine is zero", feedback: "Sine is 1 there." },
            { text: "Sine exceeds 1", feedback: "Sine never exceeds 1." },
            { text: "Cosine is zero", correct: true, feedback: "The denominator of $\\sin x/\\cos x$ vanishes." },
            { text: "Cosine is negative", feedback: "Negative denominators are allowed when nonzero." },
          ],
        },
      ],
      takeaways: [
        "Read sine as height and cosine as horizontal position.",
        "Sine and cosine repeat every $2\\pi$. Tangent repeats every $\\pi$.",
        "Keep tangent branches separate wherever cosine is zero.",
      ],
    },
    check: {
      question: "Which basic graph starts at a maximum and next crosses zero at $\\pi/2$?",
      solution: "Cosine starts at 1 and falls to 0 over the first quarter turn.",
    },
  },
  {
    slug: "shifting-trig-graphs",
    title: "Amplitude, period, and phase shift",
    skillCode: "TRIG.TRANSFORMATIONS",
    related: ["periodic-motion", "sine-cosine-tangent-graphs", "function-transformations"],
    intro: "Use the center, height and spacing of a wave to sketch a transformed sine or cosine graph.",
    sections: [
      {
        title: "Where did the first peak go?",
        text: "Start at the origin on $y=\\sin x$. Move right $\\pi/2$ and you reach the first peak at height 1. Switch to $y=2\\sin(x-\\pi/2)+1$. The rising midline crossing moves to $(\\pi/2,1)$. A quarter-turn later, the peak is at $(\\pi,3)$. The distance between consecutive peaks stays the same.",
        diagram: "waveShift",
      },
      {
        title: "Read the vertical range",
        text: "In $A\\sin(B(x-h))+D$, the midline is $y=D$ and the amplitude is $|A|$. A negative coefficient reverses the direction of the first step from the midline when $B>0$.",
      },
      {
        title: "Factor the angle",
        text: "For nonzero $B$, a full sine cycle has length $2\\pi/|B|$. Factor the coefficient of $x$ from the entire argument to read the horizontal shift $h$. Divide the period by four to space the landmarks.",
      },
    ],
    example: {
      title: "Follow the midline",
      question: "Find the maximum and minimum of $y=2\\sin(x-\\pi/2)+1$ and locate its first peak for $x\\ge0$.",
      steps: [
        "The midline is $y=1$. The amplitude is 2, so the maximum is $1+2=3$ and the minimum is $1-2=-1$.",
        "Sine reaches 1 when its angle first reaches $\\pi/2$ after zero. Solve $x-\\pi/2=\\pi/2$ to get $x=\\pi$.",
        "The first peak is $(\\pi,3)$. The next one is a full period later at $(3\\pi,3)$.",
      ],
    },
    moreExamples: [{
      title: "Factor the angle in a cosine model",
      question: "Describe $y=3\\cos(2x-\\pi)-1$.",
      steps: [
        "The argument is $2(x-\\pi/2)$, so the shift is right $\\pi/2$ and the period is $\\pi$.",
        "The midline is $-1$ and the amplitude is 3. The graph reaches 2 at $x=\\pi/2$ and drops to $-4$ half a period later.",
      ],
    }],
    pitfall: "Read the horizontal shift after factoring. The constant printed inside the argument may include the frequency multiplier.",
    lesson: {
      quick: {
        question: "What is the midline of $y=2\\sin x+1$?",
        choices: [
          { text: "$y=0$", feedback: "The whole wave has moved up one unit." },
          { text: "$y=2$", feedback: "The 2 multiplies sine and controls the amplitude." },
          { text: "$y=1$", correct: true, feedback: "Adding 1 moves the center from 0 to 1." },
          { text: "$y=3$", feedback: "The wave reaches 3 at its highest point." },
        ],
      },
      review: [
        {
          question: "A wave reaches 8 at the top and 2 at the bottom. What is its amplitude?",
          choices: [
            { text: "6", feedback: "Six is the full vertical distance. Halve it." },
            { text: "3", correct: true, feedback: "Half of $8-2$ is 3." },
            { text: "5", feedback: "Five is the average height of the wave." },
            { text: "8", feedback: "Eight is the maximum height." },
          ],
        },
        {
          question: "Which way does $y=\\sin(x-1)$ move the sine graph by one unit?",
          choices: [
            { text: "Up", feedback: "An upward shift adds 1 outside sine." },
            { text: "Left", feedback: "At $x=1$ the new angle becomes zero. Find that point on the axis." },
            { text: "Down", feedback: "A downward shift subtracts 1 outside sine." },
            { text: "Right", correct: true, feedback: "The rising crossing at zero moves to $x=1$." },
          ],
        },
        {
          question: "What is the period of $y=\\cos(2x)$ in radians?",
          choices: [
            { text: "$\\pi$", correct: true, feedback: "The angle advances by $2\\pi$ when $x$ advances by $\\pi$." },
            { text: "$2\\pi$", feedback: "The angle travels twice as fast as in ordinary cosine." },
            { text: "$4\\pi$", feedback: "A larger multiplier inside cosine shortens the cycle." },
            { text: "$\\pi/2$", feedback: "At $x=\\pi/2$ the graph has gone from peak to trough. That is half a cycle." },
          ],
        },
      ],
      takeaways: [
        "The amplitude is half the distance from the minimum to the maximum.",
        "Find a peak by moving one quarter of a period from a rising midline crossing.",
        "Factor the angle to separate the period from the horizontal shift.",
      ],
    },
    check: {
      question: "Find the range and period of $y=4-2\\sin(3x)$.",
      solution: "The values lie two units on either side of 4, giving $[2,6]$. The period is $2\\pi/3$.",
    },
  },
  {
    slug: "verifying-trig-identities",
    title: "Verifying trigonometric identities",
    skillCode: "TRIG.IDENTITIES",
    related: ["trig-identities-and-solutions", "exact-unit-circle-values", "sine-cosine-tangent-graphs"],
    intro: "Learn why sine squared and cosine squared add to 1, then use that fact to prove two expressions agree.",
    sections: [
      {
        title: "What stays fixed when the point moves?",
        text: "The radius of the unit circle is always 1. A point at angle $x$ has coordinates $(\\cos x,\\sin x)$. Squaring the horizontal and vertical distances and adding gives the squared radius by the Pythagorean theorem. Switch the two leg lengths in the picture. Their squares still add to 1. The same reasoning works in every quadrant because squaring removes the signs.",
        diagram: "circleSquares",
      },
      {
        title: "Choose a starting side",
        text: "Begin with the side containing more operations. Replace tangent by $\\sin x/\\cos x$ when the other terms use sine and cosine. Look for a common denominator or a factor you can cancel.",
      },
      {
        title: "Recognize the Pythagorean identity",
        text: "The relation $\\sin^2 x+\\cos^2 x=1$ lets you replace $1-\\cos^2 x$ by $\\sin^2 x$. Keep excluded values from the original denominators even after simplifying.",
      },
    ],
    example: {
      title: "Isolate one square",
      question: "Show that $1-\\sin^2 x=\\cos^2 x$ for every real $x$.",
      steps: [
        "Start with the left side. Replace 1 by the squared radius written as $\\sin^2 x+\\cos^2 x$.",
        "Now you have $\\sin^2 x+\\cos^2 x-\\sin^2 x$. The two sine terms cancel.",
        "Only $\\cos^2 x$ remains. No division was needed, so every real angle is allowed.",
      ],
    },
    moreExamples: [{
      title: "Simplify a quotient with a restriction",
      question: "Verify $(1-\\cos^2 x)/\\sin x=\\sin x$ wherever the left side exists.",
      steps: [
        "The denominator requires $\\sin x\\ne0$. Replace the numerator using the Pythagorean identity.",
        "The left side becomes $\\sin^2 x/\\sin x$. Cancel one factor to obtain $\\sin x$ throughout the original domain.",
      ],
    }],
    pitfall: "Checking a few angles can uncover a false claim, but a proof needs algebra that applies over the full common domain.",
    lesson: {
      quick: {
        question: "A unit-circle point has coordinates $(4/5,3/5)$. What is $(4/5)^2+(3/5)^2$?",
        choices: [
          { text: "$7/5$", feedback: "You added the coordinates before squaring." },
          { text: "1", correct: true, feedback: "The squares are $16/25$ and $9/25$, which add to 1." },
          { text: "$7/25$", feedback: "Square both the numerator and the denominator of each fraction." },
          { text: "$49/25$", feedback: "Square each coordinate separately before adding." },
        ],
      },
      review: [
        {
          question: "Which expression equals $1-\\cos^2 x$?",
          choices: [
            { text: "$\\cos^2 x$", feedback: "Subtract the cosine square from both sides of the identity." },
            { text: "$\\sin x$", feedback: "The sine term in the identity is squared." },
            { text: "$1+\\sin^2 x$", feedback: "One square is being subtracted from the total of 1." },
            { text: "$\\sin^2 x$", correct: true, feedback: "Subtracting $\\cos^2 x$ from the sum of the two squares leaves $\\sin^2 x$." },
          ],
        },
        {
          question: "When is $\\sin^2 x/\\sin x$ undefined?",
          choices: [
            { text: "When $\\sin x=0$", correct: true, feedback: "The original denominator cannot be zero." },
            { text: "When $\\sin x=1$", feedback: "Dividing by 1 is allowed." },
            { text: "When $\\cos x=0$", feedback: "When cosine is zero, sine is 1 or $-1$." },
            { text: "When $\\sin x=-1$", feedback: "A negative denominator is allowed." },
          ],
        },
        {
          question: "What would prove an identity on its entire common domain?",
          choices: [
            { text: "Testing one angle", feedback: "Another angle could give a different result." },
            { text: "Testing ten angles", feedback: "A finite list leaves other angles unchecked." },
            { text: "Using valid algebra for every allowed input", correct: true, feedback: "Every step then holds for all inputs where both sides exist." },
            { text: "Checking the first quadrant only", feedback: "The signs of sine and cosine can change in other quadrants." },
          ],
        },
      ],
      takeaways: [
        "The unit radius gives $\\sin^2 x+\\cos^2 x=1$.",
        "Transform one side of the identity using facts you already know.",
        "Record where denominators are zero before canceling factors.",
      ],
    },
    check: {
      question: "Simplify $\\cos x\\tan x$ and give the restriction.",
      solution: "Write tangent as a quotient and cancel cosine. The result is $\\sin x$ for $\\cos x\\ne0$.",
    },
  },
];

export const precalculusLessons: Chapter[] = [
  {
    slug: "geometric-series",
    title: "Finite and infinite geometric series",
    skillCode: "PRE.SERIES",
    related: ["sequences-and-series", "recursive-rules", "exponential-growth-and-decay"],
    intro: "Find the total of a fixed number of terms and decide when an infinite geometric series has a finite sum.",
    sections: [
      {
        title: "How much of the strip is still blank?",
        text: "Shade half a strip. Then shade half of what remains. Each new piece is half as long as the previous piece, so the common ratio is $1/2$. After three pieces, the blank part is $1/8$. After five it is $1/32$. The shaded length gets as close to 1 as you like even though every finite step leaves a gap.",
        diagram: "halfStrip",
      },
      {
        title: "Cancel shifted terms",
        text: "Write $S=a+ar+\\cdots+ar^{n-1}$. Multiplying by $r$ gives $rS=ar+\\cdots+ar^n$. Subtract the second line from the first. The middle terms cancel, leaving $(1-r)S=a-ar^n$. Thus $S=a(1-r^n)/(1-r)$ for $r\\ne1$. If $r=1$, the sum is $na$.",
      },
      {
        title: "Decide whether a total settles down",
        text: "For $|r|<1$, the power $r^n$ approaches zero. The infinite sum then approaches $a/(1-r)$. With a nonzero first term and $|r|\\ge1$, the terms fail to approach zero and the series diverges.",
      },
    ],
    example: {
      title: "Subtract the gap",
      question: "Add the first five terms of $1/2+1/4+1/8+\\cdots$ and compare the result with the infinite sum.",
      steps: [
        "Each step halves the blank part. Starting with 1 whole strip, the blank length after five steps is $(1/2)^5=1/32$.",
        "Subtract from the whole. The first five pieces cover $1-1/32=31/32$.",
        "As the number of steps grows, the gap approaches zero. The infinite sum is 1.",
      ],
    },
    moreExamples: [{
      title: "Add up the flashes",
      question: "A light flashes for 8 seconds, then 4, then 2, halving each time. Find the total lit time for four flashes and for infinitely many.",
      steps: [
        "The first four terms give $8+4+2+1=15$ seconds. The common ratio is $1/2$.",
        "The infinite total is $8/(1-1/2)=16$ seconds. All flashes after the fourth add just one more second.",
      ],
    }],
    pitfall: "A negative ratio alternates signs. Its absolute value determines whether the infinite geometric sum converges.",
    lesson: {
      quick: {
        question: "How much of the strip is shaded after the first two pieces, $1/2$ and $1/4$?",
        choices: [
          { text: "$1/4$", feedback: "That is the part still blank." },
          { text: "$1/2$", feedback: "The second piece adds another quarter." },
          { text: "$1/8$", feedback: "That is the length of the third piece." },
          { text: "$3/4$", correct: true, feedback: "Two quarters plus one quarter cover three quarters." },
        ],
      },
      review: [
        {
          question: "What is the common ratio in $12+6+3+\\cdots$?",
          choices: [
            { text: "$1/2$", correct: true, feedback: "Both $6/12$ and $3/6$ equal $1/2$." },
            { text: "2", feedback: "Divide the later term by the earlier one." },
            { text: "6", feedback: "Six is the second term. Divide it by 12." },
            { text: "$-6$", feedback: "That is the first difference. Look for a multiplier." },
          ],
        },
        {
          question: "Find the sum of the first three terms of $2+4+8+16+\\cdots$.",
          choices: [
            { text: "8", feedback: "Include the first two terms as well." },
            { text: "30", feedback: "That total includes four terms." },
            { text: "14", correct: true, feedback: "Adding $2+4+8$ gives 14." },
            { text: "16", feedback: "Stop after 8 and add the three terms." },
          ],
        },
        {
          question: "The first term is 5. Which ratio makes the infinite geometric series converge?",
          choices: [
            { text: "$-2$", feedback: "The terms alternate and grow in size." },
            { text: "$-1/2$", correct: true, feedback: "Its absolute value is $1/2$, so the terms shrink and the totals converge." },
            { text: "1", feedback: "Adding 5 forever makes the total grow without bound." },
            { text: "2", feedback: "Doubling each term makes the terms grow." },
          ],
        },
      ],
      takeaways: [
        "Find the common ratio by dividing a term by the preceding nonzero term.",
        "For a fixed number of terms, count the first term as term 1.",
        "With a nonzero first term, the infinite sum is finite exactly when $|r|<1$.",
      ],
    },
    check: {
      question: "Find the sum of $6-3+1.5-\\cdots$ with constant ratio.",
      solution: "The ratio is $-1/2$. The sum is $6/(1+1/2)=4$.",
    },
  },
  {
    slug: "recursive-rules",
    skillCode: "PRE.RECURSIVE",
    title: "Converting recursive and explicit sequence rules",
    intro:
      "A recursive rule tells you how to get the next term from earlier ones. An explicit rule lets you jump directly to any position.",
    sections: [
      {
        title: "Include a starting value",
        text: "The rule $a_n=a_{n-1}+4$ describes many sequences. Specifying $a_1=7$ fixes the first term. The recurrence then applies for $n\\ge2$.",
      },
      {
        title: "Count the transitions",
        text: "From position 1 to position $n$ there are $n-1$ steps. Repeated addition gives $a_1+(n-1)d$. Repeated multiplication gives $a_1r^{n-1}$. If numbering begins at zero, count the steps from zero instead.",
      },
    ],
    example: {
      question:
        "A sequence has $a_1=5$ and $a_n=3a_{n-1}$ for $n\\ge2$. Find a direct formula and term 6.",
      steps: [
        "Each move multiplies by 3. After $n-1$ moves the formula is $a_n=5(3^{n-1})$.",
        "Term 6 requires five moves, so $a_6=5(243)=1215$. Test the formula at 1 to recover 5.",
      ],
    },
    pitfall:
      "The exponent counts changes. Substituting the starting index should always return the initial value.",
    check: {
      question: "Write a recursive rule for $b_n=12-2n$ starting at $n=1$.",
      solution:
        "The first term is 10. Consecutive terms differ by $-2$, so $b_n=b_{n-1}-2$ for $n\\ge2$.",
    },
  },
  {
    slug: "complex-arithmetic",
    skillCode: "PRE.COMPLEX_ARITHMETIC",
    title: "Calculating with complex numbers and conjugates",
    intro:
      "A complex number has a real part and an imaginary part. The rule $i^2=-1$ lets you bring any product back to the form $a+bi$.",
    sections: [
      {
        title: "Add parts and distribute products",
        text: "Add real parts together and imaginary coefficients together. When multiplying, expand as you would two binomials, then replace each $i^2$ by $-1$ and collect terms.",
      },
      {
        title: "Use conjugates for division",
        text: "The conjugate of $a+bi$ is $a-bi$. Their product is $a^2+b^2$, a real number. Multiplying both parts of a fraction by the denominator’s conjugate makes division easier.",
      },
    ],
    example: {
      question: "Write $(3+i)/(1-i)$ in standard form.",
      steps: [
        "Multiply numerator and denominator by $1+i$. The denominator becomes $1-i^2=2$.",
        "The numerator becomes $3+4i+i^2=2+4i$. Dividing each term by 2 gives $1+2i$.",
      ],
    },
    pitfall:
      "Conjugation changes the sign of the imaginary part only. Negating the whole number changes both parts.",
    check: {
      question: "Simplify $(2-3i)(2+3i)$.",
      solution:
        "The imaginary cross terms cancel and the product is $4-9i^2=13$.",
    },
  },
  {
    slug: "polar-coordinates",
    skillCode: "PRE.POLAR",
    title: "Plotting polar coordinates and converting to Cartesian form",
    intro:
      "Polar coordinates locate a point by a direction and a signed distance. Several pairs can describe the same location.",
    sections: [
      {
        title: "Trace a ray and a radius",
        text: "Start at the positive horizontal axis, turn through $\\theta$, then travel $r$ units along the ray. A negative radius takes you in the opposite direction. Adding $2\\pi$ to the angle makes a full turn.",
      },
      {
        title: "Project onto the axes",
        text: "Use $x=r\\cos\\theta$ and $y=r\\sin\\theta$. To go back with positive radius, compute $r=\\sqrt{x^2+y^2}$ and choose an angle consistent with the signs of both coordinates. At the origin any angle works.",
      },
    ],
    example: {
      question: "Convert $(4,5\\pi/6)$ to Cartesian coordinates.",
      steps: [
        "The ray lies in quadrant II. Its cosine is $-\\sqrt3/2$ and its sine is $1/2$.",
        "Multiplying both by 4 gives $(-2\\sqrt3,2)$. The squared distance is $12+4=16$, confirming radius 4.",
      ],
    },
    pitfall:
      "An inverse tangent of a ratio can return an angle in the wrong quadrant. Check the signs of the original point.",
    check: {
      question: "Give a positive-radius polar description of $(-3,-3)$.",
      solution:
        "The distance is $3\\sqrt2$. A quadrant III angle with equal coordinate magnitudes is $5\\pi/4$, so one pair is $(3\\sqrt2,5\\pi/4)$.",
    },
  },
  {
    slug: "vector-operations",
    skillCode: "PRE.VECTORS",
    title: "Adding vectors and finding magnitude and direction",
    intro:
      "A vector describes a displacement. Sliding its starting point anywhere in the plane preserves both its direction and its length.",
    sections: [
      {
        title: "Combine components",
        text: "Subtract the starting coordinates from the ending coordinates to obtain a displacement. Add horizontal components separately from vertical components. A scalar multiplies both components, reversing direction if it is negative.",
      },
      {
        title: "Recover length and direction",
        text: "The magnitude of $(u,v)$ is $\\sqrt{u^2+v^2}$. Divide a nonzero vector by its magnitude to get a unit vector pointing the same way. The zero vector has no unique direction.",
      },
    ],
    example: {
      question:
        "A hiker walks 6 km east and 2 km north, then 3 km west and 2 km north. Find the net displacement and its length.",
      steps: [
        "Using east and north as positive, add $(6,2)+(-3,2)=(3,4)$.",
        "The displacement has length $\\sqrt{9+16}=5$ km and unit direction $(3/5,4/5)$.",
      ],
    },
    pitfall:
      "Distance traveled adds all path lengths. Displacement compares the starting and ending locations directly.",
    check: {
      question:
        "Which vector points opposite to $(3,4)$ and has twice its length?",
      solution: "Multiply by $-2$ to get $(-6,-8)$. Its magnitude is 10.",
    },
  },
  {
    slug: "approaching-a-limit",
    skillCode: "PRE.LIMIT_INTUITION",
    title: "Understanding limits from tables and graphs",
    intro:
      "A limit describes a trend in nearby outputs. The function can have a different value at the exact input, so focus on what happens as the gap shrinks.",
    sections: [
      {
        title: "Read two columns of evidence",
        text: "Choose inputs just below and just above your target. Shrink the distance on each side. If the outputs approach different values, there is no common two-sided limit. Rounded table values can suggest a limit without proving it.",
      },
      {
        title: "Distinguish the point from the approach",
        text: "Trace each branch toward the target on a graph. An open circle can show the height approached by a branch. A filled point records the actual function value. A sequence has a similar question as its index grows without bound.",
      },
    ],
    example: {
      question:
        "Near $x=2$, a graph follows $y=x+1$ except that its filled point is $(2,7)$. What do nearby values suggest?",
      steps: [
        "At inputs 1.9 and 1.99 the outputs are 2.9 and 2.99. At 2.1 and 2.01 they are 3.1 and 3.01.",
        "Both sides approach 3. The limit is 3 even though $f(2)=7$.",
      ],
    },
    pitfall:
      "One close output can be misleading. Inspect progressively smaller steps from both directions.",
    check: {
      question:
        "What value does the sequence $4+1/n$ approach as positive integers $n$ grow?",
      solution:
        "The extra term is 0.1 at 10 and 0.001 at 1,000. It tends to zero, so the sequence approaches 4.",
    },
  },
];

export const derivativeLessons: Chapter[] = [
  {
    slug: "evaluating-limits",
    skillCode: "CALC.LIMITS",
    title: "Evaluating limits by factoring and rationalizing",
    intro:
      "Direct substitution works for continuous expressions at inputs in their domain. A quotient giving zero over zero calls for a closer look at how fast its parts vanish.",
    sections: [
      {
        title: "Factor a common difference",
        text: "For a polynomial quotient, factor the numerator and denominator. Cancel a shared factor only for nearby inputs where it is nonzero. The simplified expression can reveal the limit even when the original quotient has a hole.",
      },
      {
        title: "Use a conjugate for square roots",
        text: "Multiply by the conjugate over itself. The difference-of-squares identity removes a radical difference and often exposes the factor causing the zero denominator.",
      },
    ],
    example: {
      question:
        "Find the limit of $(\\sqrt{x+5}-3)/(x-4)$ as $x$ approaches 4.",
      steps: [
        "Substitution gives zero over zero. Multiply by $(\\sqrt{x+5}+3)$ above and below. The numerator becomes $x+5-9=x-4$.",
        "For $x\\ne4$, cancel the common factor. The remaining reciprocal $1/(\\sqrt{x+5}+3)$ approaches $1/6$.",
      ],
    },
    pitfall:
      "Zero over zero by itself gives no limit value. The nearby expression determines what happens.",
    check: {
      question: "Evaluate the limit of $(x^2-16)/(x-4)$ as $x$ approaches 4.",
      solution:
        "Factor the numerator as $(x-4)(x+4)$. The nearby expression is $x+4$, which approaches 8.",
    },
  },
  {
    slug: "product-quotient-chain-rules",
    skillCode: "CALC.DERIVATIVE_RULES",
    title: "Choosing the product, quotient, or chain rule",
    intro:
      "Read the outermost operation first. A product has two changing factors, a quotient has a changing denominator, and a composition sends one function into another.",
    sections: [
      {
        title: "Differentiate products and quotients",
        text: "For a product $uv$, add $u'v+uv'$. For a quotient $u/v$, use $(u'v-uv')/v^2$ where $v\\ne0$. The order of subtraction matters because the denominator affects the ratio in the opposite direction.",
      },
      {
        title: "Follow a nested function",
        text: "For $f(g(x))$, differentiate the outside with its input still in place and multiply by $g'(x)$. A product may require the chain rule inside one of its factors.",
      },
    ],
    example: {
      question: "Differentiate $y=x^2(3x+1)^4$.",
      steps: [
        "The product rule gives $2x(3x+1)^4$ plus $x^2$ times the derivative of the fourth power.",
        "The chain rule contributes $4(3x+1)^3(3)$. Combining gives $y'=2x(3x+1)^3(9x+1)$.",
      ],
    },
    pitfall:
      "The inner derivative belongs in every chain-rule calculation. For a linear input, it is the coefficient of the variable.",
    check: {
      question: "Differentiate $x/(x+1)$ for $x\\ne-1$.",
      solution:
        "The quotient numerator is $(x+1)-x=1$. The derivative is $1/(x+1)^2$.",
    },
  },
  {
    slug: "derivatives-of-common-functions",
    skillCode: "CALC.DERIVATIVE_FUNCTIONS",
    title: "Differentiating powers, exponentials, logs, and trig functions",
    intro:
      "A variable in the base and a variable in the exponent lead to different derivative rules. Identify the function family before computing its rate of change.",
    sections: [
      {
        title: "Compare powers and exponentials",
        text: "The power rule gives $nx^{n-1}$ for $x^n$ where applicable. The exponential $e^x$ is its own derivative. For a positive constant base, the derivative of $a^x$ is $a^x\\ln a$. The derivative of $\\ln x$ is $1/x$ for positive $x$.",
      },
      {
        title: "Track the signs in trigonometry",
        text: "With angles measured in radians, sine differentiates to cosine and cosine differentiates to negative sine. Tangent differentiates to $\\sec^2 x$ wherever it is defined. For a scaled angle, include the inner derivative.",
      },
    ],
    example: {
      question: "Find the derivative of $f(x)=x^3+e^x-2\\cos x$ at zero.",
      steps: [
        "Differentiate term by term. The negative sign on cosine cancels the derivative’s negative sign, giving $f'(x)=3x^2+e^x+2\\sin x$.",
        "At zero the terms are 0, 1, and 0. The tangent slope is 1.",
      ],
    },
    pitfall:
      "The derivative of $2^x$ retains the exponential factor and gains $\\ln2$. The power rule would apply to $x^2$.",
    check: {
      question: "Differentiate $\\ln x+\\sin(2x)$ for positive $x$.",
      solution:
        "The log contributes $1/x$ and the chain rule gives $2\\cos(2x)$, for a total of $1/x+2\\cos(2x)$.",
    },
  },
  {
    slug: "concavity-and-sign-charts",
    skillCode: "CALC.GRAPH_ANALYSIS",
    title: "Reading slope and concavity from derivatives",
    intro:
      "The first derivative describes the direction of motion on a graph. The second derivative tells you whether the slopes themselves are increasing or decreasing.",
    sections: [
      {
        title: "Make a sign chart",
        text: "Mark the zeros and undefined points of the first derivative along with any domain breaks. Test the sign on each interval. A positive derivative means the graph rises, while a negative derivative means it falls.",
      },
      {
        title: "Check changes in bending",
        text: "Positive second derivative means concave up and negative means concave down. An inflection point requires a change in concavity on the graph. A zero second derivative gives a candidate to investigate.",
      },
    ],
    example: {
      question:
        "Find the turning points and inflection point of $f(x)=x^3-3x$.",
      steps: [
        "The derivative $3(x-1)(x+1)$ is positive outside $[-1,1]$ and negative between the roots. There is a local maximum at $(-1,2)$ and a local minimum at $(1,-2)$.",
        "The second derivative is $6x$. It changes from negative to positive at zero, giving an inflection at $(0,0)$.",
      ],
    },
    pitfall:
      "A graph can fall while bending upward. A negative slope that is becoming less negative is increasing.",
    check: {
      question: "Does $y=x^4$ have an inflection point at zero?",
      solution:
        "Its second derivative $12x^2$ is positive on both sides. There is no change in concavity at zero.",
    },
  },
  {
    slug: "basic-integration",
    skillCode: "CALC.INTEGRATION",
    title: "Evaluating indefinite and definite integrals",
    intro:
      "Integration can recover a function from its rate of change. Differentiate your proposed answer to check that it returns the original integrand.",
    sections: [
      {
        title: "Reverse the power rule",
        text: "For a power $x^n$ with $n\\ne-1$, raise the exponent by one and divide by the new exponent. The special case $1/x$ gives $\\ln|x|$ on intervals excluding zero. Include an arbitrary constant for an indefinite integral.",
      },
      {
        title: "Evaluate at the two bounds",
        text: "For a continuous integrand, find an antiderivative and subtract its value at the lower bound from its value at the upper bound. Any shared constant cancels in the subtraction.",
      },
    ],
    example: {
      question: "Evaluate $\\int_1^3(2x+4)\\,dx$.",
      steps: [
        "An antiderivative is $F(x)=x^2+4x$. Differentiating gives $2x+4$ as required.",
        "Compute $F(3)=21$ and $F(1)=5$. The integral is $21-5=16$.",
      ],
    },
    pitfall:
      "The exponent $-1$ would require division by zero in the power rule. Use the logarithmic antiderivative in that case.",
    check: {
      question: "Find all antiderivatives of $6x^2-4x$ on the real line.",
      solution:
        "Integrating each term gives $2x^3-2x^2+C$. Every constant disappears when you differentiate.",
    },
  },
];
