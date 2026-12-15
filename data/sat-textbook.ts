import { algebraBasics } from "./sat-textbook-algebra-basics.ts";
import { graphBasics } from "./sat-textbook-graph-basics.ts";
import { mathLanguage } from "./sat-textbook-math-language.ts";
import { calculatorGuides } from "./sat-textbook-desmos.ts";
import { arithmeticLessons } from "./sat-textbook-arithmetic.ts";
import { chapterHref } from "../lib/textbook-path.ts";
import { linearEquations } from "./sat-textbook-illustrated.ts";
import { geometryReadings } from "./sat-textbook-geometry.ts";
import { scatterplotModels, combinedMeans } from "./sat-textbook-analysis.ts";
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
  | "coinEvidence" | "feeGraph" | "unitGrid"
  | "groupedDots" | "spreadDots" | "rankTies" | "boxComparison"
  | "coinPaths" | "ticketFilter" | "rateMatch" | "choiceTree"
  | "sampleFrame" | "cubeLayers" | "outsideAngle" | "circleDistance"
  | "scaleTiles" | "circleSlice" | "segmentMotion"
  | "matchingTriangles" | "hingedSides" | "sideSquares" | "polygonFan"
  | "sameArc" | "cornerCut" | "boxNet" | "coneCompare"
  | "segmentRatio" | "proofMarks" | "tubeSection" | "specialHalves"
  | "signedTurns" | "undoFunction" | "logSteps"
  | "sequenceSteps" | "binomialChoices" | "inverseCircle" | "sineSolutions"
  | "wheelHeight" | "oppositePairs" | "complexTurn" | "motionSteps"
  | "rowElimination" | "conicSigns" | "unitLengths" | "trigCurves"
  | "waveShift" | "circleSquares" | "halfStrip"
  | "stepCount" | "conjugatePair" | "polarTurn" | "vectorRoute"
  | "nearTarget" | "continuityFix" | "secantZoom" | "peakSearch"
  | "signedFlow" | "areaRate" | "factorLimit" | "chainSteps"
  | "commonSlopes" | "bendSigns" | "constantFamily" | "lineDirections"
  | "sharedRegion" | "solutionCount" | "fareClock" | "expressionBoxes"
  | "commonBase" | "growthClock" | "matchCurve"
  | "reciprocalShift" | "targetOutput" | "systemIntersections"
  | "modelErrors" | "distributionViews" | "groupTotals" | "sampleScale" | "conditionalArea"
  | "triangleTests" | "circleTangent"
  | "solveIntersection" | "graphSystem" | "readVertex" | "varyConstant" | "fitModel" | "compareDomains"
  | "factorRows" | "commonGroups" | "fractionGroups" | "squareAndCube"
  | "termParts" | "packTiles" | "groupTokens" | "clearThirds" | "powerSteps"
  | "plotPoints" | "riseAndRunGrid" | "axisScales"
  | "wordGroups" | "boundaryMarks" | "responseBoxes";
export type ConceptQuestion = {
  question: string;
  choices: { text: string; feedback: string; correct?: true }[];
};
type Check = { question: string; solution: string };
type Point = [number, number];
export type CoordinateGrid = {
  points: [Point] | [Point, Point];
  scale?: { xStep: number; yStep: number; yStart?: number };
};
export type PracticeQuestion = { question: string; hint: string; solution: string; graph?: CoordinateGrid } & (
  | { answer: number; choices?: never; satEntry?: true }
  | { answer: string; choices: string[]; satEntry?: never }
);
export type Chapter = {
  drills?: PracticeQuestion[];
  foundationSets?: PracticeQuestion[][];
  slug: string;
  skill?: string;
  practiceTopic?: string;
  skillCode: SkillCode | null;
  leadVideo?: { title: string; url: string };
  reference?: { title: string; url: string };
  supplementaryVideos?: { title: string; url: string }[];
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
      scatterplotModels,
      combinedMeans,
      ...dataLessons,
      ...extraData,
      ...statisticsLessons,
    ],
  },
  {
    code: "GEOMETRY_TRIGONOMETRY", title: "Geometry and Trigonometry", chapters: [
      ...geometryReadings,
      ...geometryLessons,
      ...extraGeometry,
      ...shapeLessons,
    ],
  },
  { code: "DESMOS", title: "Desmos calculator guides", chapters: calculatorGuides },
  { code: "FOUNDATIONS", title: "Math foundations", chapters: [...arithmeticLessons, ...algebraBasics, ...graphBasics, ...mathLanguage, ...foundationReadings, ...numberLessons] },
  { code: "PRECALCULUS", title: "Precalculus extensions", chapters: [...precalcReadings, ...trigLessons, ...precalculusLessons] },
  { code: "CALCULUS", title: "Calculus extensions", chapters: [...calculusReadings, ...derivativeLessons] },
];

export const textbookChapters = textbook.flatMap(({ code, domain = code, title, chapters }) =>
  chapters.map((chapter) => ({
    ...chapter, domain, unit: title,
    practiceTopic: chapter.practiceTopic ?? chapter.skill,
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
