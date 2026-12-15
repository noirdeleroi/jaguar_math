import { question } from "./question.mjs";
import { objectiveBatches } from "./objective-batches.mjs";

const one = "One-variable data: Distributions and measures of center and spread";
const two = "Two-variable data: Models and scatterplots";
const inference = "Inference from sample statistics and margin of error";
const probability = "Probability and conditional probability";
const skills = {
  "STAT.SCATTERPLOTS": two,
  "STAT.REGRESSION": two,
  "STAT.CENTER": one,
  "STAT.DISTRIBUTIONS": one,
  "STAT.VARIABILITY": one,
  "STAT.DATA_DISPLAYS": one,
  "STAT.INFERENCE": inference,
  "STAT.MARGIN_ERROR": inference,
  "PROB.COMPOUND": probability,
  "PROB.CONDITIONAL": probability,
  "PROB.INDEPENDENCE": probability,
};

function models(n) {
  const points = [-2,-1,0,1,2].map(x => `(${x},${n+x*x})`);
  const scatter = "STAT.SCATTERPLOTS";
  const line = [-1,0,1,2].map(x => `(${x},${n+2*x})`);
  return [
    "20261213-D4-1", // Identify the direction of association.
    {
      ...question("STAT.REGRESSION", "Select a linear model for paired observations",
        `Which linear model fits all four plotted points $${line.join("$, $")}$?`,
        `$y=2x+${n}$`,
        `At $x=0$ the output is $${n}$. Each increase of 1 in $x$ increases $y$ by 2. These give the intercept and slope, respectively.`,
        [`$y=2x-${n}$`, `$y=-2x+${n}$`, `$y=x+${n}$`]),
      graphExpressions: line,
    },
    {
      ...question(scatter, "Choose a model for a U-shaped pattern",
        `Which model fits all five observations $${points.join("$, $")}$?`,
        `$y=x^2+${n}$`,
        `The lowest point is $(0,${n})$. At inputs 1 and 2 the rises above this minimum are 1 and 4. Squaring gives the same rises on the left.`,
        [`$y=-x^2+${n}$`, `$y=2^x+${n-1}$`, `$y=2x+${n}$`]),
      graphExpressions: points,
    },
    question(scatter, "Extend a constant growth factor",
      `At weeks 0, 1 and 2 the measured areas in square meters are $${n+1}$, $${n*(n+1)}$ and $${n*n*(n+1)}$. If an exponential model fits these data exactly, what area in square meters does it predict at week 3?`,
      String(n**3*(n+1)),
      `Divide consecutive areas. Each ratio is $${n}$. Multiply the week 2 area by $${n}$ to obtain $${n**3*(n+1)}$ square meters.`),
    question("STAT.REGRESSION", "Compare two lists of residuals",
      `In order of increasing input, model A has residuals $${n},-${n},-${n},${n}$ and model B has residuals $1,-1,1,-1$. By how much does the total absolute error decrease from A to B?`,
      String(4*n-4),
      `A misses high in the middle and low at the ends. Its absolute errors sum to $4(${n})=${4*n}$. B misses by 1 each time, for a total of 4. The decrease is $${4*n}-4=${4*n-4}$.`,
      ["0", String(n-1), String(4*n)]),
  ];
}

function distributions(n) {
  const m = 10+n;
  const times = [m-1,m,...Array(n).fill(m+1),m+n,m+n+1];
  const upper = m+2*n;
  const fence = upper+3*n;
  return [
    question("STAT.DISTRIBUTIONS", "Compare the medians of two dot plots",
      `A dot plot has one dot at each of $${m-3},${m},${m+1}$. Another has one at each of $${m-2},${m+n},${m+n+3}$. By how much is the second median greater than the first?`,
      String(n),
      `Each ordered set has three values, so use the middle dot. The difference is $${m+n}-${m}=${n}$.`,
      ["1", String(n+2), String(m+n)]),
    question("STAT.VARIABILITY", "Compare spread with a fixed center",
      `Set A contains $${m-1},${m},${m+1}$. Set B contains $${m-n},${m},${m+n}$. What is the ratio of the standard deviation of B to the standard deviation of A?`,
      String(n),
      `Both means equal $${m}$. The distances from that mean change from $1,0,1$ to $${n},0,${n}$. Multiplying every deviation by $${n}$ multiplies the standard deviation by $${n}$.`,
      ["1",String(n*n),`$1/${n}$`]),
    question("STAT.DATA_DISPLAYS", "Count values within a histogram interval",
      `A histogram groups the times $${times.join(",")}$. How many times are in the interval $${m}\\le t<${m+n}$?`,
      String(n+1),
      `Include $${m}$ and the ${n} copies of $${m+1}$. Exclude $${m+n}$ because the right endpoint belongs to the next bin.`,
      [String(n),String(n+2),String(n+3)]),
    question("STAT.DISTRIBUTIONS", "Read the middle spread on a box plot",
      `A box plot has minimum $${m-2}$, lower quartile $${m}$, median $${m+n}$, upper quartile $${upper}$ and maximum $${upper+3}$. What is the interquartile range?`,
      String(2*n),
      `Subtract the left edge of the box from the right edge. The IQR is $${upper}-${m}=${2*n}$. The whiskers do not enter this calculation.`),
    question("STAT.DISTRIBUTIONS", "Test a value against an upper fence",
      `A data set has quartiles $Q_1=${m}$ and $Q_3=${upper}$. An upper outlier must exceed $Q_3+1.5(Q_3-Q_1)$. What is the smallest integer that would qualify?`,
      String(fence+1),
      `The IQR is $${2*n}$ and the upper fence is $${upper}+1.5(${2*n})=${fence}$. Equality does not qualify, so move up to $${fence+1}$.`,
      [String(fence),String(upper+1),String(3*n)]),
  ];
}

