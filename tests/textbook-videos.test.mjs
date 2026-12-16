import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import videoMap from "../data/jaguar_math_skill_youtube_map.json" with { type: "json" };
import skills from "../data/skills.json" with { type: "json" };
import { articleBySkill, textbookChapters } from "../data/sat-textbook.ts";
import { chapterHref, textbookPath } from "../lib/textbook-path.ts";
import { diagnostic, earnedCredit, lessonProgress, lessonTotal, recommendations, steps, validDiagnostic } from "../lib/foundations.ts";

test("the first missing check stays findable even when all three practice sets are complete", () => {
  const earned = new Set(Array.from({ length: 15 }, (_, i) => i + 4));
  assert.deepEqual(lessonProgress(earned), { checks: 0, practice: 15, nextCheck: 0 });
  earned.add(2).add(0).add(3);
  assert.deepEqual(lessonProgress(earned), { checks: 3, practice: 15, nextCheck: 1 });
  earned.add(1);
  assert.deepEqual(lessonProgress(earned), { checks: 4, practice: 15, nextCheck: -1 });
});

test("Foundations orders every lesson after its prerequisites and targets diagnostic gaps", () => {
  const foundations = textbookChapters.filter(c => c.foundationSets);
  const seen = new Set();
  for (const [slug, ...before] of steps) {
    assert.ok(!seen.has(slug));
    assert.ok(before.every(prerequisite => seen.has(prerequisite)), slug);
    seen.add(slug);
  }
  assert.deepEqual(seen, new Set(foundations.map(c => c.slug)));
  assert.deepEqual(diagnostic.map(q => q.choices[q.key]),
    ["−3", "$3/4$", "0.3 m", "35", "$4b+6$", "$2x+6$", "2", "3"]);
  const correct = diagnostic.map(q => q.key).join("");
  assert.ok(validDiagnostic(correct));
  for (const value of ["", correct.slice(1), correct+"0", "00004000", null, [correct]]) {
    assert.equal(validDiagnostic(value), false);
  }
  const progress = { diagnostic: "", lessons: {} };
  assert.equal(recommendations(progress).next, steps[0][0]);
  const all = Object.fromEntries(Array.from({length: lessonTotal}, (_,i) => [i, "1"]));
  for (const [i, q] of diagnostic.entries()) {
    assert.ok(seen.has(q.slug));
    assert.equal(new Set(q.choices).size, 4);
    progress.diagnostic = diagnostic.map((item,j) => i === j ? (item.key+1)%4 : item.key).join("");
    assert.deepEqual(recommendations(progress).priority, [q.slug]);
    assert.equal(recommendations(progress).next, q.slug);
    assert.deepEqual(recommendations({ ...progress, lessons: { [q.slug]: all } }).priority, []);
  }
  progress.diagnostic = correct;
  progress.lessons["reading-graph-scales"] = { 4: "1" };
  assert.equal(recommendations(progress).next, "reading-graph-scales");
  progress.lessons = Object.fromEntries([...seen].map(slug => [slug, all]));
  assert.deepEqual(recommendations(progress), { next: undefined, priority: [], complete: 26 });
});

test("saved Foundations credit validates all 494 slots and rejects wrong answers", () => {
  let count = 0;
  for (const c of textbookChapters.filter(c => c.foundationSets)) {
    for (const [i,q] of [c.lesson.quick,...c.lesson.review].entries()) {
      q.choices.forEach((choice,j) => assert.equal(earnedCredit(c,i,String(j)), !!choice.correct));
      count++;
    }
    for (const [i,q] of c.foundationSets.flat().entries()) {
      const answer = q.satEntry && String(q.answer).length > 6
        ? new Map([[2/3,"2/3"],[-1/3,"-1/3"],[1/6,"1/6"]]).get(q.answer)
        : String(q.answer);
      assert.ok(earnedCredit(c,i+4,answer), c.slug + " " + i);
      assert.equal(earnedCredit(c,i+4,q.choices?.find(value => value !== q.answer) ?? "99999999999"),false);
      count++;
    }
    for (const slot of [-1, 19, 1.1, "0"]) assert.equal(earnedCredit(c,slot,"0"),false);
  }
  assert.equal(count,494);
  assert.equal(earnedCredit(textbookChapters.find(c => c.practiceTopic),0,"1"),false);
});
import { checkSatEntry, entryLimit } from "../lib/sat-answer-entry.ts";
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
    assert.ok(chapterVideos(chapter).length, `No videos for ${chapter.slug}`);
    for (const skill of chapter.videoSkills) {
      assert.ok(videoMap[skill]?.youtube_video_title, `Missing video for ${skill} in ${chapter.slug}`);
      assigned.add(skill);
    }
  }
  assert.deepEqual([...assigned].sort(), Object.keys(videoMap).sort());
});


