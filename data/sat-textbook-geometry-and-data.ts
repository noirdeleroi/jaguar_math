import type { Chapter } from "./sat-textbook";

export const statisticsLessons: Chapter[] = [
  {
    slug: "proportional-relationships",
    title: "Solving proportions and spotting fixed fees",
    skill: "Ratios, rates, proportional relationships, and units",
    skillCode: "NUM.PROPORTIONS",
    related: ["ratios-rates-and-units", "comparing-linear-models", "linear-functions"],
    intro: "Use a table or graph to spot a proportional relationship and solve for a missing quantity.",
    sections: [
      {
        title: "Does doubling the time double the price?",
        text: "A bike rental costs 3 dollars per hour. Going from one hour to two doubles the cost from 3 to 6 dollars. Add a one-time fee of 4 dollars and the same rentals cost 7 and 10 dollars. The hourly charge stays the same. The fixed fee changes the starting point and breaks the doubling pattern.",
        diagram: "feeGraph",
      },
      {
        title: "Look for an invariant ratio",
        text: "For $y=kx$, the quotient $y/x$ stays constant whenever $x$ is nonzero. A graph of the relationship is a line through the origin. A starting fee shifts that line away from the origin.",
      },
      {
        title: "Scale the pair together",
        text: "If 8 packets cost 12 dollars, multiplying the packet count by $3/2$ also multiplies the cost by $3/2$. For less convenient numbers, first divide to find the cost of one packet.",
      },
    ],
    example: {
      title: "Test two rental rules",
      question: "Which cost is proportional to the number of hours $h$, $C=3h$ or $C=3h+4$?",
      steps: [
        "At zero hours the first rule gives zero and the second gives 4. Only the first line passes through the origin.",
        "For one and two hours, the first rule gives $3/1=3$ and $6/2=3$ dollars per hour.",
        "The second gives $7/1=7$ and $10/2=5$ dollars per hour. Only $C=3h$ has a constant cost per hour including fees.",
      ],
    },
    moreExamples: [{
      title: "Scale a trip by its unit rate",
      question: "At constant speed a cyclist travels 18 km in 45 minutes. How far in 70 minutes?",
      steps: [
        "Divide distance by time to get $18/45=0.4$ km per minute.",
        "Multiply by 70 to get 28 km. The longer time gives a proportionally longer distance.",
      ],
    }],
    pitfall: "Keep both ratios in the same order. Comparing kilometers per minute to minutes per kilometer reverses one side.",
    lesson: {
      quick: {
        question: "Which rule gives a cost proportional to hours $h$?",
        choices: [
          { text: "$C=5h$", correct: true, feedback: "Each hour costs 5 and the cost starts at zero." },
          { text: "$C=5h+2$", feedback: "This includes a starting fee of 2." },
          { text: "$C=h+5$", feedback: "This starts at 5 before counting hours." },
          { text: "$C=5$", feedback: "A flat cost of 5 does not double with the hours." },
        ],
      },
      review: [
        {
          question: "At a constant price per pen, 3 pens cost 6 dollars. How much do 6 pens cost?",
          choices: [
            { text: "3 dollars", feedback: "More pens should cost more here." },
            { text: "6 dollars", feedback: "This buys 3 pens." },
            { text: "9 dollars", feedback: "Doubling the number of pens doubles the total." },
            { text: "12 dollars", correct: true, feedback: "Twice as many pens cost twice as much." },
          ],
        },
        {
          question: "A straight line represents a proportional rule. Which point must be on it?",
          choices: [
            { text: "$(0,4)$", feedback: "A nonzero starting value rules out proportionality." },
            { text: "$(0,0)$", correct: true, feedback: "Multiplying zero by the constant gives zero." },
            { text: "$(1,1)$", feedback: "This would require a constant of 1." },
            { text: "$(2,0)$", feedback: "The output at 2 depends on the rate." },
          ],
        },
        {
          question: "A rental costs 4 dollars plus 3 per hour. How much for 2 hours?",
          choices: [
            { text: "6 dollars", feedback: "Include the starting fee." },
            { text: "14 dollars", feedback: "Charge the fee once." },
            { text: "10 dollars", correct: true, feedback: "The fee plus two hours gives $4+3(2)=10$." },
            { text: "8 dollars", feedback: "Multiply the hourly rate by 2, then add 4." },
          ],
        },
      ],
      takeaways: [
        "A proportional rule has the form $y=kx$.",
        "Check whether the ratio $y/x$ stays the same for nonzero inputs.",
        "A nonzero fixed fee moves the line away from the origin.",
      ],
    },
    check: {
      question: "A taxi costs 4 dollars plus 2 per kilometer. Is the fare proportional to distance?",
      solution: "At zero kilometers the fare is already 4 dollars. The fixed fee prevents proportionality.",
    },
  },
  {
    slug: "unit-conversions",
    title: "Converting units by cancellation",
    skill: "Ratios, rates, proportional relationships, and units",
    skillCode: "NUM.UNITS",
    related: ["ratios-rates-and-units", "proportional-relationships", "area-and-volume"],
    intro: "Choose a conversion factor by canceling units and count how many dimensions change.",
    sections: [
      {
        title: "Why does area need two conversions?",
        text: "A square mat measures 1 meter on each side. Along one edge, ten 10-centimeter tiles fit. Covering the mat takes ten rows of ten tiles. The same idea works with 1-centimeter tiles. There are 100 across and 100 down, giving $100\\cdot100=10{,}000$ square centimeters in one square meter.",
        diagram: "unitGrid",
      },
      {
        title: "Put the unwanted unit opposite itself",
        text: "To convert 3 meters to centimeters, multiply by $\\frac{100\\,\\text{cm}}{1\\,\\text{m}}$. The meters cancel and leave 300 centimeters. For hours in the denominator of a rate, put hours in the numerator of the conversion factor. Read the units left after cancellation to check your setup.",
      },
      {
        title: "Convert every dimension",
        text: "A square meter is a square 100 centimeters on each side. Converting an area squares the length factor, giving 10,000 square centimeters per square meter. Volumes use the cube of the length factor.",
      },
    ],
    example: {
      title: "Use the length factor twice",
      question: "A rectangle measures 2 meters by 3 meters. What is its area in square centimeters?",
      steps: [
        "Convert each side using $1\\,\\text{m}=100\\,\\text{cm}$. The sides are 200 cm and 300 cm.",
        "Multiply the lengths. The area is $200\\cdot300=60{,}000$ square centimeters.",
        "Check by starting from 6 square meters. Each square meter contains 10,000 square centimeters, so the total agrees.",
      ],
    },
    moreExamples: [{
      title: "Change both units in a speed",
      question: "Convert 72 kilometers per hour to meters per second.",
      steps: [
        "Each kilometer contains 1,000 meters, so the rate is 72,000 meters per hour.",
        "One hour has 3,600 seconds. Divide to obtain $72000/3600=20$ meters per second.",
      ],
    }],
    pitfall: "A conversion factor in the denominator has the opposite effect from the same factor in the numerator.",
    lesson: {
      quick: {
        question: "Ten equal tiles fit along each edge of a square. How many tiles cover it?",
        choices: [
          { text: "$10$", feedback: "That covers one row." },
          { text: "$20$", feedback: "Multiply the number of rows by the tiles per row." },
          { text: "$100$", correct: true, feedback: "Ten rows of ten tiles give 100 tiles." },
          { text: "$40$", feedback: "Count the whole surface, including the interior." },
        ],
      },
      review: [
        {
          question: "Which factor converts a length in meters to centimeters?",
          choices: [
            { text: "$1\\text{ m}/100\\text{ cm}$", feedback: "This converts centimeters to meters." },
            { text: "$100\\text{ cm}/1\\text{ m}$", correct: true, feedback: "Meters cancel and each meter contributes 100 centimeters." },
            { text: "$1\\text{ cm}/1\\text{ m}$", feedback: "One centimeter and one meter have different lengths." },
            { text: "$100\\text{ m}/1\\text{ cm}$", feedback: "You need meters in the denominator." },
          ],
        },
        {
          question: "How many square centimeters are in 1 square meter?",
          choices: [
            { text: "$100$", feedback: "That converts a single length." },
            { text: "$200$", feedback: "Multiply the two lengths instead of adding." },
            { text: "$1{,}000$", feedback: "Each of the 100 rows contains 100 squares." },
            { text: "$10{,}000$", correct: true, feedback: "The sides are each 100 cm, giving $100^2$ square centimeters." },
          ],
        },
        {
          question: "A car travels 60 kilometers in an hour at a steady speed. How far does it go in one minute?",
          choices: [
            { text: "1 km", correct: true, feedback: "Divide 60 kilometers by 60 minutes." },
            { text: "60 km", feedback: "This is the distance in an hour." },
            { text: "120 km", feedback: "One minute is shorter than one hour." },
            { text: "3,600 km", feedback: "Divide by the number of minutes in an hour." },
          ],
        },
      ],
      takeaways: [
        "A conversion fraction equals 1 when its top and bottom describe the same amount.",
        "Place the old unit on opposite sides of the fraction bar so it cancels.",
        "Use the length factor twice for area and three times for volume.",
      ],
    },
    check: {
      question: "How many square centimeters are in $0.25$ square meters?",
      solution: "Scale by $100^2$ to get $0.25(10000)=2500$ square centimeters.",
    },
  },
  {
    slug: "reading-data-displays",
    title: "Choosing and reading a data display",
    skill: "One-variable data: Distributions and measures of center and spread",
    skillCode: "STAT.DATA_DISPLAYS",
    related: ["one-variable-data", "measuring-spread", "percentile-rank"],
    intro: "Choose a display that preserves the information you need, then read its labels and boundaries.",
    sections: [
      {
        title: "What disappears when you group the dots?",
        text: "Eight students report how many books they read. In the dot plot, each dot is one student. You can see how many students read exactly four books by counting the dots above each number. Switch to the histogram. Its bars group neighboring values, so you can count students in a range even when the exact values are hidden.",
        diagram: "groupedDots",
      },
      {
        title: "Match the display to the question",
        text: "Use separated bars for categories, a dot plot to preserve each individual value, and a histogram to show counts in numerical intervals. Equal-width histogram bins make heights easy to compare.",
      },
      {
        title: "Check boundaries and scales",
        text: "Read the axis labels before counting. A bin labeled $10\\le x<20$ includes 10 and sends 20 to the next bin. If the axis shows relative frequency, multiply by the total count to recover a frequency.",
      },
    ],
    example: {
      title: "Group the same eight observations",
      question: "The counts are $0,1,1,2,3,4,4,5$. How many students read at least 2 but fewer than 4 books?",
      steps: [
        "The interval $2\\le x<4$ includes 2 and 3. The next interval starts at 4.",
        "One student read 2 books and one read 3. The middle bar therefore has height 2.",
        "The three bars have counts 3, 2 and 3. They add to 8, matching the number of dots.",
      ],
    },
    moreExamples: [{
      title: "Find a fraction from bin counts",
      question: "A histogram has counts 4, 9, and 7 in the intervals $[0,5)$, $[5,10)$, and $[10,15)$. What fraction of values are at least 5?",
      steps: [
        "There are $4+9+7=20$ observations. The last two bins contain all values at least 5.",
        "The fraction is $(9+7)/20=0.8$, or 80%. A value exactly equal to 5 belongs in the middle bin.",
      ],
    }],
    pitfall: "A histogram groups the observations. The exact number at a particular value can be hidden inside a bin.",
    lesson: {
      quick: {
        question: "Which display lets you count students who read exactly 4 books?",
        choices: [
          { text: "A class average", feedback: "An average can hide the individual counts." },
          { text: "One total", feedback: "A total does not show who read 4." },
          { text: "A dot plot", correct: true, feedback: "Count the dots directly above 4." },
          { text: "A histogram grouping 4 and 5", feedback: "A shared bar combines the two counts." },
        ],
      },
      review: [
        {
          question: "Which value belongs in $2\\le x<4$?",
          choices: [
            { text: "$1$", feedback: "1 is below the lower endpoint." },
            { text: "$2$", correct: true, feedback: "The lower endpoint is included." },
            { text: "$4$", feedback: "The upper endpoint is excluded." },
            { text: "$5$", feedback: "5 is above the interval." },
          ],
        },
        {
          question: "Three bars show counts of 3, 2 and 3. How many observations are there?",
          choices: [
            { text: "$8$", correct: true, feedback: "Adding all the counts gives $3+2+3=8$." },
            { text: "$3$", feedback: "Three counts the bars." },
            { text: "$2$", feedback: "This is just the middle bar." },
            { text: "$6$", feedback: "Include the middle bar too." },
          ],
        },
        {
          question: "A category contains 25% of 20 students. How many students is that?",
          choices: [
            { text: "$25$", feedback: "25 is a percentage here." },
            { text: "$4$", feedback: "One quarter means divide the class size by 4." },
            { text: "$15$", feedback: "15 is the count outside the category." },
            { text: "$5$", correct: true, feedback: "One quarter of 20 is 5." },
          ],
        },
      ],
      takeaways: [
        "A dot plot shows individual values. A histogram groups them into intervals.",
        "Read the horizontal scale for values and the vertical scale for counts or proportions.",
        "At a shared boundary, check which interval includes the endpoint.",
      ],
    },
    check: {
      question: "A histogram’s highest interval is $10\\le x<15$ and contains 7 observations. Can you tell exactly how many values exceed 12?",
      solution: "No. The last bin contains 7 observations, but their individual locations within the interval are unknown.",
    },
  },
  {
    slug: "measuring-spread",
    title: "Range, interquartile range, and standard deviation",
    skill: "One-variable data: Distributions and measures of center and spread",
    skillCode: "STAT.VARIABILITY",
    related: ["one-variable-data", "percentile-rank", "comparing-distributions"],
    intro: "Measure spread using the full range, the middle half or distances from the mean.",
    sections: [
      {
        title: "Same average, different consistency",
        text: "Two machines fill four bags each. One gives counts of 3, 3, 5 and 5. The other gives 1, 1, 7 and 7. Both average 4 items per bag. Switch machines and watch how far each dot sits from 4. The second machine varies more even though its average is identical.",
        diagram: "spreadDots",
      },
      {
        title: "Compare the edges and the middle",
        text: "Range subtracts the minimum from the maximum. Interquartile range, $Q_3-Q_1$, measures the width of the middle half and is typically less sensitive to one extreme value.",
      },
      {
        title: "Measure distance from the mean",
        text: "For a full population, average the squared deviations from the mean to obtain variance. Take the square root to recover the original units. The usual sample variance divides the squared-deviation sum by $n-1$.",
      },
    ],
    example: {
      title: "Compare two ranges",
      question: "Which set has the smaller range, $3,3,5,5$ or $1,1,7,7$?",
      steps: [
        "Subtract the smallest value from the largest. The first range is $5-3=2$.",
        "The second range is $7-1=6$. The first machine has the smaller range.",
        "The first machine’s counts are all 1 away from 4. The second machine’s counts are all 3 away. Standard deviation also ranks the first as more consistent.",
      ],
    },
    moreExamples: [{
      title: "Calculate a population standard deviation",
      question: "Find the population standard deviation of $2,2,6,6$.",
      steps: [
        "The mean is 4. The deviations are $-2,-2,2,2$, so all four squared deviations equal 4.",
        "The variance is $16/4=4$. Its square root is 2 in the original units.",
      ],
    }],
    pitfall: "Averaging signed deviations always gives zero. Squaring before averaging prevents positive and negative deviations from canceling.",
    lesson: {
      quick: {
        question: "What is the range of $2,4,4,9$?",
        choices: [
          { text: "$9$", feedback: "9 is the maximum. Subtract the minimum." },
          { text: "$7$", correct: true, feedback: "The endpoints differ by $9-2=7$." },
          { text: "$4$", feedback: "4 is the median." },
          { text: "$11$", feedback: "Use the difference between the endpoints." },
        ],
      },
      review: [
        {
          question: "If $Q_1=5$ and $Q_3=12$, what is the interquartile range?",
          choices: [
            { text: "$5$", feedback: "5 is the lower quartile." },
            { text: "$12$", feedback: "12 is the upper quartile." },
            { text: "$17$", feedback: "Use the difference between the quartiles." },
            { text: "$7$", correct: true, feedback: "The middle half spans $12-5=7$ units." },
          ],
        },
        {
          question: "Which list has standard deviation zero?",
          choices: [
            { text: "$0,1,2$", feedback: "The values differ from their mean of 1." },
            { text: "$2,2,3$", feedback: "The 3 differs from both 2s." },
            { text: "$5,5,5$", correct: true, feedback: "All three values equal the mean, so all deviations are zero." },
            { text: "$1,3,5$", feedback: "The endpoints are 2 away from the mean." },
          ],
        },
        {
          question: "Add 8 to every score. What happens to the range?",
          choices: [
            { text: "It stays the same", correct: true, feedback: "Both endpoints rise by the same amount, preserving the gap." },
            { text: "It rises by 8", feedback: "The maximum rises, but the minimum does too." },
            { text: "It doubles", feedback: "Doubling every score would double the range." },
            { text: "It becomes zero", feedback: "A shift preserves any existing differences." },
          ],
        },
      ],
      takeaways: [
        "Range measures the full span. IQR measures the middle half.",
        "Standard deviation describes how far values typically lie from the mean.",
        "Adding a constant to every observation shifts the center while keeping all distances the same.",
      ],
    },
    check: {
      question: "The population $2,2,6,6$ has mean 4 and standard deviation 2. Add 10 to every value. What happens to those two measures?",
      solution: "The mean rises to 14. Each deviation stays the same, so the standard deviation remains 2.",
    },
  },
  {
    slug: "percentile-rank",
    title: "Percentile rank and quartiles",
    skill: "One-variable data: Distributions and measures of center and spread",
    skillCode: "STAT.PERCENTILES",
    related: ["measuring-spread", "comparing-distributions", "percentiles-and-normal-scores"],
    intro: "Calculate percentile rank with ties and use quartiles to locate a score in a group.",
    sections: [
      {
        title: "Do tied scores count?",
        text: "Read the ten scores from left to right. Four are below 7 and two equal 7. A report that counts only scores below 7 gives a different rank from one that counts scores at or below 7. Switch the rule and watch which scores join the count. The total stays at ten.",
        diagram: "rankTies",
      },
      {
        title: "Define how ties count",
        text: "Some reports count scores strictly below a given value. Others include scores equal to it. Follow the stated convention, divide the qualifying count by the total, and multiply by 100.",
      },
      {
        title: "Use quartiles as landmarks",
        text: "The first, second, and third quartiles mark roughly the 25th, 50th, and 75th percentiles. They divide ordered observations into groups with similar counts, even when their numerical widths differ.",
      },
    ],
    example: {
      title: "Use both ranking rules",
      question: "Ten scores are $2,4,5,6,7,7,8,8,9,10$. Find the percentile rank of 7 using each rule.",
      steps: [
        "Four scores are strictly below 7. Compute $100(4/10)=40$ for the 40th percentile.",
        "Include the two scores of 7 to get $100(6/10)=60$ for the 60th percentile.",
        "The 20-point gap comes from the two tied scores, each worth one tenth of the group.",
      ],
    },
    moreExamples: [{
      title: "Rank a runner’s time",
      question: "Of 80 runners, 56 recorded times below 24 minutes and 4 recorded exactly 24. What percentile rank does 24 have under an at-or-below rule?",
      steps: [
        "Include the ties. The qualifying count is $56+4=60$.",
        "The rank is $100(60/80)=75$. A shorter time is faster, so a higher time percentile here describes a slower run.",
      ],
    }],
    pitfall: "Percentile rank compares observations. It does not measure the fraction of questions answered correctly or a percent increase.",
    lesson: {
      quick: {
        question: "Four of ten scores are below 7. Under a strictly-below rule, what rank does 7 have?",
        choices: [
          { text: "40th", correct: true, feedback: "Four tenths of the scores equal 40% of the group." },
          { text: "60th", feedback: "This would count the two tied scores too." },
          { text: "70th", feedback: "The score itself is 7, but rank comes from counting." },
          { text: "4th", feedback: "4 is the count before converting to a percentage." },
        ],
      },
      review: [
        {
          question: "Which scores are included under an at-or-below rule for 7?",
          choices: [
            { text: "Only scores of 7", feedback: "Include lower scores too." },
            { text: "Scores above 7", feedback: "Count in the lower direction." },
            { text: "Scores of 7 or less", correct: true, feedback: "The rule includes both lower scores and ties." },
            { text: "Scores below 7 only", feedback: "The word “at” includes the ties." },
          ],
        },
        {
          question: "Which quartile is the median?",
          choices: [
            { text: "$Q_1$", feedback: "This marks roughly the first quarter." },
            { text: "$Q_3$", feedback: "This marks roughly three quarters." },
            { text: "The maximum", feedback: "The median is a middle value." },
            { text: "$Q_2$", correct: true, feedback: "The second quartile marks the halfway point." },
          ],
        },
        {
          question: "A score is at the 80th percentile under an at-or-below rule. What does that mean?",
          choices: [
            { text: "80 questions were right", feedback: "Rank compares people even when tests have different lengths." },
            { text: "80% scored that or less", correct: true, feedback: "The rule counts the share scoring at or below this score." },
            { text: "80% scored higher", feedback: "That reverses the direction." },
            { text: "The score was 80", feedback: "A rank does not specify the raw score." },
          ],
        },
      ],
      takeaways: [
        "Sort the values and check how ties are counted.",
        "Divide the qualifying count by the full group size, then multiply by 100.",
        "The second quartile is the median.",
      ],
    },
    check: {
      question: "Of 80 runners, 56 finished below 24 minutes and 4 tied at 24. What is the rank of 24 using only times strictly below it?",
      solution: "Exclude the four ties to get $100(56/80)=70$, the 70th percentile under that rule.",
    },
  },
  {
    slug: "comparing-distributions",
    title: "Comparing shape, center, spread, and outliers",
    skill: "One-variable data: Distributions and measures of center and spread",
    skillCode: "STAT.DISTRIBUTIONS",
    related: ["measuring-spread", "percentile-rank", "one-variable-data"],
    intro: "Compare two groups on a common scale and decide whether a value is unusually far from the center.",
    sections: [
      {
        title: "What does a wider box mean?",
        text: "Two routes have the same median travel time of 20 minutes. In a box plot, the mark inside each box shows the median and the edges show the first and third quartiles. Switch from the medians to the boxes. The middle half of travel times covers more minutes on route B. For someone trying to plan a trip, that difference matters.",
        diagram: "boxComparison",
      },
      {
        title: "Describe shape before choosing a center",
        text: "Look for clusters, gaps, and a long tail. A few large observations pull the mean toward the right tail. The median and interquartile range often describe a skewed group more clearly.",
      },
      {
        title: "Assess unusual values",
        text: "The interquartile range is $IQR=Q_3-Q_1$. A common screening rule flags observations below $Q_1-1.5\\,IQR$ or above $Q_3+1.5\\,IQR$. A flagged observation deserves investigation because it could be a recording error or a meaningful extreme.",
      },
    ],
    example: {
      title: "Choose the more predictable route",
      question: "The middle half of times spans 17 to 23 minutes on route A and 12 to 28 on route B. Which middle half is more tightly grouped?",
      steps: [
        "Compute the interquartile range for route A. Its box has width $23-17=6$ minutes.",
        "Route B has width $28-12=16$ minutes.",
        "Route A has the narrower middle half. This comparison alone cannot tell you which route has the longest single trip.",
      ],
    },
    moreExamples: [{
      title: "Check a value against the upper fence",
      question: "Two groups have median 20. Group A has quartiles 17 and 23. Group B has quartiles 12 and 28. Compare them and assess a value of 36 in group A.",
      steps: [
        "Their centers agree by the median. The middle half spans 6 units for A and 16 for B, so group A is more concentrated in the middle.",
        "Group A’s upper fence is $23+1.5(6)=32$. A value of 36 exceeds it and is flagged.",
      ],
    }],
    pitfall: "A wider box on a box plot represents a wider range of values. Each box still contains roughly half the group.",
    lesson: {
      quick: {
        question: "Two boxes have median marks at 20. What must be equal?",
        choices: [
          { text: "The means", feedback: "Means can differ when the tails differ." },
          { text: "The ranges", feedback: "The endpoints may differ." },
          { text: "The group sizes", feedback: "The mark does not tell you the sample size." },
          { text: "The medians", correct: true, feedback: "Both median marks identify the same middle value." },
        ],
      },
      review: [
        {
          question: "What does a wider box show on the same scale?",
          choices: [
            { text: "A larger IQR", correct: true, feedback: "The width measures $Q_3-Q_1$." },
            { text: "More people", feedback: "Box width measures a span of values." },
            { text: "A higher median", feedback: "The internal mark shows the median." },
            { text: "Fewer observations", feedback: "A box alone does not give a head count." },
          ],
        },
        {
          question: "Which measure of center usually changes less when one large value becomes much larger?",
          choices: [
            { text: "Mean", feedback: "The large value changes the sum directly." },
            { text: "Median", correct: true, feedback: "The median depends on middle positions." },
            { text: "Range", feedback: "The range measures spread and uses the largest value." },
            { text: "Maximum", feedback: "The maximum is the value being changed." },
          ],
        },
        {
          question: "An upper fence is 32. Which value exceeds it?",
          choices: [
            { text: "$30$", feedback: "30 lies below the fence." },
            { text: "$32$", feedback: "Equality does not exceed the fence." },
            { text: "$36$", correct: true, feedback: "36 lies 4 units above 32." },
            { text: "$25$", feedback: "25 is below 32." },
          ],
        },
      ],
      takeaways: [
        "Compare plots on the same numerical scale.",
        "Use the median for center and the width of the box for the middle spread.",
        "Investigate an outlier before deciding how to handle it.",
      ],
    },
    check: {
      question: "Group B has quartiles 12 and 28. Would the upper-fence rule flag 36?",
      solution: "The upper fence is $28+1.5(16)=52$. A value of 36 is below it.",
    },
  },
  {
    slug: "compound-events",
    title: "Combining events with addition and multiplication",
    skill: "Probability and conditional probability",
    skillCode: "PROB.COMPOUND",
    related: ["probability", "conditional-probability", "independent-events", "organized-counting"],
    intro: "Multiply probabilities along a path, then add the chances of separate paths that satisfy the question.",
    sections: [
      {
        title: "How many routes lead to one head?",
        text: "Flip a fair coin twice independently. The first flip can be heads or tails, and either result leads to two possibilities on the next flip. Trace heads then tails. Now include tails then heads. Both routes give exactly one head and only one route can happen in a single trial.",
        diagram: "coinPaths",
      },
      {
        title: "Add branches and remove overlap",
        text: "For either event to occur, use $P(A)+P(B)-P(A\\cap B)$. The intersection is counted twice when you add the separate probabilities. Disjoint events have zero overlap.",
      },
      {
        title: "Multiply along a path",
        text: "To find the chance of both events, multiply the chance of the first by the chance of the second given the first. Without replacement, the second probability often changes.",
      },
    ],
    example: {
      title: "Count both orders",
      question: "What is the probability of exactly one head in two independent fair flips?",
      steps: [
        "The chance of heads followed by tails is $(1/2)(1/2)=1/4$.",
        "Tails followed by heads also has probability $1/4$.",
        "These paths are separate, so add them to get $1/4+1/4=1/2$. Check the four outcomes HH, HT, TH and TT. Two qualify.",
      ],
    },
    moreExamples: [{
      title: "Update the counts after a draw",
      question: "A bag holds 3 red and 2 green counters. Draw two without replacement. What is the chance of one of each color?",
      steps: [
        "Red then green has probability $(3/5)(2/4)=3/10$. Green then red gives $(2/5)(3/4)=3/10$.",
        "These two orders cannot happen on the same draw. Add them to obtain $6/10=3/5$.",
      ],
    }],
    pitfall: "Counting just one order misses another route to the same result. List the successful paths before multiplying.",
    lesson: {
      quick: {
        question: "Which two paths give exactly one head?",
        choices: [
          { text: "HH and TT", feedback: "These paths have two heads or none." },
          { text: "HT and TH", correct: true, feedback: "Each path contains one H and one T." },
          { text: "HT and HH", feedback: "HH has two heads." },
          { text: "TH and TT", feedback: "TT has no heads." },
        ],
      },
      review: [
        {
          question: "What is the chance of heads then heads in two independent fair flips?",
          choices: [
            { text: "$1/2$", feedback: "That is the chance on one flip." },
            { text: "$1$", feedback: "Two heads are possible but not certain." },
            { text: "$1/4$", correct: true, feedback: "Multiply $1/2$ by $1/2$ for the two stages." },
            { text: "$3/4$", feedback: "Three of four paths have at least one head." },
          ],
        },
        {
          question: "Roll a fair die. What is the probability of 1 or 2?",
          choices: [
            { text: "$1/6$", feedback: "Include both winning faces." },
            { text: "$1/36$", feedback: "This is one roll with two alternatives." },
            { text: "$1/2$", feedback: "Two faces qualify out of six." },
            { text: "$1/3$", correct: true, feedback: "Add the two disjoint chances to get $2/6=1/3$." },
          ],
        },
        {
          question: "A bag holds 3 red and 2 green beads. Remove one red bead. How many red beads remain out of how many total?",
          choices: [
            { text: "2 of 4", correct: true, feedback: "Both the red count and the total drop by one." },
            { text: "3 of 4", feedback: "The removed bead was red." },
            { text: "2 of 5", feedback: "The total has dropped to four." },
            { text: "3 of 5", feedback: "Those are the original counts." },
          ],
        },
      ],
      takeaways: [
        "For successive events, multiply using the chance at each stage.",
        "Add separate successful paths when they cannot occur together.",
        "For overlapping alternatives, subtract the overlap once.",
      ],
    },
    check: {
      question: "On a fair die, what is the chance of rolling an even number or a number above 4?",
      solution: "The sets are $\\{2,4,6\\}$ and $\\{5,6\\}$. Removing the repeated 6 gives four successful outcomes out of six, or $2/3$.",
    },
  },
  {
    slug: "conditional-probability",
    title: "Choosing the denominator in conditional probability",
    skill: "Probability and conditional probability",
    skillCode: "PROB.CONDITIONAL",
    related: ["probability", "two-way-tables", "independent-events"],
    intro: "Choose a denominator by first finding everyone or everything that meets the condition.",
    sections: [
      {
        title: "Which tickets are still possible?",
        text: "A box holds tickets numbered 1 through 8. A ticket is drawn at random. Two winning tickets, 6 and 8, are even. If you learn that the drawn ticket is even, only 2, 4, 6 and 8 are possible. Switch views and see why the chance of winning increases although the two winning numbers stay the same.",
        diagram: "ticketFilter",
      },
      {
        title: "Restrict the sample space",
        text: "For $P(A\\mid B)$, count outcomes satisfying both events and divide by the count satisfying $B$ when outcomes are equally likely. In general use $P(A\\cap B)/P(B)$ for a positive conditioning probability.",
      },
      {
        title: "Reverse the question carefully",
        text: "The same intersection appears in $P(B\\mid A)$, but the denominator changes. Drawing two overlapping groups can help you point to the group each question selects.",
      },
    ],
    example: {
      title: "Narrow the possible outcomes",
      question: "Only tickets 6 and 8 win. Given that a randomly drawn ticket from 1 through 8 is even, what is the chance of winning?",
      steps: [
        "Keep the four even tickets. These form the denominator.",
        "Of those four, tickets 6 and 8 win. The probability is $2/4=1/2$.",
        "Without the condition, the same two winning tickets would give $2/8=1/4$.",
      ],
    },
    moreExamples: [{
      title: "Reverse a condition about students",
      question: "Of 60 students, 24 play a sport, 18 play an instrument, and 9 do both. Given that a student plays a sport, what is the chance they play an instrument?",
      steps: [
        "Restrict attention to the 24 athletes. Nine of those students also play an instrument.",
        "The conditional probability is $9/24=3/8$. Reversing the condition would give $9/18=1/2$.",
      ],
    }],
    pitfall: "When a student is chosen from a subgroup, use its size as the denominator. Dividing by the whole school would answer a different question.",
    lesson: {
      quick: {
        question: "Given that a ticket from 1 through 8 is even, which denominator should you use?",
        choices: [
          { text: "$8$", feedback: "Half the tickets have been ruled out." },
          { text: "$2$", feedback: "2 counts the winners." },
          { text: "$4$", correct: true, feedback: "Four tickets meet the condition." },
          { text: "$6$", feedback: "6 is one possible ticket number." },
        ],
      },
      review: [
        {
          question: "In $P(A\\mid B)$, what is given?",
          choices: [
            { text: "$B$", correct: true, feedback: "The condition is the event after the bar." },
            { text: "$A$", feedback: "$A$ is the event whose chance we want." },
            { text: "Neither event", feedback: "The bar specifies a condition." },
            { text: "Only outcomes outside $B$", feedback: "The allowed group is inside $B$." },
          ],
        },
        {
          question: "Of 12 swimmers, 3 also run. A swimmer is chosen at random. What is the chance they run?",
          choices: [
            { text: "$1/3$", feedback: "Divide 3 by the full swimmer count." },
            { text: "$3/9$", feedback: "The nine nonrunners are only part of the group." },
            { text: "$9/12$", feedback: "That counts swimmers who do not run." },
            { text: "$1/4$", correct: true, feedback: "Three of the twelve swimmers run, so $3/12=1/4$." },
          ],
        },
        {
          question: "Only tickets 6 and 8 win. Given that a ticket wins, what is the chance it is even?",
          choices: [
            { text: "$1/2$", feedback: "Both winners are even." },
            { text: "$1$", correct: true, feedback: "Two of the two possible winning tickets are even." },
            { text: "$1/4$", feedback: "This is the original chance of winning among eight tickets." },
            { text: "$0$", feedback: "Neither winning number is odd." },
          ],
        },
      ],
      takeaways: [
        "Read the condition after the vertical bar first.",
        "Count successes within the allowed group.",
        "Reversing the condition can change the denominator.",
      ],
    },
    check: {
      question: "Of 18 musicians, 9 play a sport. Given that a randomly chosen student is a musician, what is the chance they do not play a sport?",
      solution: "Of the 18 musicians, 9 play no sport. The probability is $9/18=1/2$.",
    },
  },
  {
    slug: "independent-events",
    title: "Testing whether events are independent",
    skill: "Probability and conditional probability",
    skillCode: "PROB.INDEPENDENCE",
    related: ["conditional-probability", "compound-events", "two-way-tables"],
    intro: "Test independence by comparing the overall chance with the chance inside a group.",
    sections: [
      {
        title: "Does a clue change the odds?",
        text: "Six of twelve cards carry a star. Four cards are gold. If two gold cards have stars, learning that your card is gold still leaves a one-half chance of a star. Now move one star from a green card to a gold card. The total number of stars stays at six, but the clue becomes useful.",
        diagram: "rateMatch",
      },
      {
        title: "Compare conditional and overall rates",
        text: "When $P(B)>0$, compare $P(A\\mid B)$ with $P(A)$. Equivalently, test whether $P(A\\cap B)=P(A)P(B)$. The product test also works when one probability is zero.",
      },
      {
        title: "Distinguish independence from disjointness",
        text: "Two disjoint events cannot occur together. If both have positive probability, learning that one occurred reduces the chance of the other to zero. That makes them dependent.",
      },
    ],
    example: {
      title: "Check a changed overlap",
      question: "A card is picked at random from 12 cards. Six have stars. Three of the four gold cards have stars. Are gold and star independent?",
      steps: [
        "For all cards, the chance of a star is $6/12=1/2$.",
        "Among gold cards the chance is $3/4$.",
        "The two chances differ. Knowing the card is gold raises the chance of a star, so the events are dependent.",
      ],
    },
    moreExamples: [{
      title: "Compare rates in a group of 100",
      question: "In a group of 100, 40 students cycle, 30 swim, and 12 do both. Are cycling and swimming independent in this group?",
      steps: [
        "The overall swimming rate is $30/100=0.30$. Among cyclists the swimming rate is $12/40=0.30$.",
        "The rates match. For a student selected uniformly from this group, the two events are independent.",
      ],
    }],
    pitfall: "Independence is a statement about a probability model. A pattern in one sample alone cannot establish exact independence throughout a larger population.",
    lesson: {
      quick: {
        question: "Half of all cards and half of the gold cards have stars. For a uniform draw, are gold and star independent?",
        choices: [
          { text: "Yes, the rates match", correct: true, feedback: "The chance of a star stays at one half after learning the color." },
          { text: "No, they overlap", feedback: "Independent events can occur together." },
          { text: "No, the groups differ in size", feedback: "Compare fractions even when the counts differ." },
          { text: "Only if all cards have stars", feedback: "Equal rates can occur at any probability." },
        ],
      },
      review: [
        {
          question: "Which rate is equal to $2/5$?",
          choices: [
            { text: "$2/10$", feedback: "The denominator doubled without the numerator." },
            { text: "$5/2$", feedback: "That reverses the fraction." },
            { text: "$3/5$", feedback: "The denominator matches but the numerator differs." },
            { text: "$4/10$", correct: true, feedback: "Doubling both counts preserves the rate." },
          ],
        },
        {
          question: "A fair die is rolled once. Can rolling a 2 and rolling a 5 both happen?",
          choices: [
            { text: "Yes, always", feedback: "A single roll shows one label." },
            { text: "No, they are disjoint", correct: true, feedback: "One face cannot show both numbers, so the events are disjoint." },
            { text: "Yes, half the time", feedback: "Even a single shared outcome would require both labels." },
            { text: "Yes, on an even roll", feedback: "An even roll rules out 5." },
          ],
        },
        {
          question: "Independent events each have probability $1/2$. What is the probability of both?",
          choices: [
            { text: "$1$", feedback: "Adding would count alternatives." },
            { text: "$1/2$", feedback: "That describes just one event." },
            { text: "$1/4$", correct: true, feedback: "Multiply the two probabilities to get $1/4$." },
            { text: "$0$", feedback: "Independent events with positive probabilities can occur together." },
          ],
        },
      ],
      takeaways: [
        "Compare the same event in the full group and in the selected group.",
        "Equal probabilities show independence for this model.",
        "Two events with positive probabilities that cannot happen together are dependent.",
      ],
    },
    check: {
      question: "Of 100 students, 40 cycle, 30 swim and 16 do both. For a uniformly selected student, are cycling and swimming independent?",
      solution: "Among cyclists the swimming rate becomes $16/40=0.40$, which differs from 0.30. The events are dependent.",
    },
  },
  {
    slug: "organized-counting",
    title: "Counting choices with lists and tree diagrams",
    skillCode: "PROB.COUNTING_PRINCIPLES",
    related: ["compound-events", "permutations-and-combinations", "probability"],
    intro: "Count complete choices with a tree, even when a rule removes one option.",
    sections: [
      {
        title: "What counts as one outfit?",
        text: "Choose a green or gold shirt, then pick a cap labeled A, B or C. Follow the branches from a shirt to a cap. Each endpoint represents a complete outfit. Switch on the restriction that cap C cannot go with the gold shirt. Only one outfit disappears.",
        diagram: "choiceTree",
      },
      {
        title: "Multiply for successive choices",
        text: "If every first choice has the same number of second choices, multiply the counts. For three shirts and four pairs of trousers, each shirt leads to four outfits, giving 12 paths.",
      },
      {
        title: "Split cases when restrictions differ",
        text: "When a choice removes later options, group paths by their first decision. Count each group separately, then add the totals for groups that have no overlap.",
      },
    ],
    example: {
      title: "Count the remaining paths",
      question: "Two shirts each go with three caps, except that the gold shirt cannot go with C. How many outfits work?",
      steps: [
        "The green shirt can go with A, B or C. That makes three outfits.",
        "The gold shirt can go with A or B. That makes two more.",
        "Add the separate groups to get $3+2=5$. Check by removing one forbidden outfit from $2\\cdot3=6$.",
      ],
    },
    moreExamples: [{
      title: "Count meals with a restriction",
      question: "A café offers three sandwich types and four drinks. One sandwich can only be paired with two of the drinks. How many meals are possible?",
      steps: [
        "The two unrestricted sandwiches give $2(4)=8$ meals. The restricted sandwich contributes 2 more.",
        "Add the disjoint groups to get 10 meals. A tree would have three first branches with 4, 4, and 2 leaves.",
      ],
    }],
    pitfall: "Multiplying all category sizes assumes every combination is permitted. Check the restrictions first.",
    lesson: {
      quick: {
        question: "Two shirts each go with three caps. How many outfits are possible?",
        choices: [
          { text: "$2$", feedback: "Each shirt leads to several outfits." },
          { text: "$3$", feedback: "Each cap goes with two shirts." },
          { text: "$5$", feedback: "Pair each shirt with every cap." },
          { text: "$6$", correct: true, feedback: "Three outfits per shirt give $2\\cdot3=6$." },
        ],
      },
      review: [
        {
          question: "One branch has four endpoints and the other has two. How many complete paths are there?",
          choices: [
            { text: "$8$", feedback: "The two branches describe separate choices to add." },
            { text: "$6$", correct: true, feedback: "The two groups contribute $4+2=6$ paths." },
            { text: "$4$", feedback: "Include the other two endpoints." },
            { text: "$2$", feedback: "Count endpoints beyond the first split." },
          ],
        },
        {
          question: "Choose one snack and one drink. What does a complete path describe?",
          choices: [
            { text: "A snack and a drink", correct: true, feedback: "The path records one decision at each stage." },
            { text: "Only the snack", feedback: "A drink still needs to be chosen." },
            { text: "Only the drink", feedback: "Include the choice at the first stage." },
            { text: "Every snack at once", feedback: "One path picks one option per stage." },
          ],
        },
        {
          question: "A code uses two different digits from 1, 2 and 3. How many choices remain after the first digit?",
          choices: [
            { text: "$1$", feedback: "Only one of the original three digits has been used." },
            { text: "$3$", feedback: "The first digit cannot repeat." },
            { text: "$2$", correct: true, feedback: "Remove one used digit from the three available." },
            { text: "$6$", feedback: "Six is the total number of possible codes." },
          ],
        },
      ],
      takeaways: [
        "Follow each path to the end before counting it.",
        "Multiply when every choice leads to the same number of next options.",
        "If the counts differ, count the paths in each group and add.",
      ],
    },
    check: {
      question: "How many three-digit codes can be made from 1, 2, 3, and 4 without repeating a digit?",
      solution: "There are 4 choices, then 3, then 2. Multiplication gives 24 codes.",
    },
  },
  {
    slug: "sampling-and-bias",
    title: "Choosing a sample and detecting bias",
    skill: "Inference from sample statistics and margin of error",
    skillCode: "STAT.SAMPLING",
    related: ["study-design", "sample-inference", "testing-a-claim"],
    intro: "Check who can enter a sample and choose a way to represent each group.",
    sections: [
      {
        title: "Who never gets asked?",
        text: "A class has 8 bus riders and 4 walkers. The teacher wants opinions about a new school entrance. Asking six students at the bus stop leaves every walker out. For a sample of six that reflects the class proportions, use the class list and randomly draw four riders and two walkers.",
        diagram: "sampleFrame",
      },
      {
        title: "Check who can be reached",
        text: "A sampling frame is the list used for selection. If a school surveys students from a single club, students outside the club have no chance of selection. Asking more club members leaves that gap in place.",
      },
      {
        title: "Choose a sampling method",
        text: "A simple random sample gives each group of the chosen size an equal chance. A stratified sample divides the population into groups and draws randomly within each. Proportional allocation can preserve the groups’ population shares.",
      },
    ],
    example: {
      title: "Build a proportional sample",
      question: "A class has 8 bus riders and 4 walkers. How many walkers belong in a proportional sample of 6?",
      steps: [
        "Walkers make up $4/12=1/3$ of the class.",
        "Take one third of the sample. That gives $6(1/3)=2$ walkers.",
        "Draw two walkers and four riders at random within the two groups. The sample shares now match the class shares.",
      ],
    },
    moreExamples: [{
      title: "Sample two grade levels",
      question: "A school has 600 juniors and 400 seniors. How should it allocate a proportional stratified sample of 80 students?",
      steps: [
        "Juniors make up $600/1000=0.6$ of the population. Allocate $0.6(80)=48$ places to juniors.",
        "Select 48 juniors and the remaining 32 seniors randomly from their grade lists. Check response rates in both groups.",
      ],
    }],
    pitfall: "Random selection can still be undermined if people who respond differ systematically from those who ignore the survey.",
    lesson: {
      quick: {
        question: "A school surveys only bus riders about the school entrance. Which group is missing?",
        choices: [
          { text: "Bus riders", feedback: "The survey already reaches bus riders." },
          { text: "Walkers", correct: true, feedback: "Walkers never enter the bus-only selection." },
          { text: "Riders in the sample", feedback: "These riders were included." },
          { text: "Students on the bus", feedback: "These students are in the group being surveyed." },
        ],
      },
      review: [
        {
          question: "Which list best covers a survey of the whole school?",
          choices: [
            { text: "One team roster", feedback: "Many students are outside that team." },
            { text: "One class list", feedback: "Other classes are missing." },
            { text: "The full school roster", correct: true, feedback: "The roster includes students across the school." },
            { text: "Today’s library visitors", feedback: "Some students never visit the library." },
          ],
        },
        {
          question: "A grade makes up half the school. How many places does it get in a proportional sample of 40?",
          choices: [
            { text: "$40$", feedback: "That gives one grade every place." },
            { text: "$10$", feedback: "10 would be a quarter of the sample." },
            { text: "$80$", feedback: "The full sample is only 40." },
            { text: "$20$", correct: true, feedback: "Half of 40 is 20." },
          ],
        },
        {
          question: "What helps reduce selection bias within a grade?",
          choices: [
            { text: "Draw names randomly", correct: true, feedback: "A random draw from the grade roster gives everyone a chance." },
            { text: "Ask only friends", feedback: "Friends can share the same views." },
            { text: "Pick the first arrivals", feedback: "Early arrivals may differ from other students." },
            { text: "Use only volunteers", feedback: "Volunteers can have especially strong opinions." },
          ],
        },
      ],
      takeaways: [
        "Name the population before choosing a list.",
        "Look for groups that have no chance of selection.",
        "A proportional stratified sample matches the group shares and uses random selection within groups.",
      ],
    },
    check: {
      question: "An optional poll goes only to students who use the library. What limits a claim about the entire school?",
      solution: "Students who never use the library are excluded, and volunteers may hold stronger views. Both features can bias the result.",
    },
  },
];

