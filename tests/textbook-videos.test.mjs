import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import videoMap from "../data/jaguar_math_skill_youtube_map.json" with { type: "json" };
import skills from "../data/skills.json" with { type: "json" };
import { articleBySkill, textbookChapters } from "../data/sat-textbook.ts";
import { chapterHref, textbookPath } from "../lib/textbook-path.ts";
import { chapterVideos } from "../lib/chapter-videos.ts";
import { geometryBatches } from "../data/sat-expansion/geometry-objectives.mjs";
import { analysisBatches } from "../data/sat-expansion/analysis-objectives.mjs";
import { nonlinearBatches } from "../data/sat-expansion/nonlinear-objectives.mjs";
import { advancedBatches } from "../data/sat-expansion/advanced-objectives.mjs";
import { algebraBatches } from "../data/sat-expansion/algebra-objectives.mjs";
import { lineCollection } from "../data/sat-expansion/parallel-lines.mjs";

test("parallel lines have targeted practice and a focused lesson video", () => {
  const chapter = textbookChapters.find(c => c.slug === "parallel-and-perpendicular-lines");
  assert.equal(chapter.skill, lineCollection);
  assert.equal(chapterVideos(chapter)[0].url, "https://www.youtube.com/watch?v=9hryH94KFJA");
  assert.equal(chapter.sections[0].diagram, "lineDirections");
  assert.equal(articleBySkill.get("ALG.LINEAR_EQ_2VAR"), chapterHref("linear-equations-two-variables"));
});

test("each focused SAT expansion has a unique practice link and a focused video", () => {
  for (const { collection } of [...algebraBatches(), ...advancedBatches(), ...nonlinearBatches(), ...analysisBatches(), ...geometryBatches()]) {
    const matches = textbookChapters.filter(c => c.practiceTopic === collection);
    assert.equal(matches.length, 1, collection);
    const [chapter] = matches;
    assert.equal(chapter.lesson.review.length, 3);
    assert.ok(chapterVideos(chapter).length >= 2);
    assert.equal(chapterVideos(chapter)[0].url, chapter.leadVideo.url);
  }
  assert.equal(articleBySkill.get("FUNC.RATIONAL"), chapterHref("rational-functions"));
  assert.equal(articleBySkill.get("ALG.QUADRATIC_DISCRIMINANT"), chapterHref("quadratic-formula"));
  assert.equal(articleBySkill.get("FUNC.EXPONENTIAL_MODELING"), chapterHref("exponential-growth-and-decay"));
  assert.equal(articleBySkill.get("FUNC.LINEAR_MODELING"), chapterHref("building-linear-models"));
});

