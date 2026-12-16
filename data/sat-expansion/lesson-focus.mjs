// Each numbered design keeps its position within the batch so published item IDs stay stable.
// n = 2, 3, 4 gives three practice variants. No items here use reserved mock suffixes.
const linear = "FUNC.MULTIPLE_REPRESENTATIONS";
const formula = "ALG.REARRANGE_FORMULAS";
const interval = "ALG.COMPOUND_INEQUALITIES";
const rate = "FUNC.RATE_CHANGE";
const systems = "ALG.SYSTEMS_CONTEXT";
const absolute = "ALG.ABSOLUTE_VALUE";

function algebra(n) {
  const a = n + 5;
  return [
    [linear, 2, "Compare starting costs",
      `Plan A costs $C=3h+${a+n}$ dollars for $h$ hours. Plan B charges a constant hourly rate plus a fee. It costs ${n+4} dollars for 1 hour and ${n+8} dollars for 2 hours. How many dollars higher is A's initial fee?`,
      a, `B adds 4 dollars each hour. Subtract 4 from ${n+4} to get its fee of ${n} dollars. A starts at ${a+n}, a difference of ${a} dollars.`, [a+n,n,1]],
    [linear, 3, "Compare rates across two rules",
      `A tank fills according to $A(t)=${n}t+10$ liters. Another tank fills steadily from 8 liters at minute 1 to ${8+2*(a+n)} liters at minute 3. How many more liters per minute does the second tank gain?`,
      a, `The second tank gains ${2*(a+n)} liters in 2 minutes, or ${a+n} per minute. The first gains ${n} per minute. Subtract to get ${a}.`, [a+n,2*(a+n),n]],
    [systems, 3, "Find a whole-number break-even threshold",
      `One gym costs ${2*a} dollars to join plus 3 dollars per visit. Another charges 5 dollars per visit with no fee. What is the least number of visits for which the first gym costs strictly less?`,
      a+1, `The first gym saves 2 dollars per visit after the fee. At $${2*a}/2=${a}$ visits the costs tie. One more visit makes it cheaper.`, [a,a-1,2*a]],
    [formula, 2, "Recover a width from perimeter",
      `A rectangle has perimeter $P=2L+2W$. If $P=${4*a}$ and $L=${a+2}$, what is $W$?`,
      a-2, `Divide both sides by 2 to get $L+W=${2*a}$. Subtract ${a+2} to get $W=${a-2}$.`, [2*a,2*a-4,a]],
    [formula, 3, "Isolate a variable in a rate",
      `A delivery rate is $r=(d-b)/t$ with $t>0$. If $r=${n}$, $t=6$ and $b=4$, what is $d$?`,
      6*n+4, `Multiply by $t$ to get $rt=d-b$. Add $b$ to get $d=rt+b=${6*n}+4=${6*n+4}$.`, [6*n-4,6*n,6*(n+4)]],
    [formula, 3, "Choose an equivalent formula",
      `If $T=${n}(x+y)$, which expression equals $y$?`,
      `$T/${n}-x$`, `Divide by ${n} first to get $T/${n}=x+y$, then subtract $x$.`,
      [`$(T-x)/${n}$`,`$T/${n}+x$`,`$${n}T-x$`]],
    [formula, 4, "Factor before dividing",
      `In $P=ax+bx+${n}$, suppose $a+b$ is nonzero. Which expression equals $x$?`,
      `$(P-${n})/(a+b)$`, `Subtract ${n} and factor to get $P-${n}=x(a+b)$. Divide the whole difference by $a+b$.`,
      [`$(P+${n})/(a+b)$`,`$P-${n}/(a+b)$`,`$(P-${n})/(ab)$`]],
    [absolute, 2, "Locate the left endpoint",
      `A number $x$ satisfies $|x-${a}|=${2*n}$. What is the smaller possible value of $x$?`,
      a-2*n, `The endpoints lie ${2*n} units from ${a}. Move left for the smaller one, $${a}-${2*n}=${a-2*n}$.`, [a+2*n,2*n-a,a]],
    [interval, 2, "Turn a tolerance into bounds",
      `A rod must be within ${n} millimeters of 50 millimeters, including both endpoints. Which inequality describes every allowed length $x$ in millimeters?`,
      `$${50-n}\\le x\\le ${50+n}$`, `Move ${n} units in both directions from 50 and include both limits.`,
      [`$${50-n}<x<${50+n}$`,`$50\\le x\\le ${50+n}$`,`$${50-n}\\le x\\le 50$`]],
    [interval, 3, "Combine strict and inclusive bounds",
      `Which interval describes all $x$ such that $x+2>${n+2}$ and $2x\\le ${2*a}$?`,
      `$(${n},${a}]$`, `Subtract 2 to get $x>${n}$ and divide by 2 to get $x\\le ${a}$. Only the right endpoint belongs.`,
      [`$[${n},${a}]$`,`$[${n},${a})$`,`$(${n},${a})$`]],
    [linear, 2, "Compare a table with an equation",
      `A linear function $f$ takes values 5, ${5+n}, and ${5+2*n} at inputs 0, 1, and 2, respectively. If $g(x)=2x+3$, what is $f(3)-g(3)$?`,
      3*n-4, `The table adds ${n} for each step. Thus $f(3)=${5+3*n}$ and $g(3)=9$. Subtract to get ${3*n-4}.`],
    [linear, 3, "Find the common input",
      `A line through $(0,${2*n})$ and $(1,${2*n+1})$ represents $f$. At what input is $f(x)=g(x)$ if $g(x)=3x$?`,
      n, `The slope is 1 and the intercept is ${2*n}. Solve $x+${2*n}=3x$ by dividing $${2*n}=2x$ by 2.`, [2*n,3*n,-n]],
    [rate, 3, "Read a signed average rate",
      `A linear model gives ${5*a} liters at hour 2 and ${5*a-3*n} liters at hour 5. What is the average rate of change in liters per hour?`,
      -n, `The change is $${5*a-3*n}-${5*a}=-${3*n}$ over 3 hours. Divide by 3 to get $-${n}$.`, [n,-3*n,3*n]],
    ["FUNC.QUADRATIC", 3, "Measure a secant slope",
      `For $f(x)=x^2+1$, what is the average rate of change from $x=${n}$ to $x=${n+2}$?`,
      2*n+2, `The outputs are ${n*n+1} and ${(n+2)**2+1}. Divide their difference, ${4*n+4}, by the input change of 2.`],
    [linear, 3, "Compare outputs after a change",
      `A line $f$ goes through $(0,1)$ and $(2,7)$. Another line has rule $g(x)=x+${n}$. How much greater is $f(5)$ than $g(5)$?`,
      11-n, `The slope of $f$ is $(7-1)/2=3$, so $f(5)=16$. Subtract $g(5)=${5+n}$ to get ${11-n}.`],
  ];
}

