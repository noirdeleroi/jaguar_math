import { chapterHref } from "../lib/textbook-path.ts";
import { linearEquations, rightTriangles } from "./sat-textbook-illustrated.ts";
import { dataReadings } from "./sat-textbook-data.ts";
import { quadraticsChapters } from "./sat-textbook-quadratics.ts";
import { algebraLessons, advancedLessons, dataLessons, geometryLessons } from "./sat-textbook-lessons.ts";
import { foundationReadings, extraAlgebra, extraAdvanced, extraData, extraGeometry } from "./sat-textbook-skill-lessons.ts";
import { precalcReadings, calculusReadings } from "./sat-textbook-extensions.ts";
import { numberLessons, linearLessons, expressionLessons } from "./sat-textbook-number-and-algebra.ts";
import { statisticsLessons, shapeLessons } from "./sat-textbook-geometry-and-data.ts";
import { trigLessons, precalculusLessons, derivativeLessons } from "./sat-textbook-trig-and-calculus.ts";

type SkillCode = keyof typeof import("./jaguar_math_skill_youtube_map.json");
export type WorkedExample = { title?: string; question: string; steps: string[] };
export type Diagram =
  | "balance" | "percentBar" | "rightTriangle"
  | "powerBase" | "hundredthsGrid" | "powersOfTen" | "integerLine" | "fractionStrips" | "decimalTrade"
  | "orderedPair" | "slopeSteps" | "lineIntersection" | "endpoint" | "planCosts"
  | "reverseFormula" | "targetDistance" | "savings" | "intervals" | "tableGraph"
  | "domainRange" | "piecewiseBoundary" | "roundingBounds" | "rootBounds" | "functionMachine"
  | "secantRate" | "compareRates" | "linearPrediction" | "mirrorPoints" | "formFeatures"
  | "factorTiles" | "squareTiles" | "discriminant" | "rootScale" | "lineContacts"
  | "fenceArea" | "distributeArea" | "rootCheck" | "growthPatterns" | "growthPeriods"
  | "allowedInputs" | "factorGroups" | "divisionPieces" | "missingPoint"
  | "likeTerms" | "rootTiles" | "exponentSteps" | "isolateRoot"
  | "polynomialBox" | "remainderTest" | "sharedUnits" | "peakAndZeros"
  | "moveVertex" | "machineOrder" | "crossOrTurn" | "growthBars"
  | "mixRatio" | "equalShares" | "scatterTrend" | "dieCondition"
  | "surveyInterval" | "studyGroups" | "conditionTable" | "signedGap"
  | "normalAreas" | "overlapCount" | "teamPairs" | "prizeShares"
  | "coinEvidence" | "feeGraph" | "unitGrid";
export type ConceptQuestion = {
  question: string;
  choices: { text: string; feedback: string; correct?: true }[];
};
type Check = { question: string; solution: string };
export type Chapter = {
  slug: string;
  skill?: string;
  skillCode: SkillCode | null;
  relatedVideoSkills?: SkillCode[];
  related?: string[];
  title: string;
  intro: string;
  sections: {
    title: string;
    text: string;
    diagram?: Diagram;
    figure?: { src: string; alt: string; caption: string; width: number; height: number };
    table?: { headers: string[]; rows: string[][]; caption: string };
  }[];
  example: WorkedExample;
  moreExamples?: WorkedExample[];
  pitfall: string;
  lesson?: {
    quick: ConceptQuestion;
    review: ConceptQuestion[];
    takeaways: string[];
  };
  check: Check;
  moreChecks?: Check[];
};

type Unit = { code: string; domain?: string; title: string; chapters: Chapter[] };