function means(n) {
  const center = "STAT.CENTER";
  const p = 10*n;
  const avg = 60+2*n;
  const visits = 12+4*n;
  return [
    question(center, "Compute a weighted score",
      `A project score of 90 counts for ${p}% of a grade. An exam score of 70 counts for the remaining ${100-p}%. What is the grade?`,
      String(70+2*n),
      `Use each percentage as a fraction of 100. The project contributes $${9*n}$ points and the exam contributes $${70-7*n}$ points. Their sum is $${70+2*n}$.`,
      ["80",String(90-2*n),"70"]),
    question(center, "Combine two unequal groups",
      `A group of ${n} people averages 12 visits each. A separate group of ${3*n} people averages ${visits} visits each. What is the mean number of visits per person across both groups?`,
      String(12+3*n),
      `The groups made $${12*n}$ and $${3*n*visits}$ visits. Divide the combined $${12*n+3*n*visits}$ visits by $${4*n}$ people to get ${12+3*n}.`,
      [String(12+2*n),String(12+n),String(12+visits)]),
    "20261209-D3-4", // Weight heights by their frequencies.
    question(center, "Recover a group mean after a class grows",
      `A class of 10 students has a mean score of 60. After 5 new scores are included, the mean of all 15 is ${avg}. What is the mean of the 5 new scores?`,
      String(60+6*n),
      `The combined total is $15(${avg})=${15*avg}$. Subtract the original 600 points and divide the remaining $${15*avg-600}$ by 5 to obtain $${60+6*n}$.`,
      [String(avg), String(60+4*n), String(15*avg-600)]),
    "20261209-D3-6", // Remove a subgroup and recompute the mean.
  ];
}

function samples(n) {
  const m = 20+n;
  const share = 40+2*n;
  return [
    question("STAT.INFERENCE", "Estimate a population mean from a sample total",
      `For a simple random sample of 10 of the 500 students in a school, the total commute time is ${10*m} minutes. Based on this sample, what is the best estimate of the mean commute time in minutes for all students?`,
      String(m),
      `Divide the total for the 10 sampled students by 10. Their mean is $${m}$ minutes, which estimates the population mean.`,
      [String(10*m), String(500*m), String(m/50)]),
    "20261209-D6-2", // Scale a sample proportion to a population count.
    question("STAT.INFERENCE", "Estimate a percentage from a complementary count",
      `In a simple random sample of 50 residents, ${10+n} do not use the park and all others do. What percentage of all residents is estimated to use the park?`,
      String(80-2*n),
      `The number of users is $50-${10+n}=${40-n}$. Divide by 50 and multiply by 100 to get ${80-2*n}%.`,
      [String(20+2*n),String(40-n),String(10+n)]),
    "20261209-D6-4", // Select the sample that represents the intended population.
    question("STAT.MARGIN_ERROR", "Convert both uncertainty endpoints to counts",
      `A random survey estimates that ${share}% of 800 households compost, with a margin of error of ${n} percentage points. Which interval of household counts corresponds to that estimate and margin?`,
      `${8*(share-n)} to ${8*(share+n)}`,
      `Subtract and add ${n} percentage points to obtain ${share-n}% to ${share+n}%. Each percentage point represents 8 households. Multiply both endpoints by 8.`,
      [`${8*share-n} to ${8*share+n}`, `${share-n} to ${share+n}`, `${8*share} to ${8*(share+n)}`]),
  ];
}

function chances(n) {
  const bus = 20*n;
  const both = bus/4;
  const total = 30+n;
  return [
    "20261209-D5-1", // Single event as a percentage.
    question("PROB.COMPOUND", "Find a joint probability from two group rates",
      `In a school, ${bus}% of students ride the bus. Of the bus riders, 25% play a sport. What is the probability as a percent that a randomly selected student both rides the bus and plays a sport?`,
      String(both),
      `Out of every 100 students, ${bus} ride the bus. One quarter of those riders play a sport. This gives ${both} per 100, or ${both}%.`,
      ["25",String(bus),"75"]),
    "20261209-D5-3", // Restrict the denominator to members.
    question("PROB.CONDITIONAL", "Reconstruct a missing two-way table cell",
      `Of 100 students, ${bus} ride the bus and ${total} play music. Given that a student rides the bus, the probability of playing music is 25%. How many musicians do not ride the bus?`,
      String(total-both),
      `One quarter of ${bus} riders gives ${both} musicians on the bus. Subtract that cell from the total of ${total} musicians to get $${total-both}$.`,
      [String(both),String(total),String(bus-both)]),
    question("PROB.INDEPENDENCE", "Choose the overlap that makes two events independent",
      `Of 200 students, ${bus} ride the bus and 80 play chess. How many students must do both for the two events to be independent when one student is chosen at random?`,
      String(bus*0.4),
      `The overall chess rate is $80/200=0.4$. Independence requires the same chess rate among bus riders. Multiply $0.4$ by $${bus}$ to get $${bus*0.4}$.`,
      ["0",String(bus/2),String(bus)]),
  ];
}

export function analysisBatches() {
  return objectiveBatches("PROBLEM_SOLVING_DATA_ANALYSIS", skills, [
    ["B13", "Choosing a model for a scatterplot", models],
    ["B14", "Comparing distributions visually", distributions],
    ["B15", "Weighted and combined means", means],
    ["B16", "From a sample to a population", samples],
    ["B17", "Area models for probability", chances],
  ]);
}