test("arithmetic foundations have three separate five-question sets with checked solutions", () => {
  const topics = ["factors-and-multiples", "gcf-and-lcm", "simplifying-fractions", "perfect-squares-and-cubes"];
  const videos = ["N_S_wrN8ue8", "zvaxUJOv6jM", "R-FXE3g8GpU", "Sjpkp8-0t1s"];
  const checkKeys = ["CBDA", "BCAD", "DACB", "ADBC"];
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const lcm = (a,b) => a*b/gcd(a,b);
  const numbers = text => text.match(/\d+/g).map(Number);
  const seen = new Set();
  for (const [topic,slug] of topics.entries()) {
    const chapter = textbookChapters.find(c => c.slug === slug);
    assert.equal(chapter.domain, "FOUNDATIONS");
    assert.equal(chapter.practiceTopic, undefined);
    assert.equal(chapter.drills, undefined);
    assert.equal(chapterVideos(chapter)[0].url, "https://www.youtube.com/watch?v=" + videos[topic]);
    assert.ok(chapterVideos(chapter).length >= 2);
    const checks = [chapter.lesson.quick, ...chapter.lesson.review];
    assert.equal(checks.map(q => "ABCD"[q.choices.findIndex(c => c.correct)]).join(""), checkKeys[topic]);
    assert.equal(chapter.foundationSets.length, 3);
    for (const set of chapter.foundationSets) {
      assert.equal(set.length, 5);
      assert.equal(set.filter(q => q.choices).length, 3);
      for (const [design,q] of set.entries()) {
        assert.ok(q.hint && q.solution);
        const id = JSON.stringify([q.question, q.choices?.toSorted()]);
        assert.ok(!seen.has(id), q.question);
        seen.add(id);
        if (q.choices) assert.equal(new Set(q.choices).size, 4);
        else assert.ok(matchesCalculatorAnswer(2*q.answer+"/2",q.answer));
        const [a,b,c] = q.question.match(/\d+/g)?.map(Number) ?? [];
        const valid = (q.choices ?? [q.answer]).filter(option => {
          const v = Number(option);
          const [x,y] = numbers(String(option));
          switch (topic*5+design) {
            case 0: return a%v === 0;
            case 1: return v > b && v-a <= b && v%a === 0;
            case 2: return v>1 && Array.from({length:v-2},(_,j) => j+2).every(k => v%k !== 0);
            case 3: return v*12 === a;
            case 4: return option === "$"+b+"s="+a+"$";
            case 5: return v === gcd(a,b);
            case 6: return v === lcm(a,b);
            case 7: return v === gcd(a,b);
            case 8: return v === lcm(a,b);
            case 9: return v === lcm(b,numbers(q.question)[3]);
            case 10: return x*b === y*a && gcd(x,y) === 1;
            case 11: return v*b === a*c;
            case 12: return gcd(x,y) === 1;
            case 13: return x*(c+numbers(q.question)[3]) === y*(a+b);
            case 14: return v === (a+b)/gcd(a+b,b);
            case 15: return Number.isInteger(Math.sqrt(v));
            case 16: return a**b === v;
            case 17: return v*v === a;
            case 18: return x*x<a && a<y*y && y-x === 1;
            case 19: return v**3 === a;
            default: throw Error(q.question);
          }
        });
        assert.deepEqual(valid, [q.answer], q.question);
      }
    }
  }
  assert.equal(seen.size,60);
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

test("algebra basics have four checks and three mixed practice sets with independent keys", () => {
  const topics = ["variables-and-terms","distributive-property","combining-like-terms","equations-with-fractions","zero-and-negative-exponents"];
  const videos = ["ZXTZY-SzIK8","Jkb1-ekHTg4","CLWpkv6ccpA","K3mwDRYrVW0","9gFJyIrzDMc"];
  const checkKeys = ["BCDA","CADB","DBAC","ACBD","BDAC"];
  const answers = [
    [["$w$", -7, "$4a, 2b, -9$", 19, "A fixed fee"],
      ["$-4$", -1, "3", 10, "It loses 3 liters each minute"],
      ["$2q+6$", -8, "$5ab$", -7, "$6b+4$"]],
    [["$5x+15$", -12, "$-m-7$", 5, "$4p+8$"],
      ["$8a-10$", -12, "$-2x+16$", 5, "Replace 2 on the right with 12"],
      ["$3x+6y-3$", -5, "$12-2a$", -3, "$5x-10$"]],
    [["$-3r$", 5, "$6m+5$", 5, "$5x$"],
      ["$2ba$", -5, "$-2y-5$", -7, "$4x^2+2x$"],
      ["$2p^2, -p^2$", -2, "$a+4b$", -5, "0"]],
    [["10", 24, "$x+6=15$", 14, "3"],
      ["12", 15, "$a-1=6$", 12, "$-2$"],
      ["24", 12, "$3m-6=2m$", 15, "$-1$"]],
    [["1", 1/8, "$1/x^4$", -2, "$-2^{-2}$"],
      ["1", 1/100, "$4/a^2$", -3, "$0^{-2}$"],
      ["9", 9/4, "$1/(9t^2)$", -4, "$(-2)^{-3}$"]],
  ];
  const prompts = new Set();
  for (const [i,slug] of topics.entries()) {
    const chapter = textbookChapters.find(c => c.slug === slug);
    assert.equal(chapter.domain, "FOUNDATIONS");
    assert.equal(chapter.practiceTopic, undefined);
    assert.equal(chapterVideos(chapter).length, 2);
    assert.equal(chapterVideos(chapter)[0].url, "https://www.youtube.com/watch?v=" + videos[i]);
    const checks = [chapter.lesson.quick, ...chapter.lesson.review];
    assert.equal(checks.map(q => "ABCD"[q.choices.findIndex(c => c.correct)]).join(""), checkKeys[i]);
    assert.deepEqual(chapter.foundationSets.map(set => set.map(q => q.answer)), answers[i], slug);
    for (const q of chapter.foundationSets.flat()) {
      assert.ok(q.hint.trim() && q.solution.trim(), q.question);
      assert.ok(!prompts.has(q.question), q.question);
      prompts.add(q.question);
      if (typeof q.answer === "string") {
        assert.equal(q.choices.length, 4);
        assert.equal(new Set(q.choices).size, 4);
        assert.ok(q.choices.includes(q.answer));
      } else {
        assert.equal(q.choices, undefined);
        assert.ok(matchesCalculatorAnswer(800*q.answer + "/800", q.answer));
        assert.ok(!matchesCalculatorAnswer(String(q.answer+1), q.answer));
      }
    }
  }
  assert.equal(prompts.size, 75);
});

test("graph foundations cover signed points, slope and independent axis scales", () => {
  const topics = ["plotting-points","understanding-slope","reading-graph-scales"];
  const videos = ["pl9nSVzRWvA","EgPpaT8Tb5I","dNb7lMBKYuU"];
  const keys = ["CBAD","BDCA","DACB"];
  const diagrams = ["plotPoints", "riseAndRunGrid", "axisScales"];
  const answers = [
    [["$(-2,3)$", -2, "III", 2, "$(0,-4)$"],
      ["Right 1, down 3", -4, "II", -4, "$(0,0)$"],
      ["$(3,2)$", 3, "Quadrant IV", 2, "$(-5,0)$"]],
    [["$1/2$", 3, "Its slope is zero", 4, "$1/4$ meter"],
      ["Rise −5, run 4", -1/2, "The run is zero", 4, "−2 liters per minute"],
      ["$(2-(-2))/(2-(-1))$", -2, "$(-3,4),(2,4)$", 2, "3"]],
    [["$(8,15)$", 5, "70", 10, "5 liters per minute"],
      ["$(15,4)$", 4, "15", -6, "$-5/2$"],
      ["6 km after 2 hours", 2.5, "94", 12, "$2/5$"]],
  ];
  const prompts = new Set();
  for (const [i,slug] of topics.entries()) {
    const chapter = textbookChapters.find(c => c.slug === slug);
    assert.equal(chapter.domain, "FOUNDATIONS");
    assert.equal(chapter.practiceTopic, undefined);
    assert.equal(chapterVideos(chapter).length, 2);
    assert.equal(chapterVideos(chapter)[0].url, "https://www.youtube.com/watch?v=" + videos[i]);
    const checks = [chapter.lesson.quick, ...chapter.lesson.review];
    assert.equal(chapter.sections[0].diagram, diagrams[i]);
    assert.equal(textbookChapters.filter(c => c.sections.some(s => s.diagram === diagrams[i])).length, 1);
    assert.equal(checks.map(q => "ABCD"[q.choices.findIndex(c => c.correct)]).join(""), keys[i]);
    assert.deepEqual(chapter.foundationSets.map(set => set.map(q => q.answer)), answers[i], slug);
    for (const set of chapter.foundationSets) {
      assert.equal(set.filter(q => q.graph).length, i === 2 ? 4 : 3);
      for (const q of set) {
        assert.ok(q.hint.trim() && q.solution.trim(), q.question);
        assert.ok(!prompts.has(q.question), q.question);
        prompts.add(q.question);
        if (typeof q.answer === "string") {
          assert.equal(q.choices.length, 4);
          assert.equal(new Set(q.choices).size, 4);
          assert.ok(q.choices.includes(q.answer));
        } else {
          assert.equal(q.choices, undefined);
          assert.ok(matchesCalculatorAnswer(2*q.answer + "/2", q.answer));
        }
        if (!q.graph) continue;
        const { points, scale } = q.graph;
        assert.equal(Boolean(scale), i === 2);
        if (points.length === 2) assert.notDeepEqual(points[0], points[1]);
        for (const [x,y] of points) {
          const col = scale ? x/scale.xStep : x+4;
          const row = scale ? (y-(scale.yStart ?? 0))/scale.yStep : y+3;
          assert.ok(Number.isInteger(col) && col>=0 && col<=(scale ? 6 : 8), q.question);
          assert.ok(Number.isInteger(row) && row>=0 && row<=(scale ? 4 : 6), q.question);
        }
      }
    }
  }
  assert.equal(prompts.size, 45);
});

test("math language foundations include 12 checks and 45 unique practice prompts", () => {
  const topics = ["translating-words-into-math","reading-math-notation","sat-answer-entry"];
  const keys = ["BDAC","CADB","DCBA"];
  const videos = ["IEKU6tubTEw","0hgrUP0qwSw","wUVxI6Lw7KI"];
  const diagrams = ["wordGroups", "boundaryMarks", "responseBoxes"];
  const answers = [
    [["$p-7$",15,"$20+3m$",28,"$a\\ge12$"],
      ["$18-k$",11,"$5(k+2)$",15,"$w<8$"],
      ["$24/n$",20,"$d/3$",4,"$b+3\\le10$"]],
    [["$y\\ge9$",6,"$-3$",7,"$(x+6)/3$"],
      ["$x<4$",-2,"Filled circle at 5, arrow left",5,"$2/3\\approx0.67$"],
      ["$\\ne$",4,"$2<x<6$",5,"$\\sqrt{36}=6$"]],
    [["9/2",3.5,"2450",2/3,"13"],
      ["-7/4",-1/3,"8",15,"-4"],
      ["0.625",-2.25,"-0.667",1/6,"150"]],
  ];
  const seen = new Set();
  for (const [i,slug] of topics.entries()) {
    const chapter = textbookChapters.find(c => c.slug === slug);
    assert.equal(chapter.domain, "FOUNDATIONS");
    assert.equal(chapter.practiceTopic, undefined);
    assert.equal(chapterVideos(chapter).length, 2);
    assert.equal(chapterVideos(chapter)[0].url, "https://www.youtube.com/watch?v=" + videos[i]);
    const checks = [chapter.lesson.quick, ...chapter.lesson.review];
    assert.equal(checks.map(q => "ABCD"[q.choices.findIndex(c => c.correct)]).join(""), keys[i]);
    assert.equal(chapter.sections[0].diagram, diagrams[i]);
    assert.equal(textbookChapters.filter(c => c.sections.some(s => s.diagram === diagrams[i])).length, 1);
    assert.deepEqual(chapter.foundationSets.map(set => set.map(q => q.answer)), answers[i], slug);
    for (const q of chapter.foundationSets.flat()) {
      assert.ok(q.hint.trim() && q.solution.trim());
      assert.ok(!seen.has(q.question), q.question);
      seen.add(q.question);
      assert.equal(Boolean(q.satEntry), i === 2 && typeof q.answer === "number");
      if (q.choices) {
        assert.equal(q.choices.length, 4);
        assert.equal(new Set(q.choices).size, 4);
        assert.ok(q.choices.includes(q.answer));
      } else if (!q.satEntry) {
        assert.ok(matchesCalculatorAnswer(2*q.answer + "/2",q.answer));
      }
    }
  }
  assert.equal(seen.size,45);
});

test("SAT entry drills distinguish exact values, full-length decimal approximations and format errors", () => {
  // College Board Bluebook test directions, p. 7, plus examples from each set.
  for (const [answer, good, bad] of [
    [3.5, ["3.5","3.50","7/2","14/4"], ["31/2","3 1/2","3.5000","3,5","7/0"]],
    [2/3, ["2/3","4/6",".6666",".6667","0.666","0.667"], [".66",".67","0.66","0.67",".666","0.6667",".6668","-.6667"]],
    [-1/3, ["-1/3","-.3333","-0.333","−1/3"], ["-.33","-0.33","-0.3333","-.3334",".3333","1/-3"]],
    [15, ["15","15.0","30/2"], ["15%","0.15","1,5","15 m","015.00","15+0"]],
    [-2.25, ["-2.25","-9/4","-2.250"], ["-2 1/4","-2.2500","2.25"]],
    [1/6, ["1/6","0.166","0.167",".1666",".1667"], [".17","0.16","0.168","1 / 6"]],
  ]) {
    for (const value of good) assert.ok(checkSatEntry(value,answer).correct,value);
    for (const value of [...bad,"","1/0","3//4","--1","0/0"]) assert.ok(!checkSatEntry(value,answer).correct,value);
  }
  assert.match(checkSatEntry(".67",2/3).message,/more digits/);
  assert.match(checkSatEntry("125/200",0.625).message,/too long/);
  assert.ok(matchesCalculatorAnswer("125/200",0.625));
  assert.ok(!matchesCalculatorAnswer("0.667",2/3));
  assert.equal(entryLimit("−"),6);
  assert.equal(entryLimit(""),5);
});

test("Foundations has 26 complete lessons, 104 checks and 390 distinct practice questions", () => {
  const chapters = textbookChapters.filter(c => c.domain === "FOUNDATIONS");
  assert.equal(chapters.length,26);
  const items = new Set();
  for (const chapter of chapters) {
    const { slug, sections, lesson, foundationSets } = chapter;
    assert.equal(chapter.practiceTopic,undefined,slug);
    assert.ok(sections.some(s => s.diagram),slug);
    assert.ok(chapterVideos(chapter).length >= 2,slug);
    const examples = [chapter.example, ...chapter.moreExamples];
    assert.ok(examples.length >= 2, slug);
    assert.equal(new Set(examples.map(example => example.question)).size, examples.length, slug);
    for (const example of examples) {
      assert.ok(example.question.trim() && example.steps.length >= 2 && example.steps.every(s => s.trim()), slug);
    }
    assert.ok(chapter.pitfall.trim() && chapter.check.question.trim() && chapter.check.solution.trim(), slug);
    assert.equal(lesson.review.length,3,slug);
    assert.equal(foundationSets.length,3,slug);
    for (const set of foundationSets) {
      assert.equal(set.length,5,slug);
      assert.equal(set.filter(q => q.choices).length,3,slug);
      for (const q of set) {
        const id = JSON.stringify([q.question,q.choices?.toSorted()]);
        assert.ok(!items.has(id),q.question);
        items.add(id);
        assert.ok(q.question.trim() && q.hint.trim() && q.solution.trim(),slug);
        if (q.choices) {
          assert.equal(q.choices.length,4,q.question);
          assert.equal(new Set(q.choices).size,4,q.question);
          assert.ok(q.choices.includes(q.answer),q.question);
          const slot = 4 + foundationSets.flat().indexOf(q);
          for (const answer of q.choices) assert.equal(earnedCredit(chapter, slot, answer), answer === q.answer, q.question);
        } else {
          assert.ok(Number.isFinite(q.answer),q.question);
        }
      }
    }
  }
  assert.equal(items.size,390);
});

test("original Foundations lessons keep their checks and have three independently keyed practice sets", () => {
  // Each row gives the original check key and the three sets in question order.
  const keys = [
    ["signed-arithmetic", "CBAD", ["B",15,"D",3,"A"], ["C",13,"D",4,"C"], ["A",7,"B",2,"A"]],
    ["number-forms", "DACB", ["C",7/8,"D",24,"B"], ["B",35,"D",25,"C"], ["A",13/20,"A",1/4,"D"]],
    ["scientific-notation", "BDAC", ["B",-3,"C",6000,"B"], ["A",6300,"C",200,"D"], ["D",-2,"A",12,"C"]],
    ["function-inputs", "CADB", ["B",2,"A",7,"C"], ["B",7,"D",9,"C"], ["A",0,"B",4,"D"]],
    ["piecewise-rules", "DBAC", ["A",8,"C",13,"B"], ["D",-5,"B",12,"C"], ["A",8,"A",13,"D"]],
    ["signed-integers", "ACDB", ["B",3,"C",-6,"C"], ["A",-8,"D",-7,"B"], ["D",-5,"A",-9,"C"]],
    ["fractions-and-mixed-numbers", "BDCA", ["B",11/4,"A",6,"D"], ["C",4,"B",7,"D"], ["B",34,"A",6,"C"]],
    ["decimal-operations", "CBAD", ["D",4.76,"C",9,"B"], ["A",2.34,"A",10,"D"], ["B",1.925,"C",0.3,"A"]],
    ["estimation-and-bounds", "ACDB", ["C",38.8,"B",48,"D"], ["A",7600,"C",36,"B"], ["A",0.09,"D",36,"B"]],
    ["classifying-real-numbers", "BDCA", ["A",5,"C",3,"D"], ["C",9,"A",-11,"B"], ["B",6,"D",3/4,"A"]],
    ["function-notation", "BDAC", ["C",17,"C",6,"B"], ["D",10,"A",4,"D"], ["B",2,"A",2,"C"]],
  ];
  for (const [slug,checkKey,...sets] of keys) {
    const chapter = textbookChapters.find(c => c.slug === slug);
    const { quick,review } = chapter.lesson;
    assert.equal([quick,...review].map(q => "ABCD"[q.choices.findIndex(c => c.correct)]).join(""),checkKey,slug);
    for (const [s,set] of chapter.foundationSets.entries()) {
      for (const [i,q] of set.entries()) {
        const key = sets[s][i];
        assert.ok(!q.satEntry,q.question);
        if (typeof key === "string") {
          assert.equal(q.answer,q.choices["ABCD".indexOf(key)],q.question);
        } else {
          assert.equal(q.answer,key,q.question);
          assert.ok(matchesCalculatorAnswer(Math.round(key*1000)+"/1000",q.answer),q.question);
          assert.ok(!matchesCalculatorAnswer(String(key+1),q.answer),q.question);
        }
      }
    }
  }
});