const forms = "FUNC.QUADRATIC_FORMS";
const model = "FUNC.QUADRATIC_MODELING";
const meet = "ALG.NONLINEAR_SYSTEMS";
const divide = "ALG.POLYNOMIAL_DIVISION";
const radical = "ALG.RADICALS";
const rational = "ALG.RATIONAL_EXPRESSIONS";
const transform = "FUNC.TRANSFORMATIONS";
const poly = "FUNC.POLYNOMIAL";
const growth = "FUNC.EXPONENTIAL";

function advanced(n) {
  const a = n+5;
  const square = n*n;
  return [
    ["ALG.FACTORING", 2, "Recover a binomial",
      `If $x^2+${n+6}x+${6*n}=(x+6)(x+b)$ for all $x$, what is $b$?`,
      n, `The constants multiply to ${6*n}, so $6b=${6*n}$. Their sum checks the middle coefficient, ${n+6}.`, [-n,6,n+6]],
    [forms, 2, "Fill the missing square",
      `What value of $c$ makes $x^2-${2*a}x+c$ the square of a binomial?`,
      a*a, `Half the middle coefficient is $-${a}$. Square it to get ${a*a}, giving $(x-${a})^2$.`, [a,2*a,4*a*a]],
    [forms, 3, "Complete a square after factoring",
      `If $2x^2-${4*n}x+1=2(x-h)^2+k$ for all $x$, what is $k$?`,
      1-2*square, `Factor out 2 from the first two terms. Inside, $x^2-${2*n}x=(x-${n})^2-${square}$. The outside constant is $1-${2*square}=${1-2*square}$.`],
    [forms, 3, "Fit a scale from the intercept",
      `A quadratic has zeros 1 and ${a} and passes through $(0,${n*a})$. In $f(x)=k(x-1)(x-${a})$, what is $k$?`,
      n, `At zero the factors multiply to ${a}. Divide ${n*a} by ${a} to find $k=${n}$.`, [-n,a,n*a]],
    [forms, 3, "Use symmetry to build a rule",
      `A quadratic has vertex $(${n},-${square})$ and one zero at $${2*n}$. What is its value at $x=${n+1}$?`,
      1-square, `Write $f(x)=a(x-${n})^2-${square}$. The zero gives $${square}a=${square}$, so $a=1$. One unit from the vertex the value is $1-${square}=${1-square}$.`, [-square,-square-1,square-1]],
    [forms, 4, "Recover a missing root",
      `A quadratic $f(x)=2(x-3)(x-r)$ passes through $(1,${4*(a-1)})$. What is $r$?`,
      a, `Substitute the point to get $-4(1-r)=${4*(a-1)}$. Divide by $-4$ and solve $1-r=-${a-1}$.`],
    [meet, 2, "Count intersections with a horizontal line",
      `How many points do $y=(x-${a})^2+${n}$ and $y=${2*n-3}$ have in common?`,
      n-2, `The minimum height is ${n}. The line ${["lies below it, so there are no intersections","touches the vertex once","lies above it, so there are two intersections"][n-2]}.`, [0,1,2,3].filter(x=>x!==n-2)],
    [meet, 3, "Locate the right intersection",
      `The graphs of $y=x^2$ and $y=${n-1}x+${n}$ intersect twice. What is the greater $x$-coordinate?`,
      n, `Equate the outputs and factor to get $(x-${n})(x+1)=0$. The greater root is ${n}.`, [-1,-n,n+1]],
    [meet, 3, "Recover a shared height",
      `At the point where $y=x^2+${n}$ meets $y=${2*n}x-${square-n}$, what is the $y$-coordinate?`,
      square+n, `Equating heights gives $x^2-${2*n}x+${square}=0$, or $(x-${n})^2=0$. Substitute $x=${n}$ into the parabola to get ${square+n}.`],
    [model, 2, "Time of maximum height",
      `A ball's height in meters is $h(t)=${a*a}-(t-${a})^2$ for $0\\le t\\le ${2*a}$. How many seconds after launch is it highest?`,
      a, `The subtracted square is smallest when $t=${a}$. The value ${a*a} measures height in meters.`, [a*a,2*a,0]],
    [model, 3, "Optimize within a restriction",
      `Sales revenue in dollars is $R(x)=x(${2*a}-x)$ when $x$ tickets are sold. Only ${a-2} tickets are available. What is the greatest possible revenue in dollars?`,
      a*a-4, `Write $R(x)=${a*a}-(x-${a})^2$. The closest allowed value to ${a} is ${a-2}, giving $${a*a}-4=${a*a-4}$.`, [a*a,a-2,a*a-1]],
    [model, 4, "Enclose three sides",
      `A straight wall forms one side of a rectangular garden. A gardener uses ${4*a} meters of fence for the other three sides. What width perpendicular to the wall, in meters, maximizes area?`,
      a, `Two widths use $2w$ meters. The area $w(${4*a}-2w)$ has zeros 0 and ${2*a} and opens downward. Their midpoint ${a} gives the best width.`],
    [divide, 2, "Read a coefficient in a quotient",
      `What is the constant term in the quotient when $x^2+${n+1}x+${n}$ is divided by $x+1$?`,
      n, `Factor the dividend as $(x+1)(x+${n})$. The quotient $x+${n}$ has constant term ${n}.`, [0,1,n+1]],
    [divide, 3, "Rebuild a dividend",
      `Dividing $P(x)$ by $x-${n}$ gives quotient $x+5$ and remainder 2. What is $P(0)$?`,
      2-5*n, `Rebuild $P(x)=(x-${n})(x+5)+2$. At zero this gives $-${5*n}+2=${2-5*n}$.`],
    [radical, 2, "Combine like radicals",
      `If $${n}\\sqrt{7}+5\\sqrt{7}=k\\sqrt{7}$, what is $k$?`,
      a, `Both terms count copies of the same root. Add their coefficients, $${n}+5=${a}$.`, [5*n,5-n,5]],
    [radical, 3, "Simplify before subtraction",
      `If $\\sqrt{${2*a*a}}-\\sqrt{8}=b\\sqrt{2}$, what is $b$?`,
      a-2, `The first term is $${a}\\sqrt{2}$ and the second is $2\\sqrt{2}$. Their difference is $${a-2}\\sqrt{2}$.`],
    [radical, 3, "Simplify a radical product",
      `What is $\\sqrt{${3*square}}\\cdot\\sqrt{12}$?`,
      6*n, `Multiply inside one root. The product is $\\sqrt{${36*square}}=${6*n}$.`, [3*n,12*n,36*square]],
    [rational, 2, "Add over the same denominator",
      `For $x>0$, $\\frac{${n}}{x}+\\frac{5}{x}=\\frac{k}{x}$. What is $k$?`,
      a, `Each fraction has the same denominator. Add the numerators to get ${a}.`, [5*n,5-n,n+6]],
    [rational, 3, "Build a common numerator",
      `For all $x>0$, $\\frac{1}{x}+\\frac{${n}}{x+2}=\\frac{ax+b}{x(x+2)}$. What is $a$?`,
      n+1, `Multiply by the common denominator. The numerator becomes $(x+2)+${n}x=${n+1}x+2$.`],
    [transform, 2, "Reflect and stretch a point",
      `If $f(3)=${a}$ and $g(x)=-${n}f(x)$, what is $g(3)$?`,
      -n*a, `The input stays 3. Multiply its output by $-${n}$ to get $-${n*a}$.`, [n*a,-a,a-n]],
    [transform, 3, "Combine horizontal and vertical shifts",
      `If $f(${n})=7$ and $g(x)=f(x-5)+${n}$, what is $g(${a})$?`,
      7+n, `The inner input is $${a}-5=${n}$. Add ${n} to the known output 7.`, [7-n,7,12+n]],
    [poly, 2, "Locate a bounce",
      `At which $x$-coordinate does $y=(x-${a})^2(x+${n})$ touch the axis without crossing it?`,
      a, `The squared factor has even multiplicity. Its sign stays positive on either side of ${a}, while the other factor stays nonzero nearby.`, [-n,n,-a]],
    [poly, 3, "Read the leading term",
      `For $p(x)=-${n}(x-1)^2(x+3)$, what is the coefficient of the term that determines end behavior?`,
      -n, `Multiply the highest powers to get $-${n}x^3$. The coefficient $-${n}$ makes the right end fall.`, [n,3*n,-3*n]],
    [growth, 2, "Continue a constant ratio",
      `An amount grows either linearly or exponentially. At three consecutive hours it equals ${n}, ${3*n}, and ${9*n}. What is the next value?`,
      27*n, `The increases are unequal but the ratio is always 3. Multiply ${9*n} by 3.`, [15*n,12*n,18*n]],
    [growth, 3, "Compare adding with multiplying",
      `Two accounts start at ${n*10} points. One gains ${n*10} points per round. The other doubles each round. After 3 rounds, how many more points does the doubling account have?`,
      40*n, `Adding gives ${40*n} and doubling gives ${80*n}. Their difference is ${40*n} points.`, [30*n,80*n,20*n]],
    [radical, 3, "Remove a square root from the denominator",
      `If $\\frac{${3*n}}{\\sqrt{3}}=k\\sqrt{3}$, what is $k$?`,
      n, `Multiply both parts of the fraction by $\\sqrt{3}$. The denominator becomes 3, so the coefficient is $${3*n}/3=${n}$.`],
  ];
}

