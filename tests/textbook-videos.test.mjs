import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import videoMap from "../data/jaguar_math_skill_youtube_map.json" with { type: "json" };
import skills from "../data/skills.json" with { type: "json" };
import { articleBySkill, textbookChapters } from "../data/sat-textbook.ts";
import { chapterHref, textbookPath } from "../lib/textbook-path.ts";
import { matchesCalculatorAnswer } from "../lib/calculator-answer.ts";
import { youtubeEmbedUrl } from "../lib/youtube-embed.ts";
import { chapterVideos } from "../lib/chapter-videos.ts";
import { geometryBatches } from "../data/sat-expansion/geometry-objectives.mjs";
import { expressionBatches } from "../data/sat-expansion/expression-objectives.mjs";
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
  for (const { collection } of [...algebraBatches(), ...advancedBatches(), ...nonlinearBatches(), ...analysisBatches(), ...geometryBatches(), ...expressionBatches()]) {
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


test("Desmos chapters have timed video segments, four checks and five unscored drills each", () => {
  const guides = textbookChapters.filter(c => c.drills);
  const offsets = [131,837,771,1513,1080,303];
  assert.equal(guides.length,6);
  const topics = new Set();
  for (const [index, guide] of guides.entries()) {
    assert.equal(guide.domain, "DESMOS");
    assert.equal(guide.skillCode, null);
    assert.equal(guide.practiceTopic, undefined);
    assert.equal(guide.lesson.review.length,3);
    assert.equal(guide.drills.length,5);
    assert.equal(guide.drills.filter(d => d.choices).length,2);
    assert.ok(guide.sections.some(s => s.title === "When algebra is faster"));
    const links = chapterVideos(guide);
    assert.ok(links.length >= 2);
    const watch = new URL(links[0].url);
    const embed = new URL(youtubeEmbedUrl(watch.href));
    assert.equal(watch.searchParams.get("t"), offsets[index]+"s");
    assert.equal(embed.searchParams.get("start"), String(offsets[index]));
    assert.equal(embed.pathname, "/embed/"+watch.searchParams.get("v"));
    for (const drill of guide.drills) {
      assert.ok(drill.question && drill.hint && drill.solution);
      topics.add(drill.question);
      if (drill.choices) {
        assert.equal(new Set(drill.choices).size,4);
        assert.equal(drill.choices.filter(s => s === drill.answer).length,1);
      } else {
        assert.ok(matchesCalculatorAnswer(2*drill.answer+"/2",drill.answer));
        assert.ok(!matchesCalculatorAnswer(String(drill.answer+1),drill.answer));
      }
    }
  }
  assert.equal(topics.size,30);
});

test("solve all six groups of calculator drills without reading their keys", () => {
  const answers = [
    [(10+2)/3, "$-4$ and $4$", 0, 2, String((7-1)/0.1)],
    [(8-2)/2, String(3*8/4), 4+7, 0, "The same line"],
    [-Math.sqrt(9), "8", -2, 1, String((3-6)**2)],
    [-3, String(12/4), (5-2)/2, 6, "$a>2$"],
    ["$(3,14)$", (8-4)/2, (9-2*3+1)/2, String(18/6), 1.5*7+4],
    [(2+1)**2-(2**2+1), "$x^2+x-6$", 5, Math.log2(8), "Expand both squares and subtract"],
  ];
  const guides = textbookChapters.filter(c => c.drills);
  assert.deepEqual(guides.map(c => c.drills.map(d => d.answer)),answers);
});

test("calculator answer checking supports equivalent fractions and rejects invalid or rounded values", () => {
  for (const value of ["1.500", ".15", "3/2", "6 / 4", "-3/-2"]) {
    assert.ok(matchesCalculatorAnswer(value, value === ".15" ? 0.15 : 1.5));
  }
  assert.ok(matchesCalculatorAnswer("−6/2",-3));
  assert.ok(matchesCalculatorAnswer("-0",0));
  for (const value of ["", "  ", ".", "-", "0/0", "3/0", "1/2/3", "x", "1e0", "1.50000000000000001"]) {
    assert.ok(!matchesCalculatorAnswer(value,1.5));
  }
  assert.ok(!matchesCalculatorAnswer("",0));
});

test("video timestamps preserve ordinary and autoplay embeds", () => {
  assert.equal(youtubeEmbedUrl("https://youtu.be/abc"),"https://www.youtube-nocookie.com/embed/abc?rel=0");
  assert.equal(youtubeEmbedUrl("https://youtu.be/abc?t=15s",true),"https://www.youtube-nocookie.com/embed/abc?rel=0&start=15&autoplay=1");
  assert.equal(youtubeEmbedUrl("https://www.youtube.com/watch?v=abc&start=5"),"https://www.youtube-nocookie.com/embed/abc?rel=0&start=5");
  assert.doesNotMatch(youtubeEmbedUrl("https://youtu.be/abc?t=-3"),/start=/);
});
