import { question } from "./question.mjs";
import { objectiveBatches } from "./objective-batches.mjs";

const triangles = "Lines, angles, and triangles";
const skills = {
  "GEO.SIMILARITY": triangles,
  "GEO.CONGRUENCE": triangles,
  "GEO.PYTHAGOREAN": triangles,
  "TRIG.RIGHT_TRIANGLE": "Right triangles and trigonometry",
  "GEO.CIRCLES": "Circles",
  "GEO.CIRCLE_EQUATIONS": "Circles",
};

function triangleFacts(n) {
  const proof = "GEO.CONGRUENCE";
  const first = 10*n+5;
  const sideTest = n === 3 ? "SSS" : "SAS";
  const [sides, last] = [
    ["$AB=DE$ and $BC=EF$", "$\\angle B=\\angle E$"],
    ["$AB=DE$ and $AC=DF$", "$BC=EF$"],
    ["$AC=DF$ and $BC=EF$", "$\\angle C=\\angle F$"],
  ][n-2];
  const [pair, side, included] = [
    ["A and B", "$AC=DF$", "AB"],
    ["B and C", "$BC=EF$", "BC"],
    ["A and C", "$AB=DE$", "AC"],
  ][n-2];
  const angleTest = side.startsWith("$"+included) ? "ASA" : "AAS";
  const [run, rise, length] = [[3,4,5],[5,12,13],[8,6,10]][n-2];
  const foot = run+4;
  const ab = 4*n;
  return [
    question("GEO.SIMILARITY", "Decide what two matching angles guarantee",
      `Each of two triangles has a $${first}^\\circ$ angle and a $60^\\circ$ angle. Which statement must be true?`,
      "The triangles are similar.",
      `Two matching angles establish AA similarity. The third angle in each is $${120-first}^\\circ$. Scaling changes lengths, area and perimeter without changing any angle.`,
      ["The triangles are congruent.", "Their perimeters are equal.", "They have equal areas."]),
    question(proof, "Distinguish side and included-angle tests",
      `In triangles ABC and DEF, ${sides}. Also, ${last}. Which congruence test uses exactly these facts?`,
      sideTest,
      sideTest === "SSS" ? "The three equalities match all three side pairs directly."
        : "The given angle is at the shared endpoint of the two named sides in each triangle. That is side-angle-side.",
      [sideTest === "SSS" ? "SAS" : "SSS", "ASA", "AAS"]),
    question(proof, "Locate the side between two angles",
      `In triangles ABC and DEF, the angles at ${pair} equal their corresponding angles under the matching $A\\leftrightarrow D$, $B\\leftrightarrow E$, $C\\leftrightarrow F$. Given ${side}, which test applies directly?`,
      angleTest,
      `The side joining the two named angles is ${included}. The stated side equality ${angleTest === "ASA" ? "uses that side, so the test is ASA" : "uses a different side, so the test is AAS"}.`,
      [angleTest === "ASA" ? "AAS" : "ASA", "SSS", "SAS"]),
    question("GEO.PYTHAGOREAN", "Measure the ambiguity in a side-side-angle construction",
      `Point A is $(0,0)$ and point C is $(${foot},${rise})$. Point B lies on the positive x-axis with $BC=${length}$. What is the difference between the longer and shorter possible lengths of AB?`,
      String(2*run),
      `The vertical distance from C to the axis is $${rise}$. By the Pythagorean theorem, the horizontal distance is $\\sqrt{${length}^2-${rise}^2}=${run}$. Both positions $x=${foot-run}$ and $x=${foot+run}$ are positive. The two bases differ by $${2*run}$.`),
    question(proof, "Force a similarity scale factor of one",
      `Triangles ABC and DEF are similar in that order. If $AB=${ab}$, $BC=${3*n}$ and $AC=${5*n}$, which additional fact would guarantee congruence?`,
      `$EF=${3*n}$`,
      `BC corresponds to EF. Matching their lengths forces the scale factor to equal 1. Each other choice equates two sides in different positions and gives a different scale factor.`,
      [`$DE=${3*n}$`, `$DF=${ab}$`, `$EF=${5*n}$`]),
  ];
}

