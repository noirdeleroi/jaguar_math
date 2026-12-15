# SAT Math coverage after Batch 8

This report preserves the Batch 8 snapshot. The [subsequent practice update](sat-practice-coverage.md) added 90 questions and raised the six thinly covered skills to six designs each.

The published bank has **2,346 questions in 353 families**. All 66 active app skills mapped directly to SAT Math have a primary question, up from 52 at the start. All 19 reporting categories appeared in each of the 2,000 full mocks simulated with the new planner. A primary tag establishes that a question exists. It says little about the breadth of practice or a student's readiness.

## What changed for students

The two existing expression lessons now start separate practice sets. [Evaluating expressions](https://jaguar-math.vercel.app/student/study?view=learn&chapter=evaluating-expressions) covers collecting terms, translating a fee, substitution, subtraction and symmetric quantities. [Equivalent expressions](https://jaguar-math.vercel.app/student/study?view=learn&chapter=equivalent-expressions) covers common factors, percentage multipliers, repeated groups, coefficient matching and completing the square. Each has a new lead video and five designs with three versions apiece. The importer inserted 30 items and inserted zero on replay. Existing IDs and primary tags were preserved.

A [full Jaguar mock](https://jaguar-math.vercel.app/student/study?view=test) now uses 33 multiple-choice and 11 typed responses. Each module takes 35 minutes. The first has five typed responses and the second has six on either route. A mini mock has three and a standalone module has five. The planner selects one reserved variant per family, prefers unseen items, prioritizes uncovered categories and orders the questions by estimated difficulty. It can reuse past items to preserve route difficulty. A shortage of distinct reserved questions for the required domain and format prevents the test from starting.

College Board describes [approximately 75% multiple choice](https://satsuite.collegeboard.org/sat/whats-on-the-test/math/student-produced) and [domain ranges](https://satsuite.collegeboard.org/sat/whats-on-the-test/math/overview). We chose 15 Algebra, 15 Advanced Math, 7 Problem-Solving and Data Analysis and 7 Geometry and Trigonometry questions for a 44-item practice form. These fixed targets are local design decisions. The [official specifications](https://satsuite.collegeboard.org/k12-educators/about/alignment/math) include two unscored pretest questions per module. Jaguar gives feedback on all 44 and reports raw practice accuracy. The routing threshold and levels 2, 3 and 4 are local estimates and cannot produce an official SAT score.

## Before and after

Each snapshot used 200 deterministic shuffles for each of five histories. Each shuffle generated a shared first module and both possible continuations. This gives 1,000 forms per route per snapshot. The first two snapshots replay the planner at commit `26dad09`. The original bank excludes the December 15 additions. The second uses the 2,316 items published immediately before Batch 8. The original planning estimates of 18.85 and 29.21 typed questions used a different sample. The table shows the repeatable replay.

| Bank and route | Typed answers, mean (range) | Forms repeating a design | Forms covering all 19 | Mean second-module level |
|---|---:|---:|---:|---:|
| Original · standard | 19.00 (12–26) | 540 | 0 | 2.27 |
| Original · challenge | 29.37 (24–37) | 362 | 0 | 3.64 |
| Before Batch 8 · standard | 11.30 (0–20) | 64 | 0 | 2.27 |
| Before Batch 8 · challenge | 20.16 (10–30) | 100 | 0 | 3.64 |
| After Batch 8 · standard | 11.00 (11–11) | 0 | 1000 | 2.45 |
| After Batch 8 · challenge | 11.00 (11–11) | 0 | 1000 | 3.53 |

The earlier split was 16, 16, 6 and 6. With only six data analysis questions it could never sample all seven categories in that domain. The updated planner has 494 reserved questions from 293 designs. A family is a published design identifier with its two-digit variant removed. Two similar skills or similar-looking questions can still occur in different families.

| Prior exposure | Mean previously attempted items on standard | Mean previously attempted items on challenge |
|---|---:|---:|
| New student | 0 | 0 |
| 100 regular items | 0 | 0 |
| 88 reserved items | 0 | 0 |
| 80% of reserved items | 0.05 | 3.61 |
| All reserved items | 44 | 44 |

In the last row every candidate has been seen on an earlier occasion. Within each test there are still 44 distinct designs. The histories are synthetic, with one fixed exposure set per scenario. Results describe selection behavior and do not measure student performance.

## All 19 categories

Each pair under **items** or **families** shows the original count and the final count. The mock columns count forms containing the category out of 1,000 standard and 1,000 challenge forms, in that order. The reserved column counts current designs available for mocks.

| Category | Items | Families | Reserved | Before Batch 8, S / C | After, S / C |
|---|---:|---:|---:|---:|---:|
| Linear equations in one variable | 124 → 136 | 16 → 20 | 16 | 997 / 983 | 1000 / 1000 |
| Linear equations in two variables | 123 → 135 | 15 → 19 | 16 | 993 / 964 | 1000 / 1000 |
| Linear functions | 123 → 135 | 15 → 19 | 16 | 980 / 992 | 1000 / 1000 |
| Systems of two linear equations in two variables | 123 → 135 | 15 → 19 | 16 | 974 / 992 | 1000 / 1000 |
| Linear inequalities in one or two variables | 123 → 132 | 15 → 18 | 15 | 975 / 969 | 1000 / 1000 |
| Equivalent expressions | 123 → 156 | 15 → 26 | 23 | 851 / 924 | 1000 / 1000 |
| Nonlinear equations in one variable and systems of equations in two variables | 123 → 165 | 15 → 29 | 26 | 1000 / 1000 | 1000 / 1000 |
| Nonlinear functions | 123 → 174 | 15 → 32 | 29 | 1000 / 1000 | 1000 / 1000 |
| Ratios, rates, proportional relationships, and units | 93 → 93 | 12 → 12 | 9 | 421 / 446 | 1000 / 1000 |
| Percentages | 93 → 93 | 12 → 12 | 9 | 435 / 435 | 1000 / 1000 |
| One-variable data: Distributions and measures of center and spread | 94 → 118 | 13 → 21 | 17 | 789 / 700 | 1000 / 1000 |
| Two-variable data: Models and scatterplots | 123 → 135 | 15 → 19 | 16 | 763 / 808 | 1000 / 1000 |
| Probability and conditional probability | 93 → 102 | 12 → 15 | 12 | 570 / 674 | 1000 / 1000 |
| Inference from sample statistics and margin of error | 93 → 102 | 12 → 15 | 12 | 578 / 706 | 1000 / 1000 |
| Evaluating statistical claims: Observational studies and experiments | 93 → 93 | 12 → 12 | 9 | 443 / 426 | 1000 / 1000 |
| Area and volume | 93 → 93 | 12 → 12 | 9 | 540 / 607 | 1000 / 1000 |
| Lines, angles, and triangles | 93 → 108 | 12 → 17 | 14 | 877 / 897 | 1000 / 1000 |
| Right triangles and trigonometry | 93 → 105 | 12 → 16 | 13 | 865 / 913 | 1000 / 1000 |
| Circles | 124 → 136 | 16 → 20 | 16 | 912 / 856 | 1000 / 1000 |

## The 14 original primary-tag gaps

All 14 now have new questions. No previous items were relabeled. Six tags have just one design each. Those are the first candidates for more varied problems. In the mock pool only one high-difficulty multiple-choice geometry family was available, so students who take multiple harder mocks may recognize that design.

| Primary tag | Items | Designs | Added practice |
|---|---:|---:|---|
| ALG.EQUIVALENT_EXPRESSIONS | 15 | 5 | Equivalent forms, shared factors and structure |
| ALG.EXPRESSIONS | 15 | 5 | Simplification and evaluation, including negative inputs |
| ALG.POLYNOMIAL_ZEROS | 3 | 1 | Zeros of factored polynomials |
| ALG.RATIONAL_EQUATIONS | 3 | 1 | Excluded values when solving |
| ALG.RATIONAL_EXPONENTS | 3 | 1 | Rational powers in base conversion |
| FUNC.EXPONENTIAL | 6 | 2 | Exponential graphs and finding inputs |
| FUNC.GRAPH_FEATURES | 3 | 1 | Features of a graph |
| FUNC.LOGARITHMIC | 12 | 4 | Exponential equations with a common base. Logarithm laws remain enrichment. |
| FUNC.POLYNOMIAL | 6 | 2 | Polynomial graphs and inputs |
| FUNC.RATIONAL | 12 | 4 | Domain, holes, asymptotes and graph matching |
| FUNC.TRANSFORMATIONS | 6 | 2 | Shifts and reflections |
| GEO.PYTHAGOREAN | 3 | 1 | Recover a base using a right triangle in the SSA construction |
| PROB.INDEPENDENCE | 3 | 1 | Decide independence using probabilities |
| STAT.DISTRIBUTIONS | 9 | 3 | Compare shape, center and spread |

## Lesson inventory

The 20 planned math objectives, six guides and two additional focused lessons have 81 worked examples and 112 visible checks in total. Counts include preexisting material. Each math collection has five designs in two practice sets and one reserved set. Each set includes four multiple-choice and one typed item, with two introductory, two standard and one challenging question. Each calculator guide has five unscored drills with two multiple-choice and three typed answers. The first video link in each row is the lead. Supplementary videos follow in player order.

| Lesson | Examples | Checks | Video links |
|---|---:|---:|---|
| [Parallel and perpendicular lines](https://jaguar-math.vercel.app/student/study?view=learn&chapter=parallel-and-perpendicular-lines) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=9hryH94KFJA) · [Extra 1](https://www.youtube.com/watch?v=nN9XCLVFgQE) |
| [Systems of inequalities](https://jaguar-math.vercel.app/student/study?view=learn&chapter=systems-of-inequalities) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=YjT3QYfoy4Q) · [Extra 1](https://www.youtube.com/watch?v=DrZJKdXlZ3I) |
| [Unknown coefficients and solution counts](https://jaguar-math.vercel.app/student/study?view=learn&chapter=unknown-coefficients-and-solution-counts) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=D6pR9h5xDFw) · [Extra 1](https://www.youtube.com/watch?v=9itGIP8gns4) · [Extra 2](https://www.youtube.com/watch?v=0BsoWvWXOMM) |
| [Building a linear model from measurements](https://jaguar-math.vercel.app/student/study?view=learn&chapter=building-linear-models) | 3 | 4 | [Lead](https://www.youtube.com/watch?v=vWREa4y_4OU) · [Extra 1](https://www.youtube.com/watch?v=04LMpJ4umIE) |
| [Solving for a whole expression](https://jaguar-math.vercel.app/student/study?view=learn&chapter=solving-for-a-whole-expression) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=ITDUYm-8PR4) · [Extra 1](https://www.youtube.com/watch?v=0BsoWvWXOMM) · [Extra 2](https://www.youtube.com/watch?v=9itGIP8gns4) |
| [Exponential equations with a common base](https://jaguar-math.vercel.app/student/study?view=learn&chapter=exponential-equations-common-base) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=etl9KKf6se0) · [Extra 1](https://www.youtube.com/watch?v=fYI4uDrbEW0) · [Extra 2](https://www.youtube.com/watch?v=L5HUNxlnGKc) |
| [Exponential growth, decay, and time units](https://jaguar-math.vercel.app/student/study?view=learn&chapter=exponential-growth-and-decay) | 3 | 4 | [Lead](https://www.youtube.com/watch?v=SM6XZj5dPQQ) · [Extra 1](https://www.youtube.com/watch?v=e5nwJKUc3bA) · [Extra 2](https://www.youtube.com/watch?v=DASfP8KAyvs) |
| [The quadratic formula and discriminant](https://jaguar-math.vercel.app/student/study?view=learn&chapter=quadratic-formula) | 5 | 4 | [Lead](https://www.youtube.com/watch?v=NeLsDUFgN4A) · [Extra 1](https://www.youtube.com/watch?v=6fU9ZgwbU74) |
| [Matching nonlinear graphs, equations and tables](https://jaguar-math.vercel.app/student/study?view=learn&chapter=matching-nonlinear-graphs) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=EwEbZI57P1o) · [Extra 1](https://www.youtube.com/watch?v=EjsQWKq-dGQ) · [Extra 2](https://www.youtube.com/watch?v=a5x4lwnvHM0) · [Extra 3](https://www.youtube.com/watch?v=XE-Z2-F3oWw) |
| [Rational functions, holes, and asymptotes](https://jaguar-math.vercel.app/student/study?view=learn&chapter=rational-functions) | 3 | 4 | [Lead](https://www.youtube.com/watch?v=tPbEARadcmE) · [Extra 1](https://www.youtube.com/watch?v=XE-Z2-F3oWw) · [Extra 2](https://www.youtube.com/watch?v=p-JyTt0L-Tk) |
| [Finding inputs from outputs](https://jaguar-math.vercel.app/student/study?view=learn&chapter=finding-inputs-from-outputs) | 3 | 4 | [Lead](https://www.youtube.com/watch?v=oNiMN3E9Q8E) · [Extra 1](https://www.youtube.com/watch?v=DrEXTC6mIO8) · [Extra 2](https://www.youtube.com/watch?v=UKkOAbz0UPE) |
| [Nonlinear equations and systems](https://jaguar-math.vercel.app/student/study?view=learn&chapter=nonlinear-equations-and-systems) | 5 | 4 | [Lead](https://www.youtube.com/watch?v=JPdLEaxlnZQ) · [Extra 1](https://www.youtube.com/watch?v=hrhQCsCR6_U) · [Extra 2](https://www.youtube.com/watch?v=g3rzuggIgIw) |
| [Choosing a model for a scatterplot](https://jaguar-math.vercel.app/student/study?view=learn&chapter=choosing-a-scatterplot-model) | 3 | 4 | [Lead](https://www.youtube.com/watch?v=x08fgxixyCY) · [Extra 1](https://www.youtube.com/watch?v=sHbX58y5D4U) · [Extra 2](https://www.youtube.com/watch?v=VqD-nf1YUks) |
| [Comparing shape, center, spread, and outliers](https://jaguar-math.vercel.app/student/study?view=learn&chapter=comparing-distributions) | 4 | 4 | [Lead](https://www.youtube.com/watch?v=Bxa0ooW-F2Q) · [Extra 1](https://www.youtube.com/watch?v=XZo4xyJXCak) |
| [Weighted and combined means](https://jaguar-math.vercel.app/student/study?view=learn&chapter=weighted-and-combined-means) | 3 | 4 | [Lead](https://www.youtube.com/watch?v=06uvz4uWoDI) · [Extra 1](https://www.youtube.com/watch?v=A1mQ9kD-i9I) · [Extra 2](https://www.youtube.com/watch?v=XZo4xyJXCak) |
| [Samples, inference, and margin of error](https://jaguar-math.vercel.app/student/study?view=learn&chapter=sample-inference) | 4 | 4 | [Lead](https://www.youtube.com/watch?v=SpCYrTAzhjc) · [Extra 1](https://www.youtube.com/watch?v=MUD390jtgQs) · [Extra 2](https://www.youtube.com/watch?v=PdXDLNNXPik) |
| [Choosing the denominator in conditional probability](https://jaguar-math.vercel.app/student/study?view=learn&chapter=conditional-probability) | 4 | 4 | [Lead](https://www.youtube.com/watch?v=-TXCZb00xbA) · [Extra 1](https://www.youtube.com/watch?v=sqDVrXq_eh0) |
| [Triangle congruence and polygon proofs](https://jaguar-math.vercel.app/student/study?view=learn&chapter=proving-triangle-congruence) | 4 | 4 | [Lead](https://www.youtube.com/watch?v=aqpQkVytdEQ) · [Extra 1](https://www.youtube.com/watch?v=jWHOF6cFbpw) · [Extra 2](https://www.youtube.com/watch?v=E_-3ulbtcLk) · [Extra 3](https://www.youtube.com/watch?v=zQ6Y0fismDg) |
| [Right triangles and trigonometry](https://jaguar-math.vercel.app/student/study?view=learn&chapter=right-triangles-and-trigonometry) | 5 | 4 | [Lead](https://www.youtube.com/watch?v=zA1CwXUKZl0) · [Extra 1](https://www.youtube.com/watch?v=PUB0TaZ7bhA) · [Extra 2](https://www.youtube.com/watch?v=pbf4lcJhIfI) · [Extra 3](https://www.youtube.com/watch?v=p70UBGCHZrQ) |
| [Tangents in the coordinate plane](https://jaguar-math.vercel.app/student/study?view=learn&chapter=tangents-in-the-coordinate-plane) | 4 | 4 | [Lead](https://www.youtube.com/watch?v=NHrb8N9oAUY) · [Extra 1](https://www.youtube.com/watch?v=nd46bA9DKE0) · [Extra 2](https://www.youtube.com/watch?v=u_39J-syjB0) · [Extra 3](https://www.youtube.com/watch?v=nN9XCLVFgQE) |
| [Solve equations by intersection](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-equations-by-intersection) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=ILPzAy56PIQ&t=131s) · [Extra 1](https://www.youtube.com/watch?v=0BsoWvWXOMM) · [Extra 2](https://www.youtube.com/watch?v=iI5WPrd8uc0) |
| [Solve systems on a graph](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-systems) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=3l2hgANLQV8&t=837s) · [Extra 1](https://www.youtube.com/watch?v=9itGIP8gns4) · [Extra 2](https://www.youtube.com/watch?v=nN9XCLVFgQE) |
| [Find roots and vertices](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-roots-and-vertices) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=3l2hgANLQV8&t=771s) · [Extra 1](https://www.youtube.com/watch?v=UKkOAbz0UPE) · [Extra 2](https://www.youtube.com/watch?v=vG4h6Bb2Sm0) |
| [Use sliders for unknown constants](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-sliders) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=3l2hgANLQV8&t=1513s) · [Extra 1](https://www.youtube.com/watch?v=Tmdrjs9xufc) · [Extra 2](https://www.youtube.com/watch?v=6fU9ZgwbU74) |
| [Use tables and regression](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-tables-and-regression) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=3l2hgANLQV8&t=1080s) · [Extra 1](https://www.youtube.com/watch?v=VqD-nf1YUks) · [Extra 2](https://www.youtube.com/watch?v=sHbX58y5D4U) |
| [Check equivalent expressions](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-equivalent-expressions) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=ILPzAy56PIQ&t=303s) · [Extra 1](https://www.youtube.com/watch?v=tJHFdZAuizg) |
| [Simplifying expressions and substituting values](https://jaguar-math.vercel.app/student/study?view=learn&chapter=evaluating-expressions) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=AJNDeVt9UOo) · [Extra 1](https://www.youtube.com/watch?v=tJHFdZAuizg) |
| [Equivalent expressions](https://jaguar-math.vercel.app/student/study?view=learn&chapter=equivalent-expressions) | 2 | 4 | [Lead](https://www.youtube.com/watch?v=TQHmhYSYors) · [Extra 1](https://www.youtube.com/watch?v=tJHFdZAuizg) · [Extra 2](https://www.youtube.com/watch?v=ZvL9aDGNHqA) |

## Repeating the checks

Run `node scripts/import-sat-bank.mjs --expressions` to validate the addition without writing. The study tests check all 30 keys, distractors, reserved versions, duplicate designs, practice selection and difficulty under skewed histories. The textbook tests verify the lesson links, four checks and video mapping. With the configured Supabase environment, run `node --env-file=.env.local --experimental-strip-types scripts/audit-sat-bank.mjs` for a fresh read-only audit of the published bank. It reads selection metadata and skill mappings. The command fails on empty primary tags, a category missing from a form, incorrect domain or response counts, repeated families or reversed average route difficulty.