const table = "STAT.TWO_WAY_TABLES";
const rank = "STAT.PERCENTILES";
const sets = "STAT.SET_OPERATIONS";
const proportion = "NUM.PROPORTIONS";

function data(n) {
  const a = n+5;
  return [
    [table, 2, "Condition on a row",
      `A survey table lists ${n} walkers and ${10-n} riders in grade 9, and 5 walkers and 15 riders in grade 10. What percent of grade 9 students walk?`,
      10*n, `The grade 9 row totals 10. Divide ${n} by 10 and multiply by 100 to get ${10*n}%.`, [100-10*n,n,50]],
    [table, 3, "Condition on a column",
      `The chess column in a club table lists ${n} beginners and ${20-n} advanced players. The art column lists 10 of each. What percent of chess players are advanced?`,
      100-5*n, `Use only the 20 chess players. Each represents 5% of that column, so ${20-n} represent ${100-5*n}%.`, [5*n,50,20-n]],
    [rank, 2, "Count scores below a cutoff",
      `In a group of 50 students, ${10*n} scored below Mira and nobody tied her. Using the percent strictly below, what is her percentile rank?`,
      20*n, `Each of the 50 students represents 2%. Multiply ${10*n} by 2 to get ${20*n}.`, [10*n,20*n+2,20*n-2]],
    [rank, 2, "Reverse a percentile",
      `A report defines percentile as the percent strictly below a score. In 200 results, how many are below a score at percentile ${10*a}?`,
      20*a, `Multiply $200$ by $${10*a}/100$ to get ${20*a} results.`, [10*a,200-20*a,2*a]],
    [rank, 3, "Include all ties at a boundary",
      `Out of 40 scores, 20 are below 75 and ${2*n} equal 75. Using the percent at or below, what is the percentile rank of 75?`,
      50+5*n, `Count ties too. The count is ${20+2*n}, so the percent is $100(${20+2*n}/40)=${50+5*n}$.`, [50,50-5*n,5*n]],
    [rank, 3, "Use the symmetry of a normal curve",
      `A normal model has mean ${10*a}. It puts ${n}% of scores below ${10*a-20}. What percent lie above ${10*a+20}?`,
      n, `The two cutoffs are each 20 units from the mean. Symmetry gives each tail the same ${n}%.`, [100-n,50-n,2*n]],
    [rank, 3, "Split the area outside the middle",
      `A normal curve has ${100-4*n}% of its area between two cutoffs equally distant from its mean. What percent is below the lower cutoff?`,
      2*n, `The two tails share the remaining ${4*n}% equally. Half is ${2*n}%.`, [4*n,100-2*n,50-2*n]],
    [sets, 2, "Count exactly one activity",
      `Of 40 students, 18 play music, 12 play sports and ${n} do both. How many do exactly one?`,
      30-2*n, `Subtract the overlap from each circle. Add $${18-n}+${12-n}$ to get ${30-2*n}.`, [30,30-n,10+n]],
    [sets, 3, "Count neither activity",
      `Of 50 visitors, 22 toured the gallery, 19 toured the garden and ${a} toured both. How many toured neither?`,
      9+a, `The union contains $22+19-${a}=${41-a}$ people. Subtract from 50 to get ${9+a}.`, [9,41-a,9-a]],
    [proportion, 2, "Extend a proportional table",
      `In a proportional table, 3 passes cost ${3*a} dollars. How many dollars do 7 passes cost?`,
      7*a, `Divide by 3 for the unit price of ${a} dollars. Multiply that by 7.`, [3*a+4,a,10*a]],
    [proportion, 3, "Spot a fixed fee",
      `An order costs ${a} dollars plus 4 dollars per item. For this relationship to be proportional at the same unit rate, how many dollars must be removed from every bill?`,
      a, `A proportional rule gives zero cost for zero items. Remove the fixed ${a} dollars.`, [4,a+4,0]],
    ["NUM.UNITS", 3, "Convert cubic units",
      `A box holds ${n} cubic meters. How many cubic decimeters is this if 1 meter equals 10 decimeters?`,
      1000*n, `Each of three dimensions gains a factor of 10. Multiply ${n} by $10^3$ to get ${1000*n}.`, [10*n,100*n,30*n]],
    [rank, 2, "Read a quartile threshold",
      `A box plot has lower quartile ${10+n}, median ${20+n}, and upper quartile ${30+n}. Which value represents the 75th percentile?`,
      30+n, `The upper quartile marks the 75th percentile, so read ${30+n}.`, [10+n,20+n,20]],
    [rank, 3, "Locate a rank within quartiles",
      `A report gives the 25th, 50th and 75th percentiles as 20, 40 and 60. A score of ${20*n-10} is strictly between which consecutive percentile markers?`,
      `${25*(n-1)}th and ${25*n}th`, `The score lies between ${20*(n-1)} and ${20*n}. These are the ${25*(n-1)}th and ${25*n}th percentile markers.`, [0,1,2,3].filter(i=>i!==n-1).map(i=>`${25*i}th and ${25*(i+1)}th`)],
    [table, 3, "Recover a row total",
      `A two-way table groups tickets by day and ticket type. Of the Saturday tickets, 25% were student tickets. If the Saturday student cell contains ${a}, what is the total of the Saturday row?`,
      4*a, `The cell represents one quarter of its row. Multiply ${a} by 4 to get ${4*a} Saturday tickets.`],
    [sets, 3, "Recover the shared region",
      `A Venn diagram shows that ${40-n} people speak French or Spanish or both. If 18 speak French and 22 speak Spanish, how many speak both?`,
      n, `The two circles count $18+22=40$ memberships. The extra count $40-${40-n}=${n}$ comes from people counted twice.`],
  ];
}