function complements(n) {
  const trig = "TRIG.RIGHT_TRIANGLE";
  const angle = 10*n+3;
  const other = 90-angle;
  const x = 30-n;
  return [
    question(trig, "Match the sine of an angle to a cosine",
      `Which expression equals $\\sin ${angle}^\\circ$?`,
      `$\\cos ${other}^\\circ$`,
      `The leg opposite the $${angle}^\\circ$ angle is adjacent to the $${other}^\\circ$ angle. Both ratios divide by the hypotenuse.`,
      [`$\\cos ${angle}^\\circ$`, `$\\sin ${other}^\\circ$`, `$\\cos ${other-10}^\\circ$`]),
    question(trig, "Find the other acute angle",
      `One acute angle in a right triangle measures $${n*9}^\\circ$. What is the measure of the other acute angle in degrees?`,
      String(90-9*n),
      `Subtract $${n*9}$ from the $90$ degrees available for the two acute angles. The other angle measures $${90-n*9}^\\circ$.`,
      [String(180-n*9),String(n*9),"90"]),
    "20261213-G3-2", // Use cosine and the hypotenuse to recover the opposite leg.
    question(trig, "Compare complementary ratios across similar triangles",
      `Right triangles ABC and DEF are similar in that order, with right angles at C and F. If $AC=${4*n}$, $BC=${3*n}$, $AB=${5*n}$ and $DE=${5*(n+3)}$, what is $\\sin E$?`,
      "$4/5$",
      `Angle E matches B, so $\\sin E=\\sin B=\\cos A$. The ratio is $AC/AB=${4*n}/${5*n}=4/5$. Using triangle DEF would scale both lengths equally.`,
      ["$3/5$","$3/4$",`$${4*n}/${5*(n+3)}$`]),
    question(trig, "Solve an acute cofunction equation",
      `Both angles are acute. If $\\sin((2x+${n})^\\circ)=\\cos((x+${2*n})^\\circ)$, what is $x$?`,
      String(x),
      `The angles are complementary, so $3x+${3*n}=90$. Divide by 3 and subtract ${n} to get $x=${x}$. The angles are $${2*x+n}^\\circ$ and $${x+2*n}^\\circ$, both acute.`),
  ];
}

function tangents(n) {
  const circle = "GEO.CIRCLE_EQUATIONS";
  const h = n+1;
  const v = n+2;
  const c = 2*v;
  return [
    question(circle, "Calculate a radius slope from the center",
      `A circle has center $(${n},1)$. The point $(${n+2},${h+1})$ lies on it. What is the slope of the radius to this point?`,
      `$${h}/2$`,
      `Subtract center coordinates from point coordinates. The rise is $${h+1}-1=${h}$ and the run is $${n+2}-${n}=2$. Divide rise by run.`,
      [`$2/${h}$`, `$-2/${h}$`, `$-${h}/2$`]),
    question(circle, "Identify a vertical tangent at the right edge",
      `Which line is tangent at the rightmost point of $(x-${n})^2+(y+1)^2=${v*v}$?`,
      `$x=${n+v}$`,
      `The radius is $${v}$. Move right from the center $(${n},-1)$ to $(${n+v},-1)$. A horizontal radius gives a vertical tangent with that fixed x-coordinate.`,
      [`$x=${n-v}$`, "$y=-1$", `$x=${n}$`]),
    question("GEO.CIRCLES", "Write a tangent through a point of contact",
      `At $(${n},${h})$ on the circle $x^2+y^2=${n*n+h*h}$, which equation describes the tangent line?`,
      `$y-${h}=-\\frac{${n}}{${h}}(x-${n})$`,
      `The radius from the origin has slope $${h}/${n}$. The tangent has slope $-${n}/${h}$ and passes through $(${n},${h})$. Use both facts in point-slope form.`,
      [`$y-${h}=\\frac{${h}}{${n}}(x-${n})$`, `$y-${h}=\\frac{${n}}{${h}}(x-${n})$`, `$y+${h}=-\\frac{${n}}{${h}}(x-${n})$`]),
    question("GEO.CIRCLES", "Find the perpendicular distance to a sloping tangent",
      `A circle with center $(0,0)$ is tangent to the line $y=-x+${c}$. What is the radius of the circle?`,
      `$${v}\\sqrt{2}$`,
      `The radius lies along $y=x$ because it is perpendicular to the tangent. The two lines meet at $(${v},${v})$. The distance to the origin is $\\sqrt{${v}^2+${v}^2}=${v}\\sqrt{2}$.`,
      [String(v),String(c),`$${c}\\sqrt{2}$`]),
    "20261213-G4-3", // Infer the radius from a tangent before measuring a chord.
  ];
}

export function geometryBatches() {
  return objectiveBatches("GEOMETRY_TRIGONOMETRY", skills, [
    ["B18", "Which triangle facts are sufficient?", triangleFacts],
    ["B19", "Complementary angles and trig ratios", complements],
    ["B20", "Tangents in the coordinate plane", tangents],
  ]);
}
