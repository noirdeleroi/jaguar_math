// A family identifies one question design across all its numerical variants.
// Explicit membership lets a lesson draw from multiple SAT skills without changing
// the underlying classification used in readiness, custom practice and mocks.
function group(topic: string, chapters: Record<string, string>) {
  return Object.entries(chapters).map(([slug, designs]) =>
    [slug, { topic, families: new Set(designs.split(" ").map(code => "JMSAT-" + code)) }] as const,
  );
}

export const lessonFocus = new Map([
  ...group("Linear equations in one variable", {
    "linear-equations-one-variable": "20261209-A1-1 20261209-A1-3 20261209-A1-5 20261209-A1-6 20261213-A1-3 20261213G-A1-1 20261213G-A1-2 20261215-B3-1 20261215-B3-2 20261215-B5-1 20261215-B5-2",
    "rearranging-formulas": "20261213-A1-2 20261215-F1-4 20261215-F1-5 20261215-F1-6 20261215-F1-7",
    "linear-word-problems": "20261209-A1-2 20261209-A1-4 20261213-A1-1 20261209-A3-3 20261215-E1-2",
  }),
  ...group("Linear functions", {
    "linear-functions": "20261209-A3-1 20261209-A3-2 20261209-A3-3 20261209-A3-4 20261213-A3-1 20261213-A3-2 20261213-A3-3 20261213G-A3-1 20261215-B4-2 20261215-B4-3 20261215-B4-4",
    "matching-tables-and-graphs": "20261213-A3-2 20261215-B4-2 20261215-B4-3 20261213G-A2-1 20261213G-A2-2 20261215-F1-11 20261215-F1-12",
    "average-rate-of-change": "20261209-A3-2 20261213G-A2-1 20261215-B4-5 20261215-F1-13 20261215-F1-14",
    "comparing-functions": "20261215-F1-1 20261215-F1-2 20261215-F1-11 20261215-F1-12 20261215-F1-15",
  }),
  ...group("Systems of two linear equations in two variables", {
    "linear-systems": "20261209-A4-1 20261209-A4-2 20261209-A4-3 20261209-A4-4 20261209-A4-5 20261209-A4-6 20261213-A4-1 20261213-A4-2 20261213G-A4-1 20261213G-A4-2 20261213G-A4-3 20261215-B3-3 20261215-B3-4 20261215-B5-4 20261215-B5-5",
    "comparing-linear-models": "20261209-A1-4 20261213G-A1-2 20261215-F1-1 20261215-F1-2 20261215-F1-3",
  }),
  ...group("Linear inequalities in one or two variables", {
    "linear-inequalities": "20261209-A5-1 20261209-A5-2 20261209-A5-3 20261209-A5-5 20261213-A5-1 20261213-A5-3 20261213G-A5-1 20261213G-A5-2 20261213G-A5-3 20261215-B2-1 20261215-B2-2 20261215-B2-3",
    "absolute-value-distance": "20261213-M2-1 20261213G-M2-2 20261213-A5-2 20261215-F1-8 20261215-F1-9",
    "compound-inequalities": "20261209-A5-4 20261209-A5-6 20261213-A5-2 20261215-F1-9 20261215-F1-10",
  }),
  ...group("Quadratics", {
    "quadratics": "20261209-M3-1 20261209-M3-3 20261213G-M3-1 20261215-V4-3 20261209-M2-1 20261215-B9-1",
    "quadratic-forms": "20261209-M1-2 20261209-M1-3 20261209-M1-5 20261213-M1-3 20261209-M3-1 20261209-M2-1 20261215-E2-5",
    "factoring-quadratics": "20261209-M2-1 20261209-M2-2 20261209-M2-4 20261213G-M1-1 20261213G-M1-2 20261213G-M1-3 20261215-V1-2 20261215-F2-1",
    "completing-the-square": "20261209-M1-3 20261215-E2-5 20261209-M2-2 20261213-M2-2 20261215-F2-2 20261215-F2-3",
    "building-a-quadratic": "20261209-M3-5 20261215-B9-1 20261215-B8-4 20261215-F2-4 20261215-F2-5 20261215-F2-6",
    "lines-and-parabolas": "20261209-M2-5 20261213G-M2-3 20261215-F2-7 20261215-F2-8 20261215-F2-9",
    "quadratic-models": "20261209-M3-6 20261213-M3-3 20261213G-M3-3 20261215-F2-10 20261215-F2-11 20261215-F2-12",
  }),
  ...group("Nonlinear functions", {
    "nonlinear-functions": "20261209-M3-1 20261209-M3-2 20261209-M3-3 20261209-M3-4 20261215-B9-1 20261215-B9-2 20261215-B9-4 20261215-B9-5 20261215-V4-1 20261215-V4-4",
    "function-transformations": "20261209-A3-5 20261215-B10-2 20261215-B10-3 20261215-F2-20 20261215-F2-21",
    "polynomial-graphs": "20261215-V1-5 20261215-B9-3 20261215-B9-5 20261215-F2-22 20261215-F2-23",
    "exponential-versus-linear": "20261209-M3-2 20261213-M3-2 20261215-B9-2 20261215-B13-4 20261215-F2-24 20261215-F2-25",
  }),
  ...group("Equivalent expressions", {
    "powers-and-roots": "20261209-M1-1 20261209-M1-6 20261215-B6-3 20261215-V3-1 20261215-V3-2 20261215-V3-3 20261215-V3-4 20261215-V3-5",
    "polynomial-division": "20261215-V1-1 20261215-V1-3 20261215-V1-4 20261209-M1-4 20261215-F2-13 20261215-F2-14",
    "simplifying-radicals": "20261213-M1-1 20261215-F2-26 20261215-F2-15 20261215-F2-16 20261215-F2-17",
    "polynomial-operations": "20261209-M1-2 20261209-M1-5 20261213-M1-2 20261215-E1-1 20261215-E1-4 20261215-E2-4",
    "rational-expression-operations": "20261209-M1-4 20261215-B10-5 20261215-V2-1 20261215-F2-18 20261215-F2-19",
  }),
  ...group("Ratios, rates, proportional relationships, and units", {
    "ratios-rates-and-units": "20261209-D1-1 20261209-D1-2 20261209-D1-3 20261209-D1-4 20261209-D1-5 20261209-D1-6 20261213-D1-1 20261213-D1-3",
    "proportional-relationships": "20261209-D1-1 20261209-D1-3 20261213-D1-1 20261215-F3-10 20261215-F3-11",
    "unit-conversions": "20261209-D1-2 20261209-D1-4 20261213-D1-2 20261215-B4-5 20261215-F3-12",
  }),
  ...group("One-variable data: Distributions and measures of center and spread", {
    "one-variable-data": "20261209-D3-1 20261209-D3-3 20261209-D3-4 20261209-D3-6 20261213-D3-1 20261213-D3-3 20261215-B14-1 20261215-B15-2 20261215-B15-4",
    "percentiles-and-normal-scores": "20261215-F3-3 20261215-F3-4 20261215-F3-5 20261215-F3-6 20261215-F3-7",
    "reading-data-displays": "20261215-B14-1 20261215-B14-2 20261215-B14-3 20261215-B14-4 20261215-B14-5",
    "measuring-spread": "20261209-D3-2 20261209-D3-5 20261213-D3-2 20261215-B14-2 20261215-B14-4 20261215-B14-5",
    "percentile-rank": "20261215-F3-3 20261215-F3-4 20261215-F3-5 20261215-F3-13 20261215-F3-14",
  }),
  ...group("Two-variable data: Models and scatterplots", {
    "two-variable-data": "20261209-D4-1 20261209-D4-2 20261209-D4-4 20261213-D4-1 20261213-D4-2 20261213G-D4-1 20261215-B13-2 20261215-B13-3",
    "reading-regression-residuals": "20261209-D4-3 20261209-D4-5 20261213G-D4-2 20261213G-D4-3 20261215-B13-5",
  }),
  ...group("Probability and conditional probability", {
    "probability": "20261209-D5-1 20261209-D5-2 20261209-D5-3 20261209-D5-4 20261209-D5-5 20261209-D5-6 20261213-D5-1 20261215-V6-2",
    "two-way-tables": "20261213-D5-1 20261215-B17-4 20261215-F3-15 20261215-F3-1 20261215-F3-2",
    "sets-and-venn-diagrams": "20261209-D5-5 20261213-D5-3 20261215-F3-16 20261215-F3-8 20261215-F3-9",
    "compound-events": "20261209-D5-4 20261209-D5-5 20261209-D5-6 20261213-D5-2 20261215-V6-1 20261215-V6-5",
  }),
  ...group("Area and volume", {
    "area-and-volume": "20261209-G1-1 20261209-G1-2 20261209-G1-3 20261209-G1-4 20261209-G1-6 20261213-G1-3 20261215-F4-1",
    "composite-area": "20261209-G1-1 20261209-G1-3 20261209-G1-6 20261213G-A2-3 20261215-F4-9 20261215-F4-10",
    "surface-area": "20261213-G1-1 20261215-F4-11 20261215-F4-12 20261215-F4-13 20261215-F4-14",
    "volume-of-solids": "20261209-G1-2 20261209-G1-4 20261209-G1-5 20261213-G1-2 20261213-G1-3 20261215-F4-1",
    "geometry-and-density": "20261213-G1-2 20261213-G1-3 20261215-F4-15 20261215-F4-16 20261215-F4-17",
  }),
  ...group("Lines, angles, and triangles", {
    "lines-angles-and-triangles": "20261209-G2-1 20261209-G2-2 20261209-G2-4 20261209-G2-6 20261213-G2-1 20261215-F4-2",
    "similarity-and-scale": "20261209-G2-3 20261209-G2-5 20261209-G1-5 20261215-B18-5 20261215-F4-3 20261215-F4-4",
    "triangle-constraints": "20261209-G2-1 20261209-G2-4 20261213-G2-2 20261215-F4-2 20261215-F4-7",
  }),
  ...group("Circles", {
    "circles": "20261209-G4-2 20261209-G4-4 20261209-G4-5 20261213G-G4-1 20261213-G4-3 20261215-B20-1",
    "radians-and-arcs": "20261209-G4-3 20261209-G4-6 20261213-G3-1 20261215-F4-5 20261215-F4-6",
    "chords-tangents-and-angles": "20261213-G4-1 20261213-G4-2 20261213-G4-3 20261213G-G4-2 20261215-V5-4 20261215-F4-8",
    "degrees-and-radians": "20261213-G3-1 20261215-F4-5 20261215-F4-6 20261215-F4-18 20261215-F4-19",
  }),
]);

// Older session links contain only a session ID. Never guess from one shared skill.
export function chapterForSet(families: Set<string>) {
  if (families.size !== 5) return;
  const matches = [...lessonFocus].filter(([, focus]) =>
    [...families].every(key => focus.families.has(key)),
  );
  if (matches.length === 1) return matches[0][0];
}