export const textbook: Unit[] = [
  {
    code: "ALGEBRA", title: "Algebra", chapters: [
      linearEquations,
      ...algebraLessons,
      ...extraAlgebra,
      ...linearLessons,
    ],
  },
  { code: "QUADRATICS", domain: "ADVANCED_MATH", title: "Quadratics", chapters: quadraticsChapters },
  {
    code: "ADVANCED_MATH", title: "Advanced Math", chapters: [
      ...advancedLessons,
      ...extraAdvanced,
      ...expressionLessons,
    ],
  },
  {
    code: "PROBLEM_SOLVING_DATA_ANALYSIS", title: "Problem-Solving and Data Analysis", chapters: [
      ...dataReadings,
      ...dataLessons,
      ...extraData,
      ...statisticsLessons,
    ],
  },
  {
    code: "GEOMETRY_TRIGONOMETRY", title: "Geometry and Trigonometry", chapters: [
      {
        slug: "area-and-volume", skill: "Area and volume", title: "Area and volume",
        skillCode: null,
        relatedVideoSkills: ["GEO.AREA", "GEO.SURFACE_AREA", "GEO.VOLUME", "GEO.MODELING"],
        intro: "Area measures two-dimensional space, and volume measures three-dimensional space. The units give you a quick way to check whether you used the right operation.",
        sections: [
          { title: "Find the perpendicular height", text: String.raw`A triangle has area $bh/2$, where $h$ is perpendicular to the selected base. A prism or cylinder has volume $Bh$, where $B$ is base area. A cone or pyramid has volume $Bh/3$. For composite figures, add pieces that do not overlap, or subtract cutouts from the whole.` },
          { title: "Scale by dimension", text: String.raw`When every length is multiplied by $k$, area is multiplied by $k^2$ and volume by $k^3$. For changes to only one dimension, substitute in the formula directly. Doubling a cylinder’s height alone doubles its volume.` },
        ],
        example: { question: String.raw`A cylinder has radius $4$ cm and height $9$ cm. A similar cylinder has radius $6$ cm. Find the larger volume.`, steps: [String.raw`The smaller volume is $\pi(4^2)(9)=144\pi$ cubic centimeters.`, String.raw`The linear scale factor is $6/4=3/2$.`, String.raw`Multiply by $(3/2)^3=27/8$. The larger volume is $486\pi$ cubic centimeters.`] },
        pitfall: "A slanted side is not the height unless it is perpendicular to the base.",
        check: { question: String.raw`A cone has base area $45$ square meters and height $8$ meters. Find its volume.`, solution: String.raw`Use $Bh/3=45(8)/3=120$ cubic meters.` },
      },
      {
        slug: "lines-angles-and-triangles", skill: "Lines, angles, and triangles", title: "Lines, angles, and triangles",
        skillCode: "GEO.ANGLES_LINES",
        relatedVideoSkills: ["GEO.TRIANGLES"],
        moreExamples: [{ title: "Follow a transversal", question: "A line crosses two parallel lines. Two same-side interior angles measure $(3x+10)$ and $(2x+20)$ degrees. Find both.", steps: ["Same-side interior angles are supplementary. Set $5x+30=180$ to obtain $x=30$.", "Substitution gives 100 and 80 degrees. Their sum checks the straight-angle relationship."] }],
        moreChecks: [{ question: "Two perpendicular lines form a right angle. A ray splits it into angles of 34 degrees and $x$ degrees. Find $x$.", solution: "The pieces total 90 degrees, so $x=90-34=56$." }],
        intro: "Mark equal angles and corresponding sides before writing equations. Many geometry problems turn on one angle relationship or one scale factor.",
        sections: [
          { title: "Use angle relationships", text: String.raw`Vertical angles are equal, and adjacent angles on a straight line add to $180^\circ$. When parallel lines are cut by a transversal, corresponding angles and alternate interior angles are equal. The interior angles of a triangle add to $180^\circ$. An exterior angle equals the sum of the two nonadjacent interior angles.` },
          { title: "Match similar triangles", text: "Two triangles are similar if two corresponding angle pairs are equal. Corresponding sides then share a single scale factor. Use the angle marks or vertex order to match sides, even if a drawing is rotated or reversed." },
        ],
        example: { question: String.raw`Triangles $ABC$ and $PQR$ are similar in that order. If $AB=10$, $PQ=15$, and $QR=21$, find $BC$.`, steps: [String.raw`Match $AB$ with $PQ$ and $BC$ with $QR$.`, String.raw`The factor from $ABC$ to $PQR$ is $15/10=1.5$.`, String.raw`Divide $21$ by $1.5$ to get $BC=14$.`] },
        pitfall: "Keep side ratios in the same direction. If a ratio starts with the smaller triangle, the next ratio should too.",
        check: { question: String.raw`A triangle has an exterior angle of $130^\circ$. One nonadjacent interior angle is $48^\circ$. Find the other.`, solution: String.raw`The two nonadjacent angles sum to $130^\circ$, so the missing angle is $82^\circ$.` },
      },
      rightTriangles,
      {
        slug: "circles", skill: "Circles", title: "Writing and reading circle equations",
        skillCode: "GEO.CIRCLE_EQUATIONS",
        moreChecks: [{ question: "Write the equation of the circle centered at $(-2,5)$ through $(1,9)$.", solution: "The squared radius is $3^2+4^2=25$. The equation is $(x+2)^2+(y-5)^2=25$." }],
        relatedVideoSkills: ["GEO.CIRCLES"],
        intro: "A circle consists of points at a fixed distance from its center. That distance is the radius and appears in both geometric formulas and the coordinate equation.",
        sections: [
          { title: "Connect arcs, sectors, and angles", text: String.raw`Circumference is $2\pi r$ and area is $\pi r^2$. For a central angle of $\theta$ degrees, multiply the full circumference or area by $\theta/360$ to get arc length or sector area, respectively. A tangent line is perpendicular to the radius at the point of tangency.` },
          { title: "Read the equation of a circle", text: String.raw`The equation $(x-h)^2+(y-k)^2=r^2$ gives center $(h,k)$ and radius $r$. If the equation is expanded, group the $x$ and $y$ terms and complete each square, adding the same quantities to both sides.` },
        ],
        example: { question: String.raw`Find the center and radius of $x^2+y^2-6x+4y=12$.`, steps: [String.raw`Add $9$ to complete the $x$ square and $4$ to complete the $y$ square.`, String.raw`The result is $(x-3)^2+(y+2)^2=25$.`, String.raw`The center is $(3,-2)$ and the radius is $5$.`] },
        pitfall: String.raw`The right side in standard form is $r^2$. Take its square root to get the radius.`,
        check: { question: String.raw`Find the length of a $60^\circ$ arc in a circle of radius $9$.`, solution: String.raw`The arc is $1/6$ of the circumference, so the length is $(1/6)(18\pi)=3\pi$.` },
      },
      ...geometryLessons,
      ...extraGeometry,
      ...shapeLessons,
    ],
  },
  { code: "FOUNDATIONS", title: "Math foundations", chapters: [...foundationReadings, ...numberLessons] },
  { code: "PRECALCULUS", title: "Precalculus extensions", chapters: [...precalcReadings, ...trigLessons, ...precalculusLessons] },
  { code: "CALCULUS", title: "Calculus extensions", chapters: [...calculusReadings, ...derivativeLessons] },
];

export const textbookChapters = textbook.flatMap(({ code, domain = code, title, chapters }) =>
  chapters.map((chapter) => ({
    ...chapter, domain, unit: title,
    videoSkills: [
      ...(chapter.skillCode ? [chapter.skillCode] : []),
      ...(chapter.relatedVideoSkills ?? []),
    ],
  })),
);

export const articleBySkill = new Map<string, string>();
for (const { skillCode, slug } of textbookChapters) {
  if (skillCode) articleBySkill.set(skillCode, chapterHref(slug));
}