const volume = "GEO.VOLUME";
const triangle = "GEO.TRIANGLES";
const similar = "GEO.SIMILARITY";
const turn = "TRIG.RADIANS";
const area = "GEO.AREA";
const surface = "GEO.SURFACE_AREA";
const density = "GEO.MODELING";

function geometry(n) {
  const a = n+5;
  const square = n*n;
  return [
    [volume, 2, "Find a missing height",
      `A right prism has base area ${a} square inches and volume ${a*n} cubic inches. What is its height in inches?`,
      n, `Each inch of height contributes ${a} cubic inches. Divide ${a*n} by ${a} to get ${n}.`, [a,a*n,a+n]],
    [triangle, 2, "Split equal base angles",
      `In an isosceles triangle the angle between the equal sides measures $${10*n}^\\circ$. How many degrees does each base angle measure?`,
      90-5*n, `Subtract ${10*n} from 180. The remaining ${180-10*n} degrees split equally, giving ${90-5*n}.`, [180-10*n,90-10*n,10*n]],
    [similar, 2, "Scale the area",
      `Two triangles are similar. Every side of the larger is ${n} times its matching smaller side. If the smaller area is 5, what is the larger area?`,
      5*square, `Both the base and height scale by ${n}. Multiply 5 by $${n}^2$ to get ${5*square}.`, [5*n,5*n**3,square]],
    [similar, 3, "Work backward from area",
      `Two similar polygons have areas 10 and ${10*square}. A side of the smaller has length 6. What is its matching length on the larger?`,
      6*n, `The area ratio is ${square}, so the length ratio is its square root, ${n}. Multiply by 6.`, [6*square,n,6+n]],
    [turn, 2, "Convert a fractional turn to degrees",
      `An arc subtends a central angle of $\\pi/${n}$ radians. How many degrees is the angle?`,
      180/n, `A half turn is 180 degrees or $\\pi$ radians. Divide 180 by ${n}.`, [360/n,180*n,90/n]],
    [turn, 3, "Convert degrees before finding length",
      `A circle of radius 6 has an arc with central angle $${30*n}^\\circ$. If the arc length is $k\\pi$, what is $k$?`,
      n, `Multiply ${30*n} by $\\pi/180$ to get $${n}\\pi/6$ radians. Multiplying by 6 gives $${n}\\pi$.`, [2*n,6*n,n/2]],
    [triangle, 3, "Respect a strict lower bound",
      `Two sides of a triangle measure ${a} and 5. What is the smallest possible integer length of the third side?`,
      n+1, `The third length must exceed $${a}-5=${n}$ and be below ${a+5}. The first integer that works is ${n+1}.`, [n,a+5,a+4]],
    ["GEO.CIRCLES", 2, "Match an inscribed and central angle",
      `An inscribed angle of $${10*n}^\\circ$ and a central angle intercept the same minor arc. How many degrees is the central angle?`,
      20*n, `An inscribed angle measures half the intercepted arc. Double ${10*n} to get the central angle of ${20*n} degrees.`, [10*n,5*n,180-10*n]],
    [area, 2, "Remove a corner",
      `A square with side ${a} centimeters has a rectangle measuring 2 by ${n} centimeters cut from one corner. What area remains in square centimeters?`,
      a*a-2*n, `Subtract the cutout from the full square. This gives $${a*a}-${2*n}=${a*a-2*n}$.`, [a*a,a*a+2*n,a*a-n]],
    [area, 3, "Add a triangular extension",
      `A rectangle measures 8 by ${a} meters. A triangle with base 8 meters and height ${n} meters is attached along the 8-meter side without overlap. What is the combined area in square meters?`,
      8*a+4*n, `The rectangle contributes ${8*a} and the triangle adds half of $8(${n})$, or ${4*n}. The total is ${8*a+4*n}.`],
    [surface, 2, "Count faces in a cube net",
      `Six squares form the net of a cube with edge length ${n}. What is the total area of the net?`,
      6*square, `Each face has area ${square}. Six faces have area ${6*square}.`, [square,5*square,7*square]],
    [surface, 3, "Pair opposite faces",
      `A closed rectangular box measures 2 by 5 by ${a} centimeters. What is its surface area in square centimeters?`,
      20+14*a, `The three face areas are 10, ${2*a} and ${5*a}. Double their sum to get ${20+14*a}.`, [10+7*a,10*a,14*a]],
    [surface, 3, "Subtract hidden faces",
      `Two cubes of side ${n} are glued face to face. What is the outer surface area of the resulting solid?`,
      10*square, `Two of the 12 faces are hidden. Multiply 10 exposed faces by the area ${square} of one face.`, [12*square,11*square,8*square]],
    [surface, 3, "Unroll a cylinder label",
      `A label covers the curved side of a cylinder of radius ${n} and height 5 exactly once. Its area is $k\\pi$. What is $k$?`,
      10*n, `Unroll the label into a rectangle of width $${2*n}\\pi$ and height 5. The area is $${10*n}\\pi$.`],
    [density, 2, "Find mass from dimensions",
      `A solid block measures 2 by 3 by ${a} cm. Its density is ${n} grams per cubic centimeter. What is its mass in grams?`,
      6*a*n, `The volume is ${6*a} cubic centimeters. Multiply by ${n} grams per cubic centimeter to get ${6*a*n} grams.`, [6*a,6*a+n,6*n]],
    [density, 2, "Compute density",
      `A cube of edge length ${n} cm has mass ${a*n**3} grams. What is its density in grams per cubic centimeter?`,
      a, `Divide ${a*n**3} grams by the volume of ${n**3} cubic centimeters to get ${a} grams per cubic centimeter.`, [a*n,a*square,n]],
    [density, 3, "Recover thickness from mass",
      `A uniform slab has mass ${12*a*n} grams, base area ${12*a} square centimeters and density 2 grams per cubic centimeter. What is its thickness in centimeters?`,
      n/2, `Divide the mass by 2 for a volume of ${6*a*n} cubic centimeters. Divide by ${12*a} to get ${n/2} centimeters.`],
    [turn, 2, "Keep the sign of a turn",
      `A clockwise rotation has signed measure $-${45*n}^\\circ$. If its radian measure is $k\\pi/4$, what is $k$?`,
      -n, `Every 45 degrees gives $\\pi/4$ radians. Keep the negative sign to get $-${n}\\pi/4$.`, [n,2*n,-2*n]],
    [turn, 3, "Keep a complete revolution",
      `A rotation measures $${360+90*n}^\\circ$. Without removing full turns, its measure is $k\\pi/2$ radians. What is $k$?`,
      4+n, `Each 90 degrees contributes one $\\pi/2$. Divide ${360+90*n} by 90 to get ${4+n}.`, [n,3+n,8+2*n]],
  ];
}

