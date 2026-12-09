import { question as q } from "./question.mjs";

export const dataAnalysis = {
  ratios(n) {
    const r = "NUM.RATIOS_RATES",
      u = "NUM.UNITS";
    return [
      q(
        r,
        "Scale a recipe",
        `A glaze contains ${n} parts blue pigment for every 3 parts white. If a batch uses 12 grams of white pigment, how many grams of blue does it use?`,
        4 * n,
        `The scale factor from 3 grams to 12 grams is 4. Multiply ${n} by 4.`,
        [12 * n, 4 * n + 3, n + 3],
      ),
      q(
        u,
        "Convert measurement units",
        `A ribbon measures ${n} meters and 35 centimeters. How long is it in centimeters?`,
        100 * n + 35,
        `Each meter equals 100 centimeters. Add 35 to ${100 * n}.`,
      ),
      q(
        r,
        "Partition a total",
        `Two crews divide ${8 * (n + 3)} meters of trail maintenance in a ratio of ${n} to 3. How many meters are assigned to the first crew?`,
        8 * n,
        `There are ${n + 3} equal parts, each worth 8 meters. The first crew receives ${n} parts.`,
      ),
      q(
        u,
        "Convert speed",
        `A cart moves at ${5 * n} meters per second. What is its speed in kilometers per hour?`,
        18 * n,
        `Multiply by 3,600 seconds per hour and divide by 1,000 meters per kilometer. The result is $${5 * n}\\cdot3.6$.`,
      ),
      q(
        r,
        "Combined work rates",
        `One printer makes ${3 * n} sheets per minute and another makes ${2 * n} per minute. The faster one works alone for 2 minutes, then both run together. How many additional minutes do they need to reach ${6 * n + 5 * n * (n + 1)} sheets?`,
        n + 1,
        `The first printer makes ${6 * n} sheets at the start. The remaining ${5 * n * (n + 1)} sheets take $${5 * n * (n + 1)}/${5 * n}=${n + 1}$ minutes at the combined rate.`,
      ),
      q(
        r,
        "Concentration of a blend",
        `A ${2 * n}-liter water sample contains ${6 * n} milligrams of dissolved salt. Another ${n}-liter sample contains ${6 * n + 3 * n * n} milligrams of dissolved salt. Assuming volumes add, what is the salt concentration of the mixture in milligrams per liter?`,
        n + 4,
        `The combined salt mass is ${12 * n + 3 * n * n} milligrams and the total volume is ${3 * n} liters. Divide mass by volume.`,
      ),
    ];
  },

  percentages(n) {
    const s = "NUM.PERCENT";
    return [
      q(
        s,
        "Find a percentage of a count",
        `A nursery has ${40 * n} shrubs. If 15% are flowering, how many flowering shrubs does it have?`,
        6 * n,
        `Multiply ${40 * n} by 0.15.`,
        [4 * n, 15 * n, 34 * n],
      ),
      q(
        s,
        "Express a part as a percent",
        `A batch of 200 tiles includes ${4 * n} blue tiles. What percent of the batch is blue?`,
        2 * n,
        `Compute $100(${4 * n}/200)=${2 * n}$.`,
      ),
      q(
        s,
        "Recover the pre-sale price",
        `After a 20% discount, a lamp costs ${8 * n} dollars. What was its original price in dollars?`,
        10 * n,
        `The discounted price equals 80% of the original. Divide ${8 * n} by 0.8.`,
        [8 * n, 12 * n, 6 * n],
      ),
      q(
        s,
        "Percentage points and percentage change",
        `A recycling rate rises from 40% to ${40 + 2 * n}%. What is the relative percent increase in the rate?`,
        5 * n,
        `The increase is ${2 * n} percentage points. Divide by the original 40 and multiply by 100.`,
      ),
      q(
        s,
        "Reverse a pair of price changes",
        `A store increases a price by 25%, then decreases the new price by 20%. The final price is ${13 * n} dollars. What was the original price in dollars?`,
        13 * n,
        `The two multipliers have product $1.25(0.80)=1$. The final and original prices coincide.`,
      ),
      q(
        s,
        "Combine subgroup percentages",
        `A survey includes ${10 * n} commuters who travel by rail and ${20 * n} who travel by bus. Of the rail group, 60% carry a pass. In the bus group, ${18 + 3 * n}% do. What percent of all surveyed commuters carry a pass?`,
        32 + 2 * n,
        `Weight by group size. One-third of respondents are rail riders and two-thirds are bus riders, giving $(60+2(${18 + 3 * n}))/3=${32 + 2 * n}$ percent.`,
      ),
    ];
  },

  distributions(n) {
    const c = "STAT.CENTER",
      v = "STAT.VARIABILITY";
    return [
      q(
        c,
        "Median of an even list",
        `What is the median of $${n}, ${n + 2}, ${n + 6}, ${n + 11}$?`,
        n + 4,
        `Average the two central values, ${n + 2} and ${n + 6}.`,
        [n + 2, n + 6, 2 * n + 8],
      ),
      q(
        v,
        "Find the range",
        `A team's five trial times in seconds are ${3 * n + 2}, ${2 * n}, ${2 * n + 1}, ${4 * n + 3}, and ${3 * n}. What is the range?`,
        2 * n + 3,
        `Subtract the smallest time, ${2 * n}, from the largest, ${4 * n + 3}.`,
      ),
      q(
        c,
        "Update a mean",
        `Six readings have mean ${3 * n}. A seventh reading of ${3 * n + 14} is added. Find the new mean.`,
        3 * n + 2,
        `The first six sum to ${18 * n}. Add ${3 * n + 14} and divide the total by 7.`,
      ),
      q(
        c,
        "Weighted mean from frequencies",
        `Four seedlings measure ${n} cm each, three measure ${n + 4} cm each, and one measures ${n + 12} cm. What is their mean height in centimeters?`,
        n + 3,
        `The total is $4(${n})+3(${n + 4})+${n + 12}=${8 * n + 24}$. Divide by 8.`,
        [n + 4, n + 12, n + 6],
      ),
      q(
        v,
        "Scale a standard deviation",
        `A set of values $x$ has standard deviation ${n}. Every value is converted using $y=30-4x$. Find the standard deviation of $y$.`,
        4 * n,
        `Subtracting from a constant reverses the order. The distance from the mean scales by the absolute multiplier 4.`,
      ),
      q(
        c,
        "Remove a subgroup",
        `A club's ${3 * n} members read a mean of ${n + 5} books. A subgroup of ${n} members read a mean of ${n + 1} books. What is the mean for the remaining members?`,
        n + 7,
        `Subtract the subgroup total ${n * (n + 1)} from ${3 * n * (n + 5)}. Divide by the remaining ${2 * n} members.`,
      ),
    ];
  },

  regression(n) {
    const r = "STAT.REGRESSION",
      s = "STAT.SCATTERPLOTS";
    return [
      q(
        r,
        "Predict from a fitted line",
        `A fitted model predicts daily orders $y=${n + 2}x+7$ at advertising level $x$. What does it predict at $x=4$?`,
        4 * n + 15,
        `Substitute 4 to obtain $4(${n + 2})+7$.`,
        [4 * n + 9, 4 * n + 8, n + 13],
      ),
      q(
        r,
        "Interpret a slope",
        `A fitted line for plant height in centimeters after $w$ weeks is $h=${n}w+12$. Which quantity does ${n} represent?`,
        "Predicted increase in height per week",
        `The coefficient multiplies elapsed weeks, so its units are centimeters per week.`,
        [
          "Predicted initial height in centimeters",
          "Total number of plants sampled",
          "Number of weeks needed to reach 12 centimeters",
        ],
      ),
      q(
        r,
        "Observed minus predicted",
        `A model predicts $y=3x+${n}$ and an observation has $x=5$, $y=${2 * n + 9}$. What is its residual, defined as observed minus predicted?`,
        n - 6,
        `The prediction is ${15 + n}. Subtract it from the observed value ${2 * n + 9}.`,
      ),
      q(
        s,
        "Interpolation range",
        `A study fit a line to measurements at all whole-number temperatures from ${2 * n} to ${2 * n + 8} degrees. At which temperature would a prediction be an interpolation?`,
        2 * n + 4,
        `An interpolation uses an input within the observed interval from ${2 * n} through ${2 * n + 8}.`,
        [2 * n - 1, 2 * n + 9, 2 * n + 12],
      ),
      q(
        r,
        "Compare prediction errors",
        `At a measured output of ${8 * n + 5}, model A predicts ${8 * n - 2} and model B predicts ${9 * n + 9}. What is the absolute difference between the two models’ absolute errors?`,
        Math.abs(n - 3),
        `The absolute errors are 7 and ${n + 4}. Their difference in magnitude is $|${n + 4}-7|=${Math.abs(n - 3)}$.`,
      ),
      q(
        r,
        "Rescale the predictor",
        `A fitted model relating price $p$ in dollars to mass $m$ in kilograms is $p=${10 * n}m+4$. If mass is recorded in grams, what is the slope in dollars per gram?`,
        n / 100,
        `Dividing the slope ${10 * n} dollars per kilogram by 1,000 gives ${n / 100} dollars per gram.`,
      ),
    ];
  },

  probability(n) {
    return [
      q(
        "PROB.BASIC",
        "Probability as a percentage",
        `A jar holds 50 counters, ${2 * n} of them yellow. One is drawn at random. What is the probability of yellow as a percent?`,
        4 * n,
        `Divide ${2 * n} by 50 and multiply by 100.`,
      ),
      q(
        "PROB.BASIC",
        "Complement of an event",
        `A random wheel lands on blue with probability ${3 * n}%. What is the probability, as a percent, that it lands on another color?`,
        100 - 3 * n,
        `The two complementary probabilities add to 100%. Subtract ${3 * n}%.`,
        [3 * n, 100 - 6 * n, 50 - 3 * n],
      ),
      q(
        "PROB.CONDITIONAL",
        "Restrict the denominator",
        `Of 50 museum members attending a tour, ${n + 3} bought a guidebook. Of 70 nonmembers, 12 did. Given that a randomly selected attendee is a member, what is the probability of a guidebook purchase as a percent?`,
        2 * (n + 3),
        `Only the 50 members belong in the denominator. Compute $100(${n + 3}/50)$.`,
        [n + 3, 3 * (n + 3), 4 * (n + 3)],
      ),
      q(
        "PROB.COMPOUND",
        "Intersection of independent events",
        `Two sensors operate independently. The first detects a signal with probability 0.5 and the second with probability ${4 * n}%. What is the probability as a percent that both detect it?`,
        2 * n,
        `For independent events multiply the probabilities. Half of ${4 * n}% is ${2 * n}%.`,
      ),
      q(
        "PROB.COMPOUND",
        "Account for overlap",
        `Among 100 students, ${3 * n + 10} study French, ${2 * n + 8} study art, and ${n} study both. What is the probability, as a percent, that a randomly selected student studies at least one of these subjects?`,
        4 * n + 18,
        `Add ${3 * n + 10} and ${2 * n + 8}, then subtract the ${n} counted twice. Out of 100 students the count equals the percent.`,
      ),
      q(
        "PROB.COMPOUND",
        "Draw without replacement",
        `A bag contains ${n + 2} red tokens and 3 silver tokens. Two tokens are drawn without replacement. The probability both are red is $k/${(n + 5) * (n + 4)}$. What is $k$?`,
        (n + 2) * (n + 1),
        `The successive red-token counts are ${n + 2} and ${n + 1}. Multiply these for the numerator over the specified denominator.`,
      ),
    ];
  },
};