export const shapeLessons: Chapter[] = [
  {
    slug: "triangle-constraints",
    skillCode: "GEO.TRIANGLES",
    title: "Triangle angles and possible side lengths",
    intro:
      "Three measurements can look plausible and still fail to form a triangle. Check the angle sum and the side lengths before solving for additional information.",
    sections: [
      {
        title: "Use the straight angle",
        text: "The three interior angles total $180^\\circ$. An exterior angle is supplementary to its neighboring interior angle, so it equals the sum of the two distant interior angles. Equal sides face equal angles.",
      },
      {
        title: "Find the possible third side",
        text: "For sides $a$ and $b$, a third length $c$ must be greater than $|a-b|$ and less than $a+b$. Equality places all three vertices on one line, leaving zero area.",
      },
    ],
    example: {
      question:
        "Two sides measure 5 and 9. How many integer lengths can the third side have?",
      steps: [
        "The difference is 4 and the sum is 14. The third side must satisfy $4<c<14$.",
        "The possible integers run from 5 through 13 inclusive. Counting gives $13-5+1=9$ lengths.",
      ],
    },
    pitfall:
      "The bounds are strict. A proposed length exactly equal to the sum of the others makes a straight segment.",
    check: {
      question:
        "An isosceles triangle has a vertex angle of $38^\\circ$ between its equal sides. Find a base angle.",
      solution:
        "The two equal angles share $180^\\circ-38^\\circ=142^\\circ$. Each is $71^\\circ$.",
    },
    skill: "Lines, angles, and triangles",
  },
  {
    slug: "pythagorean-distance",
    skillCode: "GEO.PYTHAGOREAN",
    title: "The Pythagorean theorem and its converse",
    intro:
      "A right angle connects a diagonal distance with two perpendicular distances. Identify the side across from the right angle before writing the equation.",
    sections: [
      {
        title: "Choose the hypotenuse",
        text: "For legs $a,b$ and hypotenuse $c$, the relationship is $a^2+b^2=c^2$. Add squares to find a missing hypotenuse. Subtract the known leg’s square from the hypotenuse’s square to find another leg.",
      },
      {
        title: "Check for a right angle",
        text: "The converse works when you know three side lengths. Put the longest side on its own and test whether its square equals the sum of the other two squares.",
      },
    ],
    example: {
      question:
        "A 13-meter ladder rests against a vertical wall on level ground. Its base is 5 meters from the wall. How high does it reach?",
      steps: [
        "The ladder spans the right angle, so $5^2+h^2=13^2$. Subtract 25 from 169 to get 144.",
        "The height is the positive square root, 12 meters. It is shorter than the ladder, as expected.",
      ],
    },
    pitfall:
      "The two lengths you know may include the hypotenuse. Adding their squares in that case produces a leg longer than the hypotenuse.",
    check: {
      question: "Do sides of 8, 15, and 17 form a right triangle?",
      solution:
        "Yes. The longest side gives $17^2=289$ and $8^2+15^2=64+225=289$.",
    },
    skill: "Right triangles and trigonometry",
  },
  {
    slug: "polygon-angle-sums",
    skillCode: "GEO.POLYGONS",
    title: "Polygon angles and quadrilateral properties",
    intro:
      "A polygon’s interior angles fill its corners. Its exterior angles measure how much you turn as you walk around the boundary.",
    sections: [
      {
        title: "Split the shape into triangles",
        text: "Drawing diagonals from one vertex of a convex $n$-gon creates $n-2$ triangles. The interior angle sum is $(n-2)180^\\circ$. In a regular polygon each corner gets an equal share.",
      },
      {
        title: "Follow one complete turn",
        text: "One exterior turn per vertex of a convex polygon totals $360^\\circ$. In a parallelogram, opposite sides are parallel, so neighboring interior angles are supplementary and opposite angles are equal.",
      },
    ],
    example: {
      question:
        "Each interior angle of a regular polygon measures $156^\\circ$. How many sides does it have?",
      steps: [
        "At each vertex the exterior turn is $180^\\circ-156^\\circ=24^\\circ$.",
        "A full turn takes $360/24=15$ corners, so the polygon has 15 sides.",
      ],
    },
    pitfall:
      "Dividing an angle sum by the number of sides gives an average. Only equal angles are guaranteed to match that average.",
    check: {
      question:
        "One angle of a parallelogram is $68^\\circ$. Find the other three.",
      solution:
        "The opposite angle is $68^\\circ$. Each neighbor measures $180^\\circ-68^\\circ=112^\\circ$.",
    },
  },
  {
    slug: "chords-tangents-and-angles",
    skillCode: "GEO.CIRCLES",
    title: "Chords, tangents, and inscribed angles",
    intro:
      "A circle diagram becomes easier to read once you locate the center and identify which arc each angle intercepts.",
    sections: [
      {
        title: "Compare central and inscribed angles",
        text: "A central angle measures the same number of degrees as its intercepted arc. An angle with its vertex on the circle measures half the arc between its endpoints that excludes the vertex. A diameter therefore subtends a right angle.",
      },
      {
        title: "Add an auxiliary radius",
        text: "A radius to a point of tangency is perpendicular to the tangent. A perpendicular from the center to a chord bisects the chord. Either fact can reveal a useful right triangle.",
      },
    ],
    example: {
      question:
        "A circle has radius 10. A chord is 6 units from the center. How long is the chord?",
      steps: [
        "Draw the perpendicular from the center. Half the chord is a leg of a right triangle with hypotenuse 10 and other leg 6.",
        "The half-length is $\\sqrt{100-36}=8$. Double it to get a chord length of 16.",
      ],
    },
    pitfall:
      "An inscribed angle uses the arc away from its vertex. That arc can be the longer one.",
    check: {
      question:
        "An inscribed angle intercepts an arc of $124^\\circ$. What is the angle?",
      solution:
        "Half of $124^\\circ$ is $62^\\circ$. A central angle intercepting the same arc measures $124^\\circ$.",
    },
    skill: "Circles",
  },
  {
    slug: "composite-area",
    skillCode: "GEO.AREA",
    title: "Area of triangles, trapezoids, and composite figures",
    intro:
      "Area measures the amount of surface inside a boundary. A difficult outline often becomes familiar after you add a dividing line or fill in a missing corner.",
    sections: [
      {
        title: "Find a perpendicular height",
        text: "A triangle occupies half a parallelogram of the same base and height. A trapezoid has area equal to the average of its two parallel bases times their perpendicular separation.",
      },
      {
        title: "Choose addition or subtraction",
        text: "Add areas when pieces share only edges. For a cutout, find the full surrounding area and subtract the missing region. Label dimensions in one unit before multiplying.",
      },
    ],
    example: {
      question:
        "A rectangular garden measures 12 by 8 meters. A triangular corner with perpendicular legs of 3 and 4 meters becomes a path. Find the planted area.",
      steps: [
        "The full rectangle has area $12(8)=96$ square meters. The path occupies $3(4)/2=6$ square meters.",
        "Subtract the path to get $96-6=90$ square meters of planting space.",
      ],
    },
    pitfall:
      "A slanted edge can be longer than the height. Find the segment perpendicular to the base.",
    check: {
      question:
        "A trapezoid has parallel bases 6 and 10 and height 5. Find its area.",
      solution:
        "The average base is 8. Multiplying by 5 gives 40 square units.",
    },
    skill: "Area and volume",
  },
  {
    slug: "surface-area",
    skillCode: "GEO.SURFACE_AREA",
    title: "Surface area from nets and exposed faces",
    intro:
      "Imagine unfolding a solid into a flat pattern. Every face you can touch contributes its own area to the total.",
    sections: [
      {
        title: "Count the faces that exist",
        text: "A closed rectangular box has three pairs of equal faces. An open box loses the top. Two boxes glued together lose both touching faces from the outside surface.",
      },
      {
        title: "Unroll a cylinder",
        text: "The curved side opens into a rectangle with width $2\\pi r$ and height $h$. Add $\\pi r^2$ for each circular end included in the object.",
      },
    ],
    example: {
      question:
        "An open cylindrical planter has radius 3 cm and height 8 cm. How much material covers its side and base, ignoring thickness?",
      steps: [
        "The side rectangle has area $2\\pi(3)(8)=48\\pi$ square centimeters.",
        "The single base contributes $9\\pi$. The total is $57\\pi$ square centimeters.",
      ],
    },
    pitfall:
      "A lid, a base, and an opening contribute different amounts. Sketch the net before counting circular faces.",
    check: {
      question:
        "Find the surface area of a closed box with dimensions 2, 3, and 5.",
      solution:
        "The three distinct face areas are 6, 10, and 15. Double their sum to get 62 square units.",
    },
    skill: "Area and volume",
  },
  {
    slug: "volume-of-solids",
    skillCode: "GEO.VOLUME",
    title: "Volume of prisms, cylinders, cones, and spheres",
    intro:
      "Volume counts how much space a solid occupies. A stack of equal slices suggests a different calculation from a solid that narrows to a point.",
    sections: [
      {
        title: "Choose a base and height",
        text: "A prism or cylinder has volume $Bh$, where $B$ is the area of its base. A pyramid or cone with the same base and perpendicular height holds one third as much.",
      },
      {
        title: "Combine solids using common dimensions",
        text: "A sphere has volume $4\\pi r^3/3$. A hemispherical cap contributes half that amount. Use the straight portion’s height for a cylinder joined to a cap, then add the cap’s volume.",
      },
    ],
    example: {
      question:
        "A solid consists of a cylinder of radius 3 and height 5 topped by a cone of the same radius and height 4. Find its volume.",
      steps: [
        "Both bases have area $9\\pi$. The cylinder contributes $45\\pi$ cubic units.",
        "The cone contributes $9\\pi(4)/3=12\\pi$. Together they occupy $57\\pi$ cubic units.",
      ],
    },
    pitfall:
      "Use the perpendicular height of a cone. Its slant height follows the surface and overstates the volume if used directly.",
    check: {
      question:
        "A sphere’s radius triples. By what factor does its volume grow?",
      solution: "The radius is cubed, so the volume is multiplied by $3^3=27$.",
    },
    skill: "Area and volume",
  },
  {
    slug: "partitioning-line-segments",
    skillCode: "GEO.COORDINATE",
    title: "Midpoints, slope, and dividing a segment",
    intro:
      "A point partway along a segment covers the same fraction of the horizontal and vertical changes. This works even when the segment slopes downward.",
    sections: [
      {
        title: "Measure the displacement",
        text: "Subtract starting coordinates from ending coordinates to get $(\\Delta x,\\Delta y)$. Slope is $\\Delta y/\\Delta x$ for a nonvertical line. Distance is $\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$.",
      },
      {
        title: "Move a fraction of the way",
        text: "For a midpoint, add half the displacement to the start. For a division ratio of $m:n$ measured from the start, use the fraction $m/(m+n)$ of the whole trip.",
      },
    ],
    example: {
      question:
        "Find the point one third of the way from $A=(-2,5)$ to $B=(10,-1)$.",
      steps: [
        "The full change is $(12,-6)$. One third of that change is $(4,-2)$.",
        "Add to the starting point to obtain $(-2+4,5-2)=(2,3)$. The remaining change is twice as large.",
      ],
    },
    pitfall:
      "A ratio of $1:2$ splits the segment into three equal parts. The first piece is one third of the whole.",
    check: {
      question: "Find the midpoint and slope of the same segment.",
      solution:
        "Half the displacement is $(6,-3)$, so the midpoint is $(4,2)$. The slope is $-6/12=-1/2$.",
    },
  },
  {
    slug: "writing-geometry-proofs",
    skillCode: "GEO.GEOMETRIC_REASONING",
    title: "Building a geometric proof from givens",
    intro:
      "A proof connects facts you are allowed to use to a conclusion. Each new statement needs a reason that another reader can check.",
    sections: [
      {
        title: "Separate observations from givens",
        text: "Mark equal lengths, parallel lines, and right angles only when the question states them or a previous step proves them. Translate definitions such as midpoint into usable equations.",
      },
      {
        title: "Work backward from the goal",
        text: "If you need equal lengths, ask whether they appear as corresponding sides of congruent triangles. Then identify a congruence criterion and find a justification for each of its conditions.",
      },
    ],
    example: {
      question:
        "Segments $AC$ and $BD$ bisect each other at $M$. Prove that $AB=CD$.",
      steps: [
        "Bisection gives $AM=CM$ and $BM=DM$. The angles $AMB$ and $CMD$ are equal because they are vertical angles.",
        "By SAS, triangles $AMB$ and $CMD$ are congruent. Their corresponding sides $AB$ and $CD$ are equal.",
      ],
    },
    pitfall:
      "Using the desired conclusion as one of your premises makes the proof circular. Check the reason for each mark on your sketch.",
    check: {
      question: "Which fact supplies the included angle in this proof?",
      solution:
        "The two lines intersect at $M$, forming equal vertical angles between the two known pairs of equal sides.",
    },
  },
  {
    slug: "geometry-and-density",
    skillCode: "GEO.MODELING",
    title: "Modeling real objects with dimensions and density",
    intro:
      "A model replaces a real object with a shape whose dimensions you can measure. Decide which details affect the requested quantity before calculating.",
    sections: [
      {
        title: "Choose the relevant region",
        text: "A hollow object contains less material than a solid object with the same outside dimensions. For a pipe, subtract the inner cylinder from the outer cylinder. For capacity, measure the space inside.",
      },
      {
        title: "Connect volume and mass",
        text: "Density is mass per unit volume. Multiply volume by density to obtain mass, using compatible units. A result in grams per cubic centimeter times cubic centimeters should end in grams.",
      },
    ],
    example: {
      question:
        "A hollow metal tube has outer radius 3 cm, inner radius 2 cm, and length 10 cm. Its density is 8 grams per cubic centimeter. Find the mass.",
      steps: [
        "The cross section has area $\\pi(3^2-2^2)=5\\pi$ square centimeters. Multiply by 10 to get $50\\pi$ cubic centimeters of metal.",
        "The mass is $8(50\\pi)=400\\pi$ grams, about 1.26 kilograms.",
      ],
    },
    pitfall:
      "Squaring the difference of the radii gives the wrong cross section. Subtract the two disk areas.",
    check: {
      question:
        "If the length doubles with both radii fixed, what happens to the mass?",
      solution:
        "The cross section and density stay fixed. Twice the length gives twice the volume and twice the mass.",
    },
    skill: "Area and volume",
  },
  {
    slug: "special-right-triangles",
    skillCode: "TRIG.SPECIAL_TRIANGLES",
    title: "Exact side lengths in special right triangles",
    intro:
      "Two familiar shapes supply the side ratios of special right triangles. Scale a known ratio to the side you have been given.",
    sections: [
      {
        title: "Split a square",
        text: "A diagonal cuts a square into two 45-45-90 triangles. Equal legs of length $s$ give a hypotenuse of $s\\sqrt2$ by the Pythagorean theorem.",
      },
      {
        title: "Split an equilateral triangle",
        text: "An altitude creates two 30-60-90 triangles. The short leg faces 30 degrees. For short leg $s$, the longer leg is $s\\sqrt3$ and the hypotenuse is $2s$.",
      },
    ],
    example: {
      question:
        "A 30-60-90 triangle has longer leg $9\\sqrt3$. Find its short leg and hypotenuse.",
      steps: [
        "Match the longer leg with $s\\sqrt3$. Dividing by $\\sqrt3$ gives $s=9$.",
        "The hypotenuse has twice the short leg’s length, so it is 18. Check that $81+243=324$.",
      ],
    },
    pitfall:
      "Match each side to its opposite angle before scaling. The side facing 60 degrees is the longer leg.",
    check: {
      question: "The diagonal of a square is 10. Find its side.",
      solution:
        "Solve $s\\sqrt2=10$. Dividing and rationalizing gives $s=5\\sqrt2$.",
    },
    skill: "Right triangles and trigonometry",
  },
  {
    slug: "degrees-and-radians",
    skillCode: "TRIG.RADIANS",
    title: "Converting between degrees and radians",
    intro:
      "One radian is the central angle that cuts off an arc equal in length to the radius. It measures a turn by comparing two lengths.",
    sections: [
      {
        title: "Use half a revolution",
        text: "A semicircle has arc length $\\pi r$. Dividing by the radius gives $\\pi$ radians, the same turn as $180^\\circ$. Multiply degrees by $\\pi/180$ or radians by $180/\\pi$.",
      },
      {
        title: "Check the size of the turn",
        text: "A quarter turn is $\\pi/2$ and a full turn is $2\\pi$. Compare the converted value with these landmarks. Negative angles describe clockwise turns from the starting ray.",
      },
    ],
    example: {
      question: "Convert $225^\\circ$ to radians and identify its quadrant.",
      steps: [
        "Multiply by $\\pi/180$ and reduce $225/180$ to $5/4$. The result is $5\\pi/4$.",
        "This is between $\\pi$ and $3\\pi/2$, placing the terminal ray in quadrant III.",
      ],
    },
    pitfall:
      "Set the calculator’s angle mode before evaluating trig functions. A bare input of 90 has a different meaning in radians.",
    check: {
      question: "Convert $-2\\pi/3$ radians to degrees.",
      solution:
        "Multiplying by $180/\\pi$ cancels $\\pi$ and gives $-120^\\circ$, a clockwise turn.",
    },
    skill: "Circles",
  },
];