const groups = [
  ["ALGEBRA", "Linear equations in one variable", [formula]],
  ["ALGEBRA", "Linear functions", [linear,rate]],
  ["ALGEBRA", "Linear inequalities in one or two variables", [interval]],
  ["ALGEBRA", "Systems of two linear equations in two variables", [systems]],
  ["ADVANCED_MATH", "Nonlinear equations in one variable and systems of equations in two variables", [absolute,meet]],
  ["ADVANCED_MATH", "Equivalent expressions", [divide,radical,rational,forms,"ALG.FACTORING"]],
  ["ADVANCED_MATH", "Nonlinear functions", [model,transform,poly,growth,"FUNC.QUADRATIC"]],
  ["PROBLEM_SOLVING_DATA_ANALYSIS", "One-variable data: Distributions and measures of center and spread", [rank]],
  ["PROBLEM_SOLVING_DATA_ANALYSIS", "Probability and conditional probability", [table,sets]],
  ["PROBLEM_SOLVING_DATA_ANALYSIS", "Ratios, rates, proportional relationships, and units", [proportion,"NUM.UNITS"]],
  ["GEOMETRY_TRIGONOMETRY", "Area and volume", [volume,area,surface,density]],
  ["GEOMETRY_TRIGONOMETRY", "Lines, angles, and triangles", [triangle,similar]],
  ["GEOMETRY_TRIGONOMETRY", "Circles", [turn,"GEO.CIRCLES"]],
];

export function focusBatches() {
  return [algebra, advanced, data, geometry].map((designs, index) => {
    const code = "F" + (index+1);
    const entries = [2,3,4].flatMap(n => designs(n).map(([skill, level, topic, prompt, answer, explanation, alternatives], j) => {
      const [domain, label] = groups.find(([, , skills]) => skills.includes(skill));
      const choices = alternatives?.map(String);
      const position = (index+j+n)%4;
      choices?.splice(position, 0, String(answer));
      return {
        itemCode: `JMSAT-20261215-${code}-${j+1}-0${n-1}`,
        row: [domain, label, level, [skill,topic,"equation_in_text",prompt,
          choices ? "ABCD"[position] : String(answer),explanation,choices]],
      };
    }));
    return { batchCode: "sat-math-20261215-" + code.toLowerCase(), entries };
  });
}