test("illustrated lessons include worked examples, clear choices and valid math", () => {
  for (const slug of [
    "linear-equations-one-variable", "percentages", "right-triangles-and-trigonometry",
    "signed-arithmetic", "number-forms", "scientific-notation",
    "signed-integers", "fractions-and-mixed-numbers", "decimal-operations",
    "linear-equations-two-variables", "linear-functions", "linear-systems",
    "parallel-and-perpendicular-lines",
    "linear-inequalities", "comparing-linear-models", "rearranging-formulas",
    "absolute-value-distance", "linear-word-problems", "compound-inequalities",
    "matching-tables-and-graphs", "function-inputs", "piecewise-rules",
    "estimation-and-bounds", "classifying-real-numbers", "function-notation",
    "average-rate-of-change", "comparing-functions", "building-linear-models",
    "quadratics", "quadratic-forms", "factoring-quadratics",
    "completing-the-square", "quadratic-formula", "building-a-quadratic",
    "lines-and-parabolas", "quadratic-models", "equivalent-expressions",
    "nonlinear-equations-and-systems", "nonlinear-functions", "exponential-growth-and-decay",
    "rational-and-radical-equations", "powers-and-roots", "polynomial-division",
    "finding-inputs-from-outputs", "rational-functions", "evaluating-expressions", "simplifying-radicals",
    "rational-exponents", "solving-radical-equations", "polynomial-operations",
    "factor-and-remainder-theorems", "rational-expression-operations", "reading-graph-features",
    "function-transformations", "composing-functions",
    "polynomial-graphs", "exponential-versus-linear",
    "ratios-rates-and-units", "one-variable-data", "two-variable-data",
    "probability", "sample-inference", "study-design",
    "two-way-tables", "reading-regression-residuals", "percentiles-and-normal-scores",
    "sets-and-venn-diagrams", "permutations-and-combinations", "expected-value",
    "testing-a-claim", "proportional-relationships", "unit-conversions",
    "reading-data-displays", "measuring-spread", "percentile-rank",
    "choosing-a-scatterplot-model", "weighted-and-combined-means", "comparing-distributions", "compound-events", "conditional-probability",
    "independent-events", "organized-counting", "sampling-and-bias",
    "area-and-volume", "lines-angles-and-triangles", "circles",
    "similarity-and-scale", "radians-and-arcs", "motions-on-the-coordinate-plane",
    "proving-triangle-congruence", "triangle-constraints", "pythagorean-distance",
    "polygon-angle-sums", "chords-tangents-and-angles", "composite-area",
    "surface-area", "volume-of-solids", "partitioning-line-segments",
    "writing-geometry-proofs", "geometry-and-density", "special-right-triangles",
    "degrees-and-radians", "composition-and-inverses", "logarithmic-functions",
    "sequences-and-series", "binomial-coefficients", "unit-circle-and-inverse-trig",
    "trig-identities-and-solutions", "periodic-motion", "non-right-triangles",
    "complex-numbers-in-polar-form", "vectors-and-parametric-paths", "matrix-row-operations",
    "recognizing-conics", "exact-unit-circle-values", "sine-cosine-tangent-graphs",
    "shifting-trig-graphs", "verifying-trig-identities", "geometric-series",
    "recursive-rules", "complex-arithmetic", "polar-coordinates",
    "vector-operations", "approaching-a-limit", "limits-and-continuity",
    "derivatives-and-rates", "derivatives-and-extrema", "integrals-and-accumulation",
    "fundamental-theorem", "evaluating-limits", "product-quotient-chain-rules",
    "derivatives-of-common-functions", "concavity-and-sign-charts", "basic-integration",
  ]) {
    assert.ok(textbookChapters.some(chapter => chapter.slug === slug), slug);
  }
  for (const chapter of textbookChapters) {
    const { lesson, slug } = chapter;
    assert.ok(lesson, `${slug} is missing its interactive lesson`);
    for (const link of chapter.related ?? []) {
      assert.ok(textbookChapters.some(other => other.slug === link), `${slug} links to missing chapter ${link}`);
    }
    assert.ok(chapter.sections.some(section => section.diagram || section.figure), slug);
    assert.ok(chapter.moreExamples?.length && lesson.takeaways.length, slug);
    assert.ok(lesson.review.length >= 3, slug);
    for (const { question, choices } of [lesson.quick, ...lesson.review]) {
      assert.equal(choices.length, 4, question);
      assert.equal(new Set(choices.map(choice => choice.text)).size, choices.length, question);
      assert.equal(choices.filter(choice => choice.correct).length, 1, question);
      assert.ok(choices.every(choice => choice.feedback.trim() && choice.text.trim()), question);
    }
    JSON.stringify(chapter, (_, value) => {
      if (typeof value === "string" && value.includes("$")) {
        const parts = value.split("$");
        assert.equal(parts.length % 2, 1, value);
        for (let i = 1; i < parts.length; i += 2) katex.renderToString(parts[i], { throwOnError: true });
      }
      return value;
    });
  }
});

test("each active Jaguar Math skill has one dedicated article and its own lead video", () => {
  const active = skills.skills.filter(skill => skill.active).map(skill => skill.code);
  const articles = textbookChapters.filter(chapter => chapter.skillCode);
  assert.deepEqual(articles.map(article => article.skillCode).sort(), active.sort());
  for (const article of articles) {
    assert.equal(articleBySkill.get(article.skillCode), chapterHref(article.slug));
    assert.equal(article.videoSkills[0], article.skillCode);
    assert.ok(article.sections.length >= 2 && article.example.steps.length >= 2, article.slug);
    assert.ok(article.check.question && article.check.solution, article.slug);
  }
});

test("each textbook chapter has an address and matched library videos", () => {
  const slugs = new Set();
  const assigned = new Set();
  for (const chapter of textbookChapters) {
    assert.ok(!slugs.has(chapter.slug), `Duplicate chapter URL: ${chapter.slug}`);
    slugs.add(chapter.slug);
    assert.equal(chapterHref(chapter.slug), `${textbookPath}&chapter=${chapter.slug}`);
    assert.ok(chapter.videoSkills.length, `No videos for ${chapter.slug}`);
    for (const skill of chapter.videoSkills) {
      assert.ok(videoMap[skill]?.youtube_video_title, `Missing video for ${skill} in ${chapter.slug}`);
      assigned.add(skill);
    }
  }
  assert.deepEqual([...assigned].sort(), Object.keys(videoMap).sort());
});
