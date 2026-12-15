import type { Chapter } from "./sat-textbook.ts";
import { percentages } from "./sat-textbook-illustrated.ts";

export const dataReadings: Chapter[] = [
  {
    slug: "ratios-rates-and-units",
    title: "Ratios, rates, and units",
    skill: "Ratios, rates, proportional relationships, and units",
    skillCode: "NUM.RATIOS_RATES",
    relatedVideoSkills: ["NUM.PROPORTIONS", "NUM.UNITS"],
    related: ["proportional-relationships", "unit-conversions", "percentages"],
    intro: "Scale a recipe, turn a ratio into a fraction of the total, and find a rate per unit.",
    sections: [
      {
        title: "How much of the drink is juice?",
        text: "A recipe uses two cups of juice for every three cups of water. The ratio $2:3$ compares the two ingredients. To find the share that is juice, count all five cups. Juice makes up $2/5$ of the drink. Double the recipe and watch what happens to that fraction.",
        diagram: "mixRatio",
      },
      {
        title: "Find the unit rate",
        text: "A rate compares quantities with different units. For 12 kilometers in 3 hours, the unit rate is $12/3=4$ kilometers per hour. In a proportional relationship $y=kx$, divide $y$ by a nonzero $x$ to find the constant rate $k$. The graph passes through the origin.",
      },
      {
        title: "Convert by multiplying by one",
        text: "Choose a conversion fraction equal to one and orient it so the old unit cancels. For example, convert hours in a denominator using $\\frac{1\\,\\text{hour}}{60\\,\\text{minutes}}$. For a full trip, average speed is total distance divided by total time.",
      },
    ],
    example: {
      title: "Scale both ingredients together",
      question: "A drink uses juice and water in the ratio $2:3$. How much juice goes with 9 cups of water?",
      steps: [
        "Match water to water. Going from 3 cups to 9 cups multiplies the amount by $9/3=3$.",
        "Multiply the juice by the same factor to get $2\\cdot3=6$ cups.",
        "Check the share. The drink has 15 cups in all and $6/15=2/5$ is juice.",
      ],
    },
    moreExamples: [{
      title: "Convert time before using the rate",
      question: "A printer produces $84$ labels in $6$ minutes at a steady rate. How many can it print in $1.5$ hours?",
      steps: [
        "Divide $84$ labels by $6$ minutes to get $14$ labels per minute.",
        "Convert $1.5$ hours to $90$ minutes.",
        "Multiply $14$ by $90$ to get $1{,}260$ labels.",
      ],
    }],
    pitfall: "A part-to-part ratio of $2:5$ gives a part-to-whole fraction of $2/7$ for the first part.",
    lesson: {
      quick: {
        question: "A batch contains 2 cups of juice and 3 of water. What fraction is juice?",
        choices: [
          { text: "$2/3$", feedback: "That compares juice directly with water." },
          { text: "$3/5$", feedback: "That is the share of water." },
          { text: "$2/5$", correct: true, feedback: "Two of the five cups are juice." },
          { text: "$1/2$", feedback: "The ingredients have different amounts." },
        ],
      },
      review: [
        {
          question: "Which ratio is equivalent to $3:4$?",
          choices: [
            { text: "$6:8$", correct: true, feedback: "Both parts doubled." },
            { text: "$6:4$", feedback: "Only the first part doubled." },
            { text: "$4:5$", feedback: "Adding 1 to both parts changes the ratio." },
            { text: "$4:3$", feedback: "The order of the parts is reversed." },
          ],
        },
        {
          question: "A machine packs 20 boxes in 4 minutes at a steady rate. How many per minute?",
          choices: [
            { text: "$80$", feedback: "Divide the total by the minutes." },
            { text: "$16$", feedback: "Subtracting time from boxes mixes the units." },
            { text: "$4$", feedback: "4 is the number of minutes." },
            { text: "$5$", correct: true, feedback: "Divide 20 boxes among 4 equal minutes to get 5 per minute." },
          ],
        },
        {
          question: "At 3 pages per minute, how many pages can you read in 10 minutes?",
          choices: [
            { text: "$13$", feedback: "Each minute contributes another group of 3." },
            { text: "$30$", correct: true, feedback: "Ten groups of 3 pages make 30 pages." },
            { text: "$7$", feedback: "Multiply the rate by the time." },
            { text: "$3$", feedback: "That is the count for just one minute." },
          ],
        },
      ],
      takeaways: [
        "Keep the quantities in the order named by the ratio.",
        "For a part of the whole, add the parts to find the denominator.",
        "A unit rate tells you how much goes with one unit of the other quantity.",
      ],
    },
    check: {
      question: "A $3:8$ mixture contains $24$ cups of the second ingredient. How many cups of the first ingredient are needed?",
      solution: "The second ingredient is scaled by $24/8=3$, so the first is $3(3)=9$ cups.",
    },
  },
  percentages,
  {
    slug: "one-variable-data",
    title: "Mean, median, and mode in one-variable data",
    skill: "One-variable data: Distributions and measures of center and spread",
    skillCode: "STAT.CENTER",
    relatedVideoSkills: ["STAT.VARIABILITY", "STAT.DISTRIBUTIONS"],
    related: ["measuring-spread", "percentiles-and-normal-scores", "reading-data-displays"],
    intro: "See how the mean, median and mode describe the same data in three different ways.",
    sections: [
      {
        title: "What if everyone shared equally?",
        text: "Five friends collected 1, 2, 2, 4 and 6 shells. The mean is the number each would have if they shared all the shells equally. Move the extra shells from the taller stacks to the shorter stacks. The total stays fixed. To find the median or mode, return to the original stacks.",
        diagram: "equalShares",
      },
      {
        title: "Measure the center",
        text: "The mean is the sum divided by the number of observations. The median is the middle of the sorted list, or the average of the two middle values if the count is even. The mode is a most frequent value. In a frequency table, count the frequency of each value when calculating the mean or locating the median.",
      },
      {
        title: "Compare spread and shifts",
        text: "Range is maximum minus minimum. Interquartile range measures the width of the middle half. Standard deviation describes typical variation around the mean. Adding the same constant shifts center without changing spread. Multiplying by a positive factor scales the center and spread by that factor.",
      },
    ],
    example: {
      title: "Find three centers in one collection",
      question: "Find the mean, median and mode of $1,2,2,4,6$.",
      steps: [
        "There are $1+2+2+4+6=15$ shells. Sharing among five friends gives a mean of $15/5=3$.",
        "The counts are already sorted. The third of five values is 2, so the median is 2.",
        "The value 2 appears twice. Every other count appears once, so 2 is also the mode.",
      ],
    },
    moreExamples: [{
      title: "Move one value far from the others",
      question: "Compare the mean and median of $2,4,4,6,14$. What happens if the last value changes to $24$?",
      steps: [
        "The sum is $30$, so the mean is $6$. The middle value is $4$.",
        "Replacing $14$ with $24$ raises the sum by $10$. The mean rises by $10/5=2$ to $8$.",
        "The middle value is still $4$, so the median stays the same.",
      ],
    }],
    pitfall: "A single extreme value can pull the mean far from most of the data. Check the ordered list before deciding which center best represents a typical observation.",
    lesson: {
      quick: {
        question: "What is the mean when 12 counters are shared equally among 4 people?",
        choices: [
          { text: "$4$", feedback: "4 counts the people." },
          { text: "$3$", correct: true, feedback: "Each person gets $12/4=3$ counters." },
          { text: "$8$", feedback: "Sharing equally calls for division." },
          { text: "$12$", feedback: "12 is the total before sharing." },
        ],
      },
      review: [
        {
          question: "Find the median of $7,1,3$.",
          choices: [
            { text: "$1$", feedback: "Sort the numbers before finding the middle." },
            { text: "$7$", feedback: "7 is the largest value." },
            { text: "$11$", feedback: "This is the sum." },
            { text: "$3$", correct: true, feedback: "In the order $1,3,7$, the middle value is 3." },
          ],
        },
        {
          question: "What is the mode of $1,4,4,4,8$?",
          choices: [
            { text: "$4$", correct: true, feedback: "The value 4 occurs three times." },
            { text: "$3$", feedback: "3 is the frequency of the most common value." },
            { text: "$8$", feedback: "The largest value appears only once." },
            { text: "$1$", feedback: "The smallest value appears only once." },
          ],
        },
        {
          question: "What is the median of $2,4,8,10$?",
          choices: [
            { text: "$4$", feedback: "Use both middle numbers." },
            { text: "$8$", feedback: "Average this with the other middle number, 4." },
            { text: "$6$", correct: true, feedback: "The middle pair averages to $(4+8)/2=6$." },
            { text: "$12$", feedback: "Divide the sum of the middle pair by 2." },
          ],
        },
      ],
      takeaways: [
        "The mean shares the total equally.",
        "The median uses position in the sorted list.",
        "The mode is a value with the highest frequency.",
      ],
    },
    check: {
      question: "Every value in a data set rises by 7. What happens to the median and range?",
      solution: "The median rises by 7. The range stays the same because both endpoints rise by 7.",
    },
  },
  {
    slug: "two-variable-data",
    title: "Two-variable data and scatterplots",
    skill: "Two-variable data: Models and scatterplots",
    skillCode: "STAT.SCATTERPLOTS",
    relatedVideoSkills: ["STAT.REGRESSION"],
    related: ["reading-regression-residuals", "linear-functions", "comparing-functions"],
    intro: "Read each dot as a pair of measurements, then use the overall pattern to make a prediction.",
    sections: [
      {
        title: "What does a single dot tell you?",
        text: "Each dot represents a different plant. Its horizontal position gives the hours of light per day and its height gives the plant’s height in centimeters. The dot at $(2,7)$ means 2 hours of light and a height of 7 cm. Across the plot, plants with more light tend to be taller. A line can summarize that upward trend.",
        diagram: "scatterTrend",
      },
      {
        title: "Read the relationship",
        text: "Look for the direction, shape, and strength of the pattern. In a fitted line $\\hat y=mx+b$, $m$ is the change in the predicted outcome for a one-unit increase in $x$. State the units of both variables. Check whether the intercept has a practical meaning in context.",
      },
      {
        title: "Check a prediction",
        text: "The residual is observed minus predicted, $y-\\hat y$. A positive residual lies above the model. Predicting inside the observed input range is interpolation. Predicting far outside it is extrapolation and carries more uncertainty.",
      },
    ],
    example: {
      title: "Read a model in context",
      question: "A line predicts plant height in centimeters from daily hours of light using $\\hat y=2x+3$. What does it predict at 4 hours?",
      steps: [
        "The input is the number of hours, so use $x=4$.",
        "Multiply 4 by the slope 2 and add the starting height 3. The prediction is $2(4)+3=11$ cm.",
        "The slope says that one more hour of light corresponds to 2 cm more in predicted height. Individual plants can fall above or below the line.",
      ],
    },
    moreExamples: [{
      title: "Compare one observation with its prediction",
      question: "A model predicts $\\hat y=3x+7$. An observed point is $(5,26)$. Find its residual and interpret the sign.",
      steps: [
        "Substitute $x=5$ to predict $\\hat y=22$.",
        "Compute $26-22=4$.",
        "The observed value is 4 units higher than the prediction.",
      ],
    }],
    pitfall: "A strong association does not establish causation. It also does not mean every point follows the fitted equation exactly.",
    lesson: {
      quick: {
        question: "On this plant plot, what does the 7 in $(2,7)$ represent?",
        choices: [
          { text: "7 plants", feedback: "A dot represents one plant." },
          { text: "7 hours", feedback: "Hours come first in the pair." },
          { text: "7 days", feedback: "Days are not measured on these axes." },
          { text: "7 cm tall", correct: true, feedback: "The second coordinate is height in centimeters." },
        ],
      },
      review: [
        {
          question: "Dots tend to rise as you move right. Which association do you see?",
          choices: [
            { text: "Negative", feedback: "A negative trend goes down to the right." },
            { text: "Positive", correct: true, feedback: "Higher inputs tend to go with higher outputs." },
            { text: "No trend", feedback: "The upward pattern gives a direction." },
            { text: "A flat trend", feedback: "A flat trend stays near the same height." },
          ],
        },
        {
          question: "What does $\\hat y=3x+1$ predict at $x=2$?",
          choices: [
            { text: "$6$", feedback: "Add the final 1." },
            { text: "$5$", feedback: "Multiply the input by 3 before adding 1." },
            { text: "$7$", correct: true, feedback: "Substitute 2 to get $3(2)+1=7$." },
            { text: "$3$", feedback: "3 is the slope." },
          ],
        },
        {
          question: "A model uses inputs from 1 to 6. Which prediction is an extrapolation?",
          choices: [
            { text: "At 9", correct: true, feedback: "9 is outside the observed range." },
            { text: "At 2", feedback: "2 lies inside the data range." },
            { text: "At 4", feedback: "4 is between 1 and 6." },
            { text: "At 5", feedback: "5 is within the measured range." },
          ],
        },
      ],
      takeaways: [
        "Read the horizontal measurement first and the vertical measurement second.",
        "Describe which way the cloud of points moves, how it bends and how tightly it clusters.",
        "Use the line for predictions and the dots for observations.",
      ],
    },
    check: {
      question: "A model was built from inputs between 10 and 25. Which prediction is interpolation, the one at 18 or the one at 35?",
      solution: "The prediction at 18 is interpolation because 18 falls inside the observed input range.",
    },
  },
  {
    slug: "probability",
    title: "Probability and conditional probability",
    skill: "Probability and conditional probability",
    skillCode: "PROB.BASIC",
    relatedVideoSkills: ["PROB.COMPOUND", "PROB.INDEPENDENCE"],
    related: ["two-way-tables", "sets-and-venn-diagrams", "compound-events"],
    intro: "Count equally likely outcomes and see how new information changes the probability.",
    sections: [
      {
        title: "Which rolls are still possible?",
        text: "Roll a fair six-sided die. Three faces show a number greater than 3. Now someone tells you the roll was even. Only 2, 4 and 6 are still possible, and two of those exceed 3. Switch views to see which faces stay in the count. The word “given” tells you which group to keep.",
        diagram: "dieCondition",
      },
      {
        title: "List equally likely outcomes",
        text: "A fair coin flipped twice gives four equally likely sequences. Two of them have exactly one head. Listing only the counts 0, 1, and 2 hides the two ways to get one head. Always check that the outcomes you count have equal chances.",
      },
      {
        title: "Read the condition",
        text: "With equally likely outcomes, divide favorable by possible outcomes. In $P(A\\mid B)$, restrict to $B$ first, then count outcomes that also belong to $A$. In a table, the denominator is the total for the row or column that matches the condition.",
      },
      {
        title: "Combine events",
        text: "For sequential events, multiply $P(A)$ by $P(B\\mid A)$. Without replacement, update the counts after the first draw. To find the probability of at least one success, calculate $1-P(\\text{no successes})$ when the complement is simpler.",
      },
    ],
    example: {
      title: "Restrict the sample space",
      question: "A fair die shows an even number. What is the probability the number is greater than 3?",
      steps: [
        "List the allowed rolls first. The even faces are 2, 4 and 6.",
        "Of those three, 4 and 6 are greater than 3.",
        "The conditional probability is $2/3$. Without that extra information it would be $3/6=1/2$.",
      ],
    },
    moreExamples: [{
      title: "Use the complement for two flips",
      question: "Two fair coins are flipped independently. What is the probability of at least one head?",
      steps: [
        "The four equally likely sequences are HH, HT, TH, and TT. Only TT has no heads.",
        "Three of the four sequences qualify, so the probability is $3/4$. The complement gives the same answer, $1-1/4$.",
      ],
    }, {
      title: "Narrow the group",
      question: "In a survey of 50 students, 20 are in the music club. Of those 20, 8 also play a sport. Given that a randomly chosen student is in the music club, what is the probability they play a sport?",
      steps: [
        "The condition limits the possible outcomes to the 20 music club members.",
        "Eight of those students play a sport, so the probability is $8/20=2/5$.",
      ],
    }],
    pitfall: "$P(A\\mid B)$ and $P(B\\mid A)$ usually have different denominators, even though they share the same intersection.",
    lesson: {
      quick: {
        question: "A fair die shows an even number. How many possible faces remain?",
        choices: [
          { text: "$3$", correct: true, feedback: "The possible faces are 2, 4 and 6." },
          { text: "$6$", feedback: "The odd faces are ruled out." },
          { text: "$2$", feedback: "2 is the first even face. Include 4 and 6 too." },
          { text: "$4$", feedback: "List all even labels from 1 to 6." },
        ],
      },
      review: [
        {
          question: "A bag holds 3 green and 2 gold beads. What is the chance of drawing gold at random?",
          choices: [
            { text: "$2/3$", feedback: "Include both colors in the denominator." },
            { text: "$3/5$", feedback: "That counts the green beads." },
            { text: "$2/5$", correct: true, feedback: "Two of the five beads are gold." },
            { text: "$1/2$", feedback: "The colors occur in different amounts." },
          ],
        },
        {
          question: "Two fair coins are flipped independently. Which event has probability $1/2$?",
          choices: [
            { text: "Two heads", feedback: "Only HH works, one of four outcomes." },
            { text: "Exactly one head", correct: true, feedback: "HT and TH give one head, so two out of four outcomes qualify." },
            { text: "No heads", feedback: "Only TT gives no heads." },
            { text: "At least one head", feedback: "HH, HT and TH give a head. That makes three of four outcomes." },
          ],
        },
        {
          question: "The chance of no wins is $1/4$. What is the chance of at least one win?",
          choices: [
            { text: "$1/4$", feedback: "That is the chance of no wins." },
            { text: "$1/2$", feedback: "Subtract the given chance from 1." },
            { text: "$1$", feedback: "There is still a chance of no wins." },
            { text: "$3/4$", correct: true, feedback: "The two cases cover everything, so use $1-1/4=3/4$." },
          ],
        },
      ],
      takeaways: [
        "Count outcomes directly when they are equally likely.",
        "A condition narrows the possible outcomes before you count successes.",
        "For at least one success, try subtracting the probability of none from 1.",
      ],
    },
    moreChecks: [{
      question: "A fair spinner has eight equal sections numbered 1 to 8. What is the chance of a prime number?",
      solution: "The prime labels are 2, 3, 5, and 7. Four of eight sections qualify, giving $1/2$.",
    }],
    check: {
      question: "A jar contains 3 black and 7 white beads. Two are drawn without replacement. What is the probability that both are black?",
      solution: "The two factors are $3/10$ and $2/9$. Their product is $1/15$.",
    },
  },
  {
    slug: "sample-inference",
    title: "Samples, inference, and margin of error",
    skill: "Inference from sample statistics and margin of error",
    practiceTopic: "From a sample to a population",
    leadVideo: { title: "Estimating a population count from a random sample | Khan Academy", url: "https://www.youtube.com/watch?v=SpCYrTAzhjc" },
    skillCode: "STAT.MARGIN_ERROR",
    relatedVideoSkills: ["STAT.SAMPLING"],
    related: ["study-design", "testing-a-claim", "sampling-and-bias"],
    intro: "Decide who a sample represents and use a margin of error to judge a claim.",
    sections: [
      {
        title: "Does the estimate clear halfway?",
        text: "A school wants to know whether most students favor a later start. In a random sample, 54% say yes. A margin of error of 3 percentage points puts the lower end at 51%. Widen the margin to 6 points and the interval crosses 50%. The sample result stays the same, but the evidence for a majority changes.",
        diagram: "surveyInterval",
      },
      {
        title: "Identify what the sample can represent",
        text: "Start by naming the population and asking who could have been selected. Random sampling from a well-defined population supports generalization to that population. Convenience samples can miss entire groups, and a large biased sample can still be misleading.",
      },
      {
        title: "Interpret the interval",
        text: "Compute the endpoints by subtracting and adding the margin of error to the estimate. For $54\\%$ with a margin of $3$ percentage points, the interval is $51\\%$ to $57\\%$. Other things equal, larger random samples generally reduce sampling error.",
      },
      {
        title: "Scale a proportion to a population",
        text: "A random sample of 50 out of 500 students includes 30 who cycle to school. Switch from the sample to the school. Use the sample fraction as an estimate of the population fraction, then multiply by the size of the school. The count in the sample was observed. The schoolwide count is a prediction.",
        diagram: "sampleScale",
      },
      {
        title: "Keep the units of the estimate",
        text: "To estimate an average commute, use the sample mean in minutes. To estimate the total minutes for everyone, multiply that mean by the population size. For a percentage, a margin of 5 percentage points around 60% gives 55% to 65%. Multiply both endpoints by the population size to express that interval as counts.",
      },
    ],
    example: {
      title: "Compare an interval with a cutoff",
      question: "An estimate is 54% with a margin of 6 percentage points. Is a value of 50% inside the interval?",
      steps: [
        "Subtract 6 percentage points from 54% to get 48%.",
        "Add 6 percentage points to 54% to get 60%.",
        "Since 50% is between 48% and 60%, the interval leaves open the possibility of an even split.",
      ],
    },
    moreExamples: [{
      title: "Assess a citywide survey",
      question: "A random survey estimates that $52\\%$ of city residents support a plan, with a margin of error of $4$ percentage points. Does the interval rule out $50\\%$ support?",
      steps: [
        "Compute the lower endpoint, $52-4=48$, and the upper endpoint, $52+4=56$.",
        "The interval includes $50\\%$. It does not establish that support is above half.",
      ],
    }, {
      title: "Estimate a mean and a total",
      question: "In a simple random sample of 20 out of 400 library users, total reading time yesterday was 700 minutes. Estimate the mean per user and the total for all users.",
      steps: [
        "Divide the sample total by the sample size. The sample mean is $700/20=35$ minutes per user.",
        "Estimate the total with $400(35)=14{,}000$ minutes. The estimated mean remains 35 minutes.",
      ],
    }, {
      title: "Match the estimate to the right population",
      question: "Of 80 randomly selected ninth graders, 28 want a chess club. There are 600 ninth graders and 2,400 students in all. How many ninth graders would you estimate want the club?",
      steps: [
        "The observed share is $28/80=0.35$. The sample represents ninth graders.",
        "Multiply $0.35(600)=210$. The other grades had no chance of selection, so applying this rate to all 2,400 students would need more evidence.",
      ],
    }],
    pitfall: "A margin of error measures sampling uncertainty under the model. It does not fix biased selection, misleading wording, or nonresponse.",
    lesson: {
      quick: {
        question: "Ten sampled riders spent 120 minutes traveling in total. What is their mean time?",
        choices: [
          { text: "12 minutes", correct: true, feedback: "Divide 120 by the ten riders." },
          { text: "10 minutes", feedback: "Ten counts the riders." },
          { text: "120 minutes", feedback: "That is the group total." },
          { text: "1,200 minutes", feedback: "Multiplication does not give the per-person time." },
        ],
      },
      review: [
        {
          question: "30 of 50 sampled students cycle. What proportion is that?",
          choices: [
            { text: "30%", feedback: "Thirty is a count out of 50." },
            { text: "50%", feedback: "Half of 50 would be 25." },
            { text: "60%", correct: true, feedback: "Divide 30 by 50 to get 0.60." },
            { text: "80%", feedback: "That would require 40 cyclists." },
          ],
        },
        {
          question: "A school has 500 students. An estimated 60% cycle. About how many is that?",
          choices: [
            { text: "60", feedback: "That would be the count out of 100." },
            { text: "300", correct: true, feedback: "Multiply $0.60(500)$." },
            { text: "200", feedback: "That estimates how many do not cycle." },
            { text: "500", feedback: "That counts every student." },
          ],
        },
        {
          question: "The estimate is 60% with a margin of 5 percentage points. What is the lower endpoint?",
          choices: [
            { text: "5%", feedback: "That is the margin alone." },
            { text: "57%", feedback: "That subtracts 5% of 60 instead of 5 points." },
            { text: "65%", feedback: "That is the upper endpoint." },
            { text: "55%", correct: true, feedback: "Subtract 5 points from 60%." },
          ],
        },
      ],
      takeaways: [
        "Use a random sample from the group you want to describe.",
        "Multiply a proportion by the population size to estimate a count.",
        "Use the same units for the estimate and its margin.",
      ],
    },
    moreChecks: [
      {
        question: "Which interval goes with 60% and a margin of 4 percentage points?",
        solution: "56% to 64%. Subtract 4 and add 4 to the estimate of 60.",
      },
      {
        question: "A school randomly selects 80 of its 600 students for a survey. Who is the sample?",
        solution: "The 80 selected. The selected students form the sample.",
      },
      { question: "Which interval lies entirely above 50%, 48% to 54% or 51% to 57%?", solution: "51% to 57%. Even the lower endpoint is greater than 50%." },
      {
        question: "With the same survey design and confidence level, what generally happens to the margin of error with a larger random sample?",
        solution: "It shrinks. Larger random samples generally vary less from sample to sample.",
      },
    ],
    check: {
      question: "An estimate of $38\\%$ has a margin of error of $2$ percentage points. What is the upper endpoint?",
      solution: "Add two percentage points to get $40\\%$.",
    },
  },
  {
    slug: "study-design",
    title: "Observational studies and experiments",
    skill: "Evaluating statistical claims: Observational studies and experiments",
    skillCode: "STAT.STUDY_DESIGN",
    relatedVideoSkills: ["STAT.SAMPLING"],
    related: ["sample-inference", "two-variable-data", "sampling-and-bias"],
    intro: "Identify who chose the groups in a study and what conclusions the comparison supports.",
    sections: [
      {
        title: "Who decided how to study?",
        text: "Six students try flashcards or rereading before the same quiz. When students choose, those who already know the topic might prefer one method. That prior knowledge could explain a score difference. When a researcher shuffles the names and assigns methods by chance, each student has the same chance of getting either method. This helps separate the method’s effect from prior knowledge.",
        diagram: "studyGroups",
      },
      {
        title: "Identify how groups formed",
        text: "An observational study measures what already happens. Differences between groups can arise from other factors, called confounders. In a randomized experiment, the researcher assigns participants to treatments by chance. Comparing the groups can support a causal claim under the study conditions.",
      },
      {
        title: "Distinguish sampling from assignment",
        text: "Random sampling concerns who enters the study and supports generalization to the sampled population. Random assignment concerns what treatment participants receive and supports a causal comparison. A study can use either, both, or neither.",
      },
    ],
    example: {
      title: "Spot another explanation",
      question: "Students who choose flashcards score higher on average than students who choose rereading. Does that show flashcards caused the higher scores?",
      steps: [
        "The students chose how to study. The researcher only recorded what happened.",
        "The flashcard group might also have spent longer preparing. More study time could help explain the higher scores.",
        "Report an association. To investigate cause, randomly assign comparable study sessions using the two methods.",
      ],
    },
    moreExamples: [{
      title: "Decide how far a result can travel",
      question: "Sixty volunteers from one school are randomly assigned to a new review method or their usual method. What can the comparison support?",
      steps: [
        "Random assignment makes a causal comparison between the review methods reasonable for the participants.",
        "The volunteers came from one school. That recruitment does not provide a random sample of students citywide.",
      ],
    }],
    pitfall: "The phrase ‘chosen at random’ is incomplete unless you know what was randomized. Look for selection into the study or assignment to a group.",
    lesson: {
      quick: {
        question: "Students choose their own study method and a teacher records the scores. What kind of study is this?",
        choices: [
          { text: "Randomized trial", feedback: "The teacher never assigned a method by chance." },
          { text: "Random sample by design", feedback: "Choosing a method tells us nothing about random sampling." },
          { text: "Assigned experiment", feedback: "The students chose their methods." },
          { text: "Observational study", correct: true, feedback: "The teacher observed choices students made themselves." },
        ],
      },
      review: [
        {
          question: "Which action randomly assigns a study method?",
          choices: [
            { text: "Ask for preferences", feedback: "Preferences can reflect prior knowledge." },
            { text: "Flip a fair coin per student", correct: true, feedback: "Heads can mean flashcards and tails rereading. Chance decides." },
            { text: "Pick the top scorers", feedback: "Prior scores would determine the group." },
            { text: "Let friends choose", feedback: "Friends’ choices need not be random." },
          ],
        },
        {
          question: "Which helps a survey represent an entire school?",
          choices: [
            { text: "Survey one club", feedback: "One club may differ from other students." },
            { text: "Ask your friends", feedback: "Friends can share similar views." },
            { text: "Sample the school roster randomly", correct: true, feedback: "Every student on the roster has a chance to enter the sample." },
            { text: "Ask only volunteers", feedback: "Volunteers may care more about the issue." },
          ],
        },
        {
          question: "Two groups using different methods get different scores. What could make it hard to tell which method worked better?",
          choices: [
            { text: "Study time differed", correct: true, feedback: "The extra time could explain some of the gap." },
            { text: "Both took the same quiz", feedback: "A common quiz makes scores more comparable." },
            { text: "Both had pencils", feedback: "A shared resource does not distinguish the groups." },
            { text: "Both used the same room", feedback: "The room was the same for both groups." },
          ],
        },
      ],
      takeaways: [
        "Check whether researchers observed choices or assigned treatments.",
        "Random assignment helps compare causes within the study.",
        "Random sampling helps the sample represent a wider population.",
      ],
    },
    check: {
      question: "A survey finds that students who sleep more earn higher scores. Can it establish that extra sleep caused the gain?",
      solution: "No. It is an observational association. Study habits or other factors may differ between groups.",
    },
  },
];
