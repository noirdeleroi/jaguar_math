import { question as q } from "./question.mjs";
import { studies } from "./inference.mjs";

// Each topic returns easy, medium, then hard. These positions are part of published item IDs.
export const practiceFamilies = {
  A1(n) {
    return [
      q(
        "ALG.LINEAR_EQ_CONTEXT",
        "Return to a target balance",
        `A transit card has a balance of ${5 * n + 3} dollars. After several trips costing 2.50 dollars each, the balance is 3 dollars. How many trips were taken?`,
        2 * n,
        `The trips used ${5 * n} dollars. Divide by 2.50 dollars per trip to get ${2 * n} trips.`,
        [n, 5 * n, 2 * n + 3],
      ),
      q(
        "ALG.REARRANGE_FORMULAS",
        "Isolate a missing base",
        `A trapezoid has area $A=\\frac12 h(b+c)$. If $A=${4 * (3 * n + 5)}$, $h=8$, and $b=${n + 5}$, what is $c$?`,
        2 * n,
        `Divide the area by $h/2=4$. The bases sum to ${3 * n + 5}. Subtract ${n + 5} to find $c=${2 * n}$.`,
      ),
      q(
        "ALG.LINEAR_EQ_1VAR",
        "Parameter for a prescribed solution",
        `The solution to $a(x-2)+${n + 1}=3x+${4 * n - 5}$ is $x=5$. What is $a$?`,
        n + 3,
        `Substituting 5 gives $3a+${n + 1}=${4 * n + 10}$. Subtract ${n + 1} and divide by 3, giving $a=${3 * n + 9}/3$.`,
      ),
    ];
  },
  A2(n) {
    return [
      q(
        "ALG.LINEAR_EQ_2VAR",
        "Price of one extra unit",
        `In $${n + 2}x+3y=120$, $x$ and $y$ are quantities purchased. If $x$ increases by 3 and the total stays fixed, by how much must $y$ decrease?`,
        n + 2,
        `The first term rises by ${3 * (n + 2)}. Each unit of $y$ contributes 3, so remove ${n + 2} units.`,
        [3 * (n + 2), n + 5, n + 1],
      ),
      q(
        "ALG.LINEAR_EQ_2VAR",
        "Line through intercepts",
        `A line crosses the axes at $(${3 * n},0)$ and $(0,${2 * n})$. What is the value of $y$ on this line when $x=${1.5 * n}$?`,
        n,
        `The input is halfway between 0 and ${3 * n}. On a line, the output is also halfway between ${2 * n} and 0, giving ${n}.`,
      ),
      q(
        "ALG.LINEAR_EQ_2VAR",
        "Translation of a standard-form line",
        `The graph of $2x+5y=${10 * n}$ is translated ${n + 1} units right and 4 units down. Its new equation is $2x+5y=k$. Find $k$.`,
        12 * n - 18,
        `Substitute $x-${n + 1}$ and $y+4$ in the original equation. Thus $k=${10 * n}+${2 * (n + 1)}-20=${12 * n - 18}$.`,
      ),
    ];
  },
  A3(n) {
    return [
      q(
        "FUNC.CONCEPT",
        "Read a function input",
        `A linear function $C$ gives the cost in dollars of printing $p$ posters. Which statement describes $C(${n + 3})=${4 * n + 18}$?`,
        `Printing ${n + 3} posters costs ${4 * n + 18} dollars.`,
        `The input counts posters and the output gives the total cost in dollars.`,
        [
          `Printing ${4 * n + 18} posters costs ${n + 3} dollars.`,
          `Every poster costs ${n + 3} dollars.`,
          `The fixed fee is ${4 * n + 18} dollars.`,
        ],
      ),
      q(
        "FUNC.MULTIPLE_REPRESENTATIONS",
        "Fill a linear table",
        `The table gives values of a linear function. What is $b$? $$\\begin{array}{c|ccc}x&1&4&9\\\\ f(x)&${n + 4}&${4 * n + 4}&b\\end{array}$$`,
        9 * n + 4,
        `The output rises by ${3 * n} in 3 input units. Add $5(${n})$ to ${4 * n + 4} to reach $b=${9 * n + 4}$.`,
        [7 * n, 9 * n, 10 * n + 4],
      ),
      q(
        "FUNC.LINEAR_MODELING",
        "Change the time origin",
        `A tank drains at a constant rate. After ${n} minutes it contains ${6 * n + 30} liters. After ${n + 4} minutes it contains ${6 * n + 18} liters. The tank was 75% full when draining began. What is its full capacity in liters?`,
        12 * n + 40,
        `It loses 12 liters in 4 minutes, or 3 per minute. Add $3(${n})$ to the first reading to recover the initial amount, ${9 * n + 30} liters. Divide by 0.75 to get a capacity of ${12 * n + 40} liters.`,
      ),
    ];
  },
  A4(n) {
    return [
      q(
        "ALG.SYSTEMS_LINEAR",
        "Use symmetry in a system",
        `If $3x+2y=${5 * n}$ and $2x+3y=${5 * n}$, what is $x+y$?`,
        2 * n,
        `Adding the equations gives $5(x+y)=${10 * n}$. Divide by 5 to obtain ${2 * n}.`,
        [n, 5 * n, 10 * n],
      ),
      q(
        "ALG.SYSTEMS_CONTEXT",
        "Count large and small containers",
        `A shipment of ${3 * n + 1} cartons weighs ${17 * n + 9} kilograms. Each small carton weighs 4 kilograms and each large carton weighs 9 kilograms. How many cartons are large?`,
        n + 1,
        `If all weighed 4 kilograms, the shipment would weigh ${12 * n + 4} kilograms. Each large carton adds 5, so divide the excess of ${5 * n + 5} by 5.`,
        [2 * n, n, 3 * n + 1],
      ),
      q(
        "ALG.SYSTEMS_LINEAR",
        "A third line through an intersection",
        `The lines $2x+y=${4 * n + 3}$ and $x-2y=${2 - 2 * (4 * n - 1)}$ meet on $y=kx+1$. What is $k$?`,
        2 * n - 1,
        `Twice the first equation plus the second gives $5x=10$, so $x=2$ and $y=${4 * n - 1}$. Then $k=(y-1)/x=${2 * n - 1}$.`,
      ),
    ];
  },
  A5(n) {
    return [
      q(
        "ALG.LINEAR_INEQUALITIES",
        "Check a boundary point",
        `Which value of $y$ makes $(${n},y)$ a solution to $2x+y<${3 * n + 5}$?`,
        n + 4,
        `Substitution gives $y<${n + 5}$. Only ${n + 4} lies strictly below that boundary.`,
        [n + 5, n + 6, 2 * n + 5],
      ),
      q(
        "ALG.COMPOUND_INEQUALITIES",
        "Temperature tolerance",
        `A sample must stay between ${5 * n} and ${5 * n + 8} degrees, inclusive. Its temperature is $3t+${2 * n - 1}$ degrees after $t$ minutes. What is the earliest whole minute at which it is in range?`,
        n + 1,
        `Subtract ${2 * n - 1} to get $${3 * n + 1}\\le 3t\\le ${3 * n + 9}$. The first whole minute at or above $${3 * n + 1}/3$ is ${n + 1}.`,
        [n, n + 2, n + 3],
      ),
      q(
        "ALG.LINEAR_INEQUALITIES",
        "Two-item minimum and budget",
        `A lab needs at least ${4 * n + 3} samples. Basic samples cost 3 dollars and premium samples cost 8 dollars. With a budget of ${22 * n + 14} dollars, what is the greatest possible number of premium samples?`,
        2 * n + 1,
        `The minimum order costs ${12 * n + 9} dollars if all are basic. Each upgrade costs 5 extra, so the remaining ${10 * n + 5} dollars buy ${2 * n + 1} upgrades. Extra samples would only reduce the upgrade budget.`,
      ),
    ];
  },
  M1(n) {
    return [
      q(
        "ALG.RADICALS",
        "Extract a square factor",
        `If $\\sqrt{${3 * n * n}}=k\\sqrt{3}$, what is the positive value of $k$?`,
        n,
        `The radicand is $3\\cdot ${n * n}$. Its square factor has positive square root ${n}.`,
        [3 * n, 2 * n, 3 * n * n],
      ),
      q(
        "ALG.POLYNOMIAL_OPS",
        "Coefficient after subtracting a product",
        `In the expansion of $(${n}x+3)^2-(${n + 1}x-2)(x+4)$, what is the coefficient of $x$?`,
        2 * n - 2,
        `The square contributes $${6 * n}x$. The second product contributes $(${4 * (n + 1)}-2)x$. Subtracting gives a coefficient of ${2 * n - 2}.`,
        [6 * n, 2 * n + 2, 10 * n + 2],
        "Quadratics",
      ),
      q(
        "FUNC.QUADRATIC_FORMS",
        "Difference between a vertex and an intercept",
        `The expressions $a(x-${n})^2+7$ and $ax^2-bx+${3 * n * n + 7}$ are equivalent for all $x$. What is $b$?`,
        6 * n,
        `Equating constants gives $${n * n}a+7=${3 * n * n + 7}$, so $a=3$. The linear coefficient is $-2(${n})(3)=-${6 * n}$, so $b=${6 * n}$.`,
        [],
        "Quadratics",
      ),
    ];
  },
  M2(n) {
    return [
      q(
        "ALG.ABSOLUTE_VALUE",
        "Distance between solutions",
        `What is the distance on the number line between the two solutions of $|x+${n + 1}|=${2 * n + 1}$?`,
        4 * n + 2,
        `Each solution lies ${2 * n + 1} units from $-${n + 1}$ on a different side. Double that distance to get ${4 * n + 2}.`,
        [2 * n + 1, 4 * n, 2 * n + 2],
      ),
      q(
        "ALG.QUADRATIC_SOLVE",
        "Shifted square with a smaller solution",
        `The equation $(2x-${2 * n + 3})^2=${(4 * n + 1) ** 2}$ has two solutions. What is the smaller one?`,
        1 - n,
        `For the smaller root take $2x-${2 * n + 3}=-${4 * n + 1}$. Thus $2x=${2 - 2 * n}$ and $x=${1 - n}$.`,
        [3 * n + 2, n - 1, -n - 1],
        "Quadratics",
      ),
      q(
        "ALG.QUADRATIC_DISCRIMINANT",
        "First integer with no real solutions",
        `What is the least integer $c$ for which $2x^2-${4 * n}x+c=0$ has no real solutions?`,
        2 * n * n + 1,
        `The discriminant $${16 * n * n}-8c$ must be negative. This requires $c>${2 * n * n}$, making ${2 * n * n + 1} the least integer.`,
        [],
        "Quadratics",
      ),
    ];
  },
  M3(n) {
    return [
      q(
        "FUNC.DOMAIN_RANGE",
        "Endpoint of a radical domain",
        `For $f(x)=\\sqrt{${3 * n + 6}-3x}$, what is the greatest real input in the domain?`,
        n + 2,
        `The radicand must be at least zero. Solve $3x\\le ${3 * n + 6}$ to get $x\\le ${n + 2}$.`,
        [3 * n + 6, -n - 2, n + 3],
      ),
      q(
        "FUNC.EXPONENTIAL_MODELING",
        "Determine a shorter growth period",
        `A culture grows exponentially by a factor of ${(n + 1) ** 2} every 6 hours. If it starts with 200 cells, how many cells does the model predict after 3 hours?`,
        200 * (n + 1),
        `Two equal three-hour periods give the six-hour factor. Its positive square root is ${n + 1}, so the prediction is $200(${n + 1})=${200 * (n + 1)}$.`,
        [200 * (n + 1) ** 2, 100 * (n + 1) ** 2, 200 * n],
      ),
      q(
        "FUNC.QUADRATIC_MODELING",
        "Recover the peak from two times",
        `A model for a ball’s height in meters is $h(t)=at^2+bt+${5 * (2 * n + 1)}$. The ball lands at $t=${2 * n + 1}$ seconds and returns to its starting height at $t=${2 * n}$. What maximum height does the model predict during the flight?`,
        5 * (n + 1) ** 2,
        `The equal heights give axis $t=${n}$. Reflect the landing time across this axis to get the second root $-1$. The initial height gives $h(t)=5(t+1)(${2 * n + 1}-t)$. At the axis the height is ${5 * (n + 1) ** 2} meters.`,
        [],
        "Quadratics",
      ),
    ];
  },
  D1(n) {
    return [
      q(
        "NUM.PROPORTIONS",
        "Map scale in reverse",
        `A map represents ${3 * n} kilometers by 6 centimeters. What distance on the map, in centimeters, represents ${n * (n + 2)} kilometers?`,
        2 * (n + 2),
        `Each ${n} kilometers takes 2 centimeters. The route has ${n + 2} such parts, so its map length is ${2 * (n + 2)} centimeters.`,
        [n + 2, 3 * (n + 2), 6 * (n + 2)],
      ),
      q(
        "NUM.UNITS",
        "Convert a rate per square meter",
        `A coating covers ${n + 2} square meters per liter. How many square centimeters will 250 milliliters cover? Use 1 liter = 1,000 milliliters and 1 meter = 100 centimeters.`,
        2500 * (n + 2),
        `A quarter liter covers ${(n + 2) / 4} square meters. Multiply by $100^2$ to convert to ${2500 * (n + 2)} square centimeters.`,
        [25 * (n + 2), 10000 * (n + 2), 250 * (n + 2)],
      ),
      q(
        "NUM.RATIOS_RATES",
        "Average speed over equal distances",
        `A cyclist travels ${6 * n} kilometers at ${2 * n} kilometers per hour and returns along the same route at ${3 * n} kilometers per hour. What is the average speed for the whole trip, in kilometers per hour, with no stops?`,
        (12 * n) / 5,
        `The outward trip takes 3 hours and the return takes 2. Divide the total distance of ${12 * n} kilometers by 5 hours to get ${(12 * n) / 5}.`,
      ),
    ];
  },
  D2(n) {
    return [
      q(
        "NUM.PERCENT",
        "Percent remaining after use",
        `A project has used ${5 * n}% of its 400 sheets of paper. How many sheets remain?`,
        400 - 20 * n,
        `The project used $400(${5 * n}/100)=${20 * n}$ sheets. Subtract from 400 to get ${400 - 20 * n}.`,
        [10 * n, 400 - 5 * n, 400 + 20 * n],
      ),
      q(
        "NUM.PERCENT",
        "Recover the original price from the increase",
        `A membership fee rose by ${n + 4}% last year. The increase was ${2 * (n + 4)} dollars. What was the fee in dollars immediately after the increase?`,
        200 + 2 * (n + 4),
        `The dollar increase divided by $${n + 4}/100$ gives the original 200 dollars. Add ${2 * (n + 4)} to get ${200 + 2 * (n + 4)} dollars.`,
        [200, 200 - 2 * (n + 4), 200 + n + 4],
      ),
      q(
        "NUM.PERCENT",
        "Change the denominator of a share",
        `Of 200 members, ${10 * n} are seniors. After only seniors join, seniors make up 60% of all members. How many seniors joined?`,
        300 - 25 * n,
        `The number of nonseniors stays at ${200 - 10 * n}. They now account for 40%, so the new total is ${(200 - 10 * n) * 2.5}. Subtract 200 to find ${300 - 25 * n} new seniors.`,
      ),
    ];
  },
  D3(n) {
    return [
      q(
        "STAT.DATA_DISPLAYS",
        "Recover an omitted frequency",
        `A survey records the number of pets in each of ${4 * n + 15} households. What is the missing frequency $k$? $$\\begin{array}{c|ccc}\\text{Pets}&0&1&2\\\\ \\text{Homes}&${n + 3}&k&${2 * n + 4}\\end{array}$$`,
        n + 8,
        `The frequencies must total ${4 * n + 15}. The two given groups account for ${3 * n + 7} households, leaving ${n + 8}.`,
        [n + 7, n + 9, 2 * n + 8],
      ),
      q(
        "STAT.VARIABILITY",
        "Move the two extremes",
        `The data set is $0,${n + 2},${n + 3},${n + 5},${3 * n + 5}$. The smallest value increases by ${n} and the largest decreases by ${n + 1}. By how much does the range decrease?`,
        2 * n + 1,
        `The new extremes are ${n} and ${2 * n + 4}. The range falls from ${3 * n + 5} to ${n + 4}, a decrease of ${2 * n + 1}.`,
        [n, n + 1, 2 * n],
      ),
      q(
        "STAT.CENTER",
        "Correct a transcription error",
        `A list of ${n + 6} values has a reported mean of ${3 * n + 10}. One entry, ${5 * n + 40}, was mistakenly recorded as ${3 * n + 28}. What is the correct mean?`,
        3 * n + 12,
        `The total is too low by ${2 * n + 12}. Dividing this correction by ${n + 6} increases the mean by 2, giving ${3 * n + 12}.`,
      ),
    ];
  },
  D4(n) {
    return [
      q(
        "STAT.SCATTERPLOTS",
        "Direction in paired measurements",
        `The points $(${n},${18 + n})$, $(${n + 1},${15 + n})$, $(${n + 2},${13 + n})$, and $(${n + 3},${9 + n})$ appear on a scatterplot. Which description fits these four points?`,
        `A negative association`,
        `As the first coordinate increases, every second coordinate decreases. The changes vary, so the points need not lie on one line.`,
        [
          "A positive association",
          "A constant second coordinate",
          "A vertical line",
        ],
      ),
      q(
        "STAT.REGRESSION",
        "Interpret a fitted intercept",
        `A fitted model predicts the number of visitors $v$ at an exhibit $t$ hours after opening as $v=${4 * n + 11}+${n + 2}t$. What is the predicted number of visitors at opening?`,
        4 * n + 11,
        `At opening $t=0$, so the time term vanishes and the intercept is ${4 * n + 11}.`,
        [n + 2, 5 * n + 13, 4 * n],
      ),
      q(
        "STAT.REGRESSION",
        "Translate the baseline of a model",
        `A fitted line predicts weekly sales as $s=${n + 3}w+${4 * n + 10}$, where $w$ is weeks since opening. A new variable $u$ counts weeks since the end of week ${n}. What is the intercept when the same line is written in terms of $u$?`,
        (n + 3) * n + 4 * n + 10,
        `At $u=0$, the original time is $w=${n}$. Substitute that value to get $${n + 3}(${n})+${4 * n + 10}=${(n + 3) * n + 4 * n + 10}$.`,
      ),
    ];
  },
  D5(n) {
    return [
      q(
        "STAT.TWO_WAY_TABLES",
        "Joint frequency from a table",
        `One of the 100 students in the table is chosen at random. What is the probability that the student walks and is in grade 11? $$\\begin{array}{c|cc}&\\text{Walk}&\\text{Bus}\\\\11&${n + 9}&${41 - n}\\\\12&${n + 14}&${36 - n}\\end{array}$$`,
        (n + 9) / 100,
        `The intersection of the grade 11 row and the walk column contains ${n + 9} students. Divide by 100 to obtain ${(n + 9) / 100}.`,
        [(n + 9) / 50, 0.5, (n + 14) / 100],
      ),
      q(
        "PROB.COMPOUND",
        "At least one success in two trials",
        `A spinner lands on green with probability $${n}/20$ on each independent spin. What is the probability of at least one green in two spins?`,
        (400 - (20 - n) ** 2) / 400,
        `A single miss has probability $${20 - n}/20$. Subtract the probability of two misses from 1 to get $1-(${20 - n}/20)^2=${400 - (20 - n) ** 2}/400$.`,
      ),
      q(
        "PROB.CONDITIONAL",
        "Recover an overlap from a conditional rate",
        `Of 300 museum visitors, ${10 * n} took a tour and 150 watched a film. Of those who took the tour, 40% watched the film. Of the people who watched the film, what percentage took the tour? Round to the nearest tenth of a percent.`,
        Number((((4 * n) / 150) * 100).toFixed(1)),
        `The overlap is $0.40(${10 * n})=${4 * n}$. Divide by the 150 film viewers and multiply by 100. Rounded to tenths the answer is ${(((4 * n) / 150) * 100).toFixed(1)}%.`,
      ),
    ];
  },
  D6(n) {
    return [
      q(
        "STAT.MARGIN_ERROR",
        "Read an interval midpoint",
        `A poll reports a symmetric interval from ${20 + n}% to ${28 + 3 * n}% around its estimated support. What was the point estimate, in percent?`,
        24 + 2 * n,
        `Average the endpoints to get $(${20 + n}+${28 + 3 * n})/2=${24 + 2 * n}$.`,
        [4 + n, 20 + n, 28 + 3 * n],
      ),
      q(
        "STAT.INFERENCE",
        "Translate uncertainty into a count",
        `A random sample estimates that ${30 + n}% of a town’s ${1000 * n} households recycle paper, with a margin of error of 3 percentage points. How many households correspond to the upper end of that estimate?`,
        10 * n * (33 + n),
        `Add 3 percentage points to get ${33 + n}%. Multiply $${1000 * n}$ by $${33 + n}/100$ to get ${10 * n * (33 + n)} households.`,
        [10 * n * (30 + n), 10 * n * (27 + n), 30 * n],
      ),
      q(
        "STAT.SAMPLING",
        "Account for unequal sampling fractions",
        `A district has 800 students at one school and 200 at another. In random samples of 50 from each school, ${n + 10} students at the larger school and ${n + 20} at the smaller school favor a proposal. Using each school’s sample rate for that school, estimate the percent in favor across the district.`,
        2 * n + 24,
        `The estimated rates are ${2 * n + 20}% and ${2 * n + 40}%. Weight them by 0.8 and 0.2, the schools’ shares of district enrollment. The result is ${2 * n + 24}%.`,
      ),
    ];
  },
  D7(n) {
    const [units, change, outcome] = studies[n - 2];
    return [
      q(
        "STAT.STUDY_DESIGN",
        "Recognize a control group",
        `A researcher randomly divides ${8 * n + 40} ${units} into two equal groups. One group receives an intervention involving ${change}. The other group stays under standard conditions. The researcher compares ${outcome}. Which group is the control?`,
        `The group under standard conditions`,
        `The control supplies a baseline for comparison with the group receiving the change.`,
        [
          "The group receiving the intervention",
          "All participants combined",
          "Only those with the highest outcomes",
        ],
      ),
      q(
        "STAT.STUDY_DESIGN",
        "Identify a threat from missing outcomes",
        `In an experiment on ${change}, researchers randomly assign ${10 * n + 40} ${units} to each group. They lose the final measurements for half the treatment group and none of the comparison group. What most directly threatens the comparison of ${outcome}?`,
        `Those missing from the treatment group may have different outcomes from those who remain.`,
        `The groups began with random assignment, but selective loss of measurements can distort the observed treatment average.`,
        [
          "Random assignment makes comparison impossible.",
          "The groups had equal starting sizes.",
          "The comparison group supplied all its measurements.",
        ],
      ),
      q(
        "STAT.STUDY_DESIGN",
        "Separate two simultaneous changes",
        `Researchers give one randomly selected half of ${12 * n + 60} ${units} both ${change} and extra support from a specialist. The other half receives neither. The first group has higher average ${outcome}. What would best isolate the effect of ${change} alone in a follow-up study?`,
        `Randomize the change while keeping specialist support the same in both groups.`,
        `Both interventions varied together. Holding support fixed while randomizing the change lets the researcher isolate the change’s effect at that support level.`,
        [
          "Repeat the same two interventions together with a larger group.",
          "Compare only the highest outcomes in each group.",
          "Give both groups the change and vary only the support.",
        ],
      ),
    ];
  },
  G1(n) {
    return [
      q(
        "GEO.SURFACE_AREA",
        "Cover an open cube",
        `A cube-shaped container with edge length ${n + 1} centimeters has no lid. Ignoring thickness, what is the total area in square centimeters of its four outer sides and its outer base?`,
        5 * (n + 1) ** 2,
        `Five square faces each have area ${(n + 1) ** 2}. Multiply by 5 to obtain ${5 * (n + 1) ** 2} square centimeters.`,
        [4 * (n + 1) ** 2, 6 * (n + 1) ** 2, 3 * (n + 1) ** 2],
      ),
      q(
        "GEO.MODELING",
        "Mass of a hollow cylinder",
        `A tube is ${n + 1} centimeters long with outer radius 5 centimeters and inner radius 3 centimeters. Its material has density 2 grams per cubic centimeter. If its mass is $k\\pi$ grams, what is $k$?`,
        32 * (n + 1),
        `Subtract the circular areas to obtain $16\\pi$ square centimeters. Multiply by length ${n + 1} and density 2. The mass is $${32 * (n + 1)}\\pi$ grams.`,
        [16 * (n + 1), 8 * (n + 1), 50 * (n + 1)],
      ),
      q(
        "GEO.VOLUME",
        "Water displaced in a cylinder",
        `A cylinder with an inside radius of 4 centimeters contains water. A solid sphere of radius 3 centimeters is fully submerged without spilling water. The final water level is ${n + 5} centimeters above the base. What was the initial water level in centimeters?`,
        n + 5 - 2.25,
        `The displaced volume is $(4/3)\\pi(3^3)=36\\pi$. The base area is $16\\pi$, so the rise is $36/16=2.25$ centimeters. Subtract this rise to get ${n + 5 - 2.25}.`,
      ),
    ];
  },
  G2(n) {
    return [
      q(
        "GEO.POLYGONS",
        "Interior angles of a quadrilateral",
        `A quadrilateral has angles measuring $90^\\circ$, $${80 + n}^\\circ$, $${105 + n}^\\circ$, and $x^\\circ$. What is $x$?`,
        85 - 2 * n,
        `The angles total 360 degrees. Subtract the three given angles, which sum to ${275 + 2 * n}, leaving ${85 - 2 * n} degrees.`,
        [85 + 2 * n, 95 - 2 * n, 180 - 2 * n],
      ),
      q(
        "GEO.TRIANGLES",
        "Triangle inequality with integer lengths",
        `A triangle has side lengths ${n + 2}, ${n + 7}, and $s$. How many integer values of $s$ are possible?`,
        2 * n + 3,
        `The strict triangle inequalities give $5<s<${2 * n + 9}$. The integers run from 6 through ${2 * n + 8}, for ${2 * n + 3} possibilities.`,
        [2 * n + 4, 2 * n + 5, 2 * n + 8],
      ),
      q(
        "GEO.COORDINATE",
        "Recover an endpoint from a partition",
        `Point $P$ lies on segment $AB$ with $AP:PB=2:3$. If $A=(-${n},4)$ and $P=(${n + 2},8)$, what is the horizontal coordinate of $B$?`,
        4 * n + 5,
        `The horizontal change from $A$ to $P$ is ${2 * n + 2}. This is two fifths of the full change, so add $(${2 * n + 2})(5/2)$ to $-${n}$ to get ${4 * n + 5}.`,
      ),
    ];
  },
  G3(n) {
    return [
      q(
        "TRIG.RADIANS",
        "Convert a fraction of a turn",
        `An angle measures $${15 * n}^\\circ$. Its radian measure is $k\\pi/12$. What is $k$?`,
        n,
        `Multiplying the degree measure by $\\pi/180$ gives $${n}\\pi/12$, so $k=${n}$.`,
        [2 * n, 15 * n, n + 12],
      ),
      q(
        "TRIG.RIGHT_TRIANGLE",
        "Recover a leg from cosine",
        `In a right triangle, $\\cos A=12/13$ for an acute angle $A$. If the hypotenuse is ${13 * n}, how long is the side opposite $A$?`,
        5 * n,
        `The adjacent leg is ${12 * n}. The other leg is $\\sqrt{${13 * n}^2-${12 * n}^2}=${5 * n}$ by the Pythagorean theorem.`,
        [12 * n, 13 * n, 7 * n],
      ),
      q(
        "TRIG.SPECIAL_TRIANGLES",
        "Altitude divides an equilateral triangle",
        `An equilateral triangle has perimeter ${6 * n}. A second equilateral triangle has side length equal to the first triangle’s altitude. The second triangle’s area is $k\\sqrt{3}$. What is $k$?`,
        (3 * n * n) / 4,
        `The original side is ${2 * n}, giving altitude $${n}\\sqrt3$. Apply the equilateral area formula $s^2\\sqrt3/4$ to the new side to get $k=${3 * n * n}/4$.`,
      ),
    ];
  },
  G4(n) {
    return [
      q(
        "GEO.CIRCLES",
        "Inscribed angle intercepting an arc",
        `An angle with its vertex on a circle intercepts an arc of measure $${8 * n + 40}^\\circ$. Both sides of the angle are chords. What is the angle measure in degrees?`,
        4 * n + 20,
        `An inscribed angle measures half its intercepted arc. Divide ${8 * n + 40} by 2 to get ${4 * n + 20}.`,
        [8 * n + 40, 2 * n + 10, 4 * n + 40],
      ),
      q(
        "GEO.CIRCLES",
        "Distance from a center to a chord",
        `A circle has radius ${5 * n}. A chord has length ${8 * n}. What is the perpendicular distance from the center to the chord?`,
        3 * n,
        `The perpendicular bisects the chord. Half the chord is ${4 * n}, so the distance is $\\sqrt{${5 * n}^2-${4 * n}^2}=${3 * n}$.`,
        [n, 4 * n, 6 * n],
      ),
      q(
        "GEO.CIRCLE_EQUATIONS",
        "Circle tangent to a horizontal line",
        `A circle centered at $(${n},${2 * n + 3})$ is tangent to the line $y=3$. At $x=${2 * n}$ the circle has two points. If their vertical separation is $k\\sqrt3$, what is $k$?`,
        2 * n,
        `The radius is ${2 * n}. At the given input the horizontal distance from the center is ${n}, so half the vertical separation is $\\sqrt{${2 * n}^2-${n}^2}=${n}\\sqrt3$. Double it to get $k=${2 * n}$.`,
      ),
    ];
  },
};
