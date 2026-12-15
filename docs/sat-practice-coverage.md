# SAT Math practice coverage

## More practice for the six skills with one design

The bank now has **2,436 items in 383 families**. These six skills each gained five designs, bringing each to six primary designs and 18 questions. The original questions remain available in their previous collections. Each linked lesson now starts a focused set with one of each new design. Two regular versions per design give 60 practice questions. The other 30 are reserved for mocks.

| Lesson practice | Primary skill | New problem designs |
|---|---|---|
| [Factors and remainders](https://jaguar-math.vercel.app/student/study?view=learn&chapter=factor-and-remainder-theorems) | ALG.POLYNOMIAL_ZEROS | Factor from a zero, noninteger root, remainder, missing coefficient, sum of distinct roots |
| [Rational equations and excluded values](https://jaguar-math.vercel.app/student/study?view=learn&chapter=rational-and-radical-equations) | ALG.RATIONAL_EQUATIONS | Excluded input, reciprocal, invalid candidate, work rates, larger of two roots |
| [Fractional and negative powers](https://jaguar-math.vercel.app/student/study?view=learn&chapter=rational-exponents) | ALG.RATIONAL_EXPONENTS | Fractional power, reciprocal root, combining powers, nested powers, change of base |
| [Reading features of graphs](https://jaguar-math.vercel.app/student/study?view=learn&chapter=reading-graph-features) | FUNC.GRAPH_FEATURES | Intercept, time of a maximum, symmetry, decreasing interval, minimum on a restricted domain |
| [Pythagorean distances](https://jaguar-math.vercel.app/student/study?view=learn&chapter=pythagorean-distance) | GEO.PYTHAGOREAN | Rectangle diagonal, converse, missing coordinate, chord midpoint, space diagonal |
| [Testing and using independence](https://jaguar-math.vercel.app/student/study?view=learn&chapter=independent-events) | PROB.INDEPENDENCE | Joint probability, conditional probability, survey comparison, missing probability, at least one success |

Each set has two introductory, two standard and one challenging question. Four have multiple-choice answers and one takes a numeric answer. Four of the five graph-reading questions open with a plot. The symmetry question asks students to use the midpoint of the roots.

Run `node scripts/import-sat-bank.mjs --variety` to validate the 90 additions. The study tests check the keys, distractors, graph outputs, lesson links and distinct practice sets. The [Batch 8 report](sat-math-coverage-audit.md) preserves the earlier counts. The new audit uses 524 reserved questions from 323 families. Both routes kept 11 typed answers and all 19 categories in 1,000 simulations each, with no repeated family within a test.

## Batch 8 • Final coverage and mock audit

The [full coverage report](sat-math-coverage-audit.md) compares all 19 categories, reviews the 14 original gaps, inventories the lessons and records 1,000 simulations per route. The live bank now has 2,346 questions across 353 families and primary coverage for all 66 direct skill codes. Six of those previously missing tags still have only one design each.

Two focused expression collections add 30 questions. Each full mock uses 44 distinct designs, including 33 multiple-choice and 11 typed questions. The report explains the practice targets, prior-exposure tradeoffs and differences from official scoring.

## Batch 7 • Desmos calculator guides

Learn now has 146 chapters. The six calculator guides add 12 worked examples, 24 multiple-choice checks and 30 guided drills. Each guide has two multiple-choice drills and three numeric entries with exact decimal and fraction grading. Students can use hints, reveal solutions and retry. Progress lasts while the guide stays open. These drills have no effect on readiness, the published bank or mock exams.

| Guide and video segment | Interactive example | Guided practice |
|---|---|---|
| [Solve equations by intersection](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-equations-by-intersection) · [Jelly SAT Prep at 2:11](https://www.youtube.com/watch?v=ILPzAy56PIQ&t=131s) | Add a second graph and read the crossing | One, two or no solutions, excluded inputs and a distant crossing |
| [Solve systems on a graph](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-systems) · [Scalar Learning at 13:57](https://www.youtube.com/watch?v=3l2hgANLQV8&t=837s) | Hide either line and find the common point | Requested coordinate, coordinate sum, parallel and coincident lines |
| [Find roots and vertices](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-roots-and-vertices) · [Scalar Learning at 12:51](https://www.youtube.com/watch?v=3l2hgANLQV8&t=771s) | Compare zeros with the turning point | Roots, extrema, maximizing input and a restricted interval |
| [Use sliders for unknown constants](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-sliders) · [Scalar Learning at 25:13](https://www.youtube.com/watch?v=3l2hgANLQV8&t=1513s) | Move a parabola through a target point | Shifts, stretches, point conditions, tangency and solution count |
| [Use tables and regression](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-tables-and-regression) · [Scalar Learning at 18:00](https://www.youtube.com/watch?v=3l2hgANLQV8&t=1080s) | Compare three fits to a table | Ordered pairs, linear, quadratic and exponential models, prediction |
| [Check equivalent expressions](https://jaguar-math.vercel.app/student/study?view=learn&chapter=desmos-equivalent-expressions) · [Jelly SAT Prep at 5:03](https://www.youtube.com/watch?v=ILPzAy56PIQ&t=303s) | Reveal an excluded input | Counterexamples, expanding, domain, powers and algebraic proof |

Use the [College Board graphing calculator](https://www.desmos.com/testing/collegeboard/graphing) to reproduce the examples. With the inputs 0, 1, 2 and 3, the outputs 2, 5, 8 and 11 fit `3x + 2`. The outputs 1, 2, 5 and 10 fit `x² + 1`, and 3, 6, 12 and 24 fit `3 · 2^x`. The [Desmos regression guide](https://help.desmos.com/hc/en-us/articles/4406972958733-Regressions) explains custom models. See [Bluebook tools](https://bluebook.collegeboard.org/students/tools) for calculator access on test day.

## Batch 6 • Geometry and Trigonometry

The new tangent chapter and two expanded triangle chapters bring Learn to 140 chapters. The three lessons include 13 worked examples, 12 multiple-choice checks with feedback and three lead videos. Earlier triangle questions remain available for review.

| Lesson and lead video | Interactive example | Practice designs |
|---|---|---|
| [Triangle congruence](https://jaguar-math.vercel.app/student/study?view=learn&chapter=proving-triangle-congruence) · [EPIC Prep](https://www.youtube.com/watch?v=aqpQkVytdEQ) | Compare a scaled copy, a rigid triangle and two possible endpoints | AA, SSS and SAS, ASA and AAS, two possible bases, scale factor of one |
| [Right triangles](https://jaguar-math.vercel.app/student/study?view=learn&chapter=right-triangles-and-trigonometry) · [Khan Academy India](https://www.youtube.com/watch?v=zA1CwXUKZl0) | Compare the roles of both legs from the two acute angles | Sine and cosine, complement, missing leg, ratios under scaling, angle equation |
| [Coordinate tangents](https://jaguar-math.vercel.app/student/study?view=learn&chapter=tangents-in-the-coordinate-plane) · [Corbettmaths](https://www.youtube.com/watch?v=NHrb8N9oAUY) | Drag the contact point or use the rotation slider and the three presets | Radius slope, vertical tangent, point-slope equation, perpendicular distance, radius and chord |

Run `node scripts/import-sat-bank.mjs --geometry` to validate the 39 new items. The trigonometry collection reuses the missing-leg family 20261213-G3-2, and the tangent collection reuses the radius and chord family 20261213-G4-3. Each chapter has two distinct five-question sets and five reserved mock variants. Each set has four multiple-choice questions and one typed answer.

The published bank now contains **2,316 questions in 343 families**. The SSA construction uses the Pythagorean theorem to find the two possible base lengths. That primary tag brings coverage to **64 of 66** active skills marked as direct SAT matches. ALG.EXPRESSIONS and ALG.EQUIVALENT_EXPRESSIONS still lack primary tags. This audit measures how questions are classified. It cannot establish exam readiness.

## Batch 5 • Problem-Solving and Data Analysis

Two new lessons and three expanded lessons bring Learn to 139 chapters. Each of the five includes a new interactive diagram, worked examples, four checks with feedback and a lead video. The three expanded lessons retain the earlier questions as additional review.

| Lesson and video | Interactive example | Practice designs |
|---|---|---|
| [Scatterplot models](https://jaguar-math.vercel.app/student/study?view=learn&chapter=choosing-a-scatterplot-model) · [Math Rescue](https://www.youtube.com/watch?v=x08fgxixyCY) | Compare a line, a quadratic and an exponential curve on the same observations | Direction, linear fit, curvature, growth factor, residual errors |
| [Comparing distributions](https://jaguar-math.vercel.app/student/study?view=learn&chapter=comparing-distributions) · [Settele Tutoring](https://www.youtube.com/watch?v=Bxa0ooW-F2Q) | Switch between dots, a histogram and a box plot for eight trips | Medians, standard deviations, bin boundaries, quartiles, upper outliers |
| [Weighted and combined means](https://jaguar-math.vercel.app/student/study?view=learn&chapter=weighted-and-combined-means) · [Magical Whiteboard Educational Channel](https://www.youtube.com/watch?v=06uvz4uWoDI) | Recover the two totals and redistribute the points | Weighted grade, unequal groups, frequencies, missing mean, subgroup removal |
| [Sample inference](https://jaguar-math.vercel.app/student/study?view=learn&chapter=sample-inference) · [Khan Academy](https://www.youtube.com/watch?v=SpCYrTAzhjc) | Scale an observed proportion and convert a margin to counts | Mean, population count, complementary percentage, sampling frame, uncertainty interval |
| [Conditional probability](https://jaguar-math.vercel.app/student/study?view=learn&chapter=conditional-probability) · [thatmathmagician](https://www.youtube.com/watch?v=-TXCZb00xbA) | Resize the bus group and compare the highlighted areas with table counts | Single event, joint rate, conditional rate, missing cell, independence |

Run `node scripts/import-sat-bank.mjs --analysis` to validate the 54 new items. The collections also use 21 published variants from 20261213-D4-1 and 20261209 families D3-4, D3-6, D5-1, D5-3, D6-2 and D6-4. Each lesson provides two distinct sets of five practice questions and five reserved mock variants. Each set contains four multiple-choice items and one numeric response.

The live bank has **2,277 questions in 330 families**. Distribution and independence items bring primary tags to **63 of 66** active skills marked as direct SAT matches. ALG.EXPRESSIONS, ALG.EQUIVALENT_EXPRESSIONS and GEO.PYTHAGOREAN still lack primary tags. This count tracks question classification. Mastery depends on student performance.

## Batch 4 • Nonlinear functions and systems

The library now has 137 chapters. Each of the three lessons below includes an interactive graph, worked examples, four multiple-choice checks with feedback and a lead video. The two expanded chapters retain their previous review questions. A chapter can select a focused practice collection while keeping its broader SAT skill for progress reports.

| Chapter and lead video | Explore | Five practice designs |
|---|---|---|
| [Rational functions](https://jaguar-math.vercel.app/student/study?view=learn&chapter=rational-functions) · [Brian McLogan](https://www.youtube.com/watch?v=tPbEARadcmE) | Follow a point and both asymptotes as a reciprocal graph moves | Vertical asymptote, horizontal shift, vertical shift from a graph, scale factor, exclusions after cancellation |
| [Finding inputs from outputs](https://jaguar-math.vercel.app/student/study?view=learn&chapter=finding-inputs-from-outputs) · [Euler’s Academy](https://www.youtube.com/watch?v=oNiMN3E9Q8E) | Move a horizontal line past a vertex and read off all the inputs | Two inputs, exponential input, radical range, rational equation, repeated polynomial root |
| [Nonlinear equations and systems](https://jaguar-math.vercel.app/student/study?view=learn&chapter=nonlinear-equations-and-systems) · [The Organic Chemistry Tutor](https://www.youtube.com/watch?v=JPdLEaxlnZQ) | Compare a line crossing a circle with a line crossing a V-shaped graph | Circle and line, two parabolas, distance between intersections, tangency, extraneous solution |

Run `node scripts/import-sat-bank.mjs --nonlinear` to validate 42 new items across 14 families. The systems collection also uses three existing items from 20261213G-M2-2. Each lesson has two distinct sets of five questions plus five mock variants. Each set has four multiple-choice items and one typed response.

The published bank has **2,223 items in 312 families**. New primary tags for FUNC.TRANSFORMATIONS and ALG.RATIONAL_EQUATIONS bring coverage to **61 of 66** active skills marked as direct SAT matches. The five remaining tags are ALG.EXPRESSIONS, ALG.EQUIVALENT_EXPRESSIONS, GEO.PYTHAGOREAN, STAT.DISTRIBUTIONS and PROB.INDEPENDENCE. The count measures the presence of a primary tag. A topic can also appear within a question that has a different primary tag.

## Batch 3 • Advanced Math

The two new chapters and two expanded chapters bring the library to 136. Each has a diagram, worked examples, four easy checks with individual feedback, a challenge and a lead video. The growth and quadratic chapters retain their earlier checks as additional review and their original videos as supplementary material.

| Chapter and lead video | Worked examples | Practice designs in difficulty order |
|---|---|---|
| [Exponential equations with a common base](https://jaguar-math.vercel.app/student/study?view=learn&chapter=exponential-equations-common-base) · [Khan Academy](https://www.youtube.com/watch?v=etl9KKf6se0) | Fractional solution, reciprocal on the right | Integer powers, reciprocals, fractional exponents, expressions in exponents, elapsed time |
| [Growth and decay](https://jaguar-math.vercel.app/student/study?view=learn&chapter=exponential-growth-and-decay) · [Khan Academy](https://www.youtube.com/watch?v=SM6XZj5dPQQ) | Count periods, reverse a half-life, recover annual loss | Read a factor, compound monthly, recover a shorter period, change decay units, find an initial value |
| [Quadratic formula and discriminant](https://jaguar-math.vercel.app/student/study?view=learn&chapter=quadratic-formula) · [SAT Prep Askerra](https://www.youtube.com/watch?v=NeLsDUFgN4A) | Count roots, solve exactly, choose a parameter, find an integer threshold, recover a coefficient | Repeated root, no roots, two distinct roots, root sum, strict threshold |
| [Matching nonlinear graphs](https://jaguar-math.vercel.app/student/study?view=learn&chapter=matching-nonlinear-graphs) · [Khan Academy](https://www.youtube.com/watch?v=EwEbZI57P1o) | Use an intercept to recover scale, distinguish two models with a third point | Plotted parabola points, exponential table, missing zero, rational asymptotes, cubic end behavior |

Run `node scripts/import-sat-bank.mjs --advanced` to validate the 54 new items against previous editions. The four collections also use six existing questions from families 20261213-M3-2 and 20261213-M2-3. Threshold questions remain in general Quadratics practice. Each set has four multiple-choice questions and one typed answer, ordered from two foundation through two standard to one advanced. Variants 01 and 02 support two disjoint sets. Variant 09 stays in the mock pool for the study planner.

### Updated primary skill audit

The live bank grew from 2,127 items in 280 families to **2,181 items in 298 families**. Primary tags now cover **59 of 66** active skills marked as direct SAT matches. This measures presence in the bank. It does not establish full coverage of every subskill.

| Newly represented primary tags | What students actually practice |
|---|---|
| FUNC.LOGARITHMIC | The existing skill includes solving exponential equations. The new questions use equal bases. Logarithm laws remain outside this batch. |
| ALG.RATIONAL_EXPONENTS | Translate an indexed radical to a fractional power. |
| FUNC.GRAPH_FEATURES, FUNC.EXPONENTIAL | Match plotted points to a parabola and recognize exponential change in successive outputs. |
| ALG.POLYNOMIAL_ZEROS, FUNC.POLYNOMIAL | Find a missing zero and distinguish cubic curves using multiplicity and end behavior. |
| FUNC.RATIONAL | Identify the two asymptotes of a translated reciprocal. Holes and further domain problems remain for a later batch. |

Seven primary tags still need review. They are ALG.EXPRESSIONS, ALG.EQUIVALENT_EXPRESSIONS, ALG.RATIONAL_EQUATIONS, FUNC.TRANSFORMATIONS, GEO.PYTHAGOREAN, STAT.DISTRIBUTIONS and PROB.INDEPENDENCE. The earlier audit below records the starting point.

## Batch 1 • Parallel and perpendicular lines

[Student chapter](https://jaguar-math.vercel.app/student/study?view=learn&chapter=parallel-and-perpendicular-lines) · [Khan Academy lesson](https://www.youtube.com/watch?v=9hryH94KFJA)

The chapter sits under **Linear equations in two variables** (`ALG.LINEAR_EQ_2VAR`). A practice collection narrows the questions while keeping the same readiness category. The parent chapter supplies the supplementary video. The diagram compares a line through (1, 2) with a reference line in three directions. Two examples build equations through a point. Four unscored checks cover equal slopes, negative reciprocals, a horizontal line’s perpendicular and finding an intercept. Each choice has feedback.

| Design | Family | Level | Response |
|---|---|---|---|
| Read a parallel slope from a graph | 20261215-A2-1 | Foundation | Multiple choice |
| Use a horizontal or vertical perpendicular | 20261215-A2-2 | Foundation | Multiple choice |
| Read a perpendicular slope from standard form | 20261215-A2-3 | Standard | Multiple choice |
| Write a parallel equation through a point | 20261215-A2-4 | Standard | Multiple choice |
| Solve for an unknown coefficient | 20261209-A2-5 | Advanced | Numeric |

The study planner uses variants 01 and 02 for two five-question sets and reserves 09 for mocks. The last family retains its original item IDs and answers. Validate the 12 new items with `node scripts/import-sat-bank.mjs --lines`. The importer checks for duplicates across editions. The study tests independently check all 15 solutions, graph inputs, difficulty order and family selection.

A student walkthrough verified the three diagram states, feedback for all 16 choices, keyboard access, widths from 320 to 1366 pixels, embedded playback and video switching. The five graded answers included an equivalent fraction. Readiness recorded five correct responses under the parent category and the next set used five different IDs.

## Batch 2 • Algebra

The library now has 134 chapters. The new objectives use practice collections under the existing Algebra categories. The measurements chapter keeps its URL, original examples, tank graph and skill video. Its original four checks are available as additional review.

| Chapter and lead video | Interactive example | Five practice designs in difficulty order |
|---|---|---|
| [Systems of inequalities](https://jaguar-math.vercel.app/student/study?view=learn&chapter=systems-of-inequalities) · [Khan Academy](https://www.youtube.com/watch?v=YjT3QYfoy4Q) | Compare two half-planes and their overlap. Test two points on a solid edge. | Boundary style, shading direction, ordered pair, integer heights in an overlap, maximum within two limits |
| [Unknown coefficients and solution counts](https://jaguar-math.vercel.app/student/study?view=learn&chapter=unknown-coefficients-and-solution-counts) · [Mr. T Chung’s Math Prep](https://www.youtube.com/watch?v=D6pR9h5xDFw) | Change a slope and compare crossing, parallel and coincident lines. | Identity, contradiction, unique intersection, coincident lines, inconsistent system |
| [Building a linear model from measurements](https://jaguar-math.vercel.app/student/study?view=learn&chapter=building-linear-models) · [Khan Academy SAT](https://www.youtube.com/watch?v=vWREa4y_4OU) | Reset a fare clock and compare rates and initial values. | Constant rate, fixed amount, point in context, shifted time origin, rate conversion |
| [Solving for a whole expression](https://jaguar-math.vercel.app/student/study?view=learn&chapter=solving-for-a-whole-expression) · [Easy-way Maths](https://www.youtube.com/watch?v=ITDUYm-8PR4) | Treat a repeated expression as one box and isolate it. | Scaling, isolating a group, adding rows, subtracting rows, weighted combination |

Each article has at least two worked examples, four multiple-choice checks with feedback for every choice, a challenge and supplementary videos from the linked skills. Each five-question set has two foundation, two standard and one advanced question. Four are multiple choice and one takes a typed answer.

Validate with `node scripts/import-sat-bank.mjs --algebra`. The four collections reuse 15 published items across five families and add 45 across 15 families. The study planner uses variants 01 and 02 for regular practice and reserves variant 09 for mocks. The tests solve all 60 variants, check the keys and confirm that the first two sets have no common question IDs. The student walkthrough also checks each lesson’s help panel and readiness attribution.

The bank now has **2,127 published items in 280 families**. The primary skill codes used here already had coverage, so the 14 primary-tag gaps below remain open.

## Primary skill audit after Batch 1

The published bank grew from **2,070 items in 261 families** to **2,082 items in 265 families**. Both snapshots have primary coverage for **52 of 66** active app skills mapped as direct SAT matches. This pilot adds depth under an existing primary skill. The 14 gaps below remain open. No existing primary tags changed.

To repeat the count, page through published `sat_bank_items` by item code, join the attached question’s primary `question_skills` row to `skills.code` and compare with distinct active skill codes in `skill_sat_mappings` where `mapping_status = 'direct'`. Collapse the final two-digit variant of expansion IDs to count families. Keep pilot IDs separate. Collection membership and secondary tags do not count as primary coverage.

### Review queue

These are candidate matches from a review of family prompts. Confirm every variant and solution before changing tags. A broad or related task may only partially exercise the missing skill.

| Missing primary tag | Evidence and next step |
|---|---|
| ALG.EXPRESSIONS | Check for translating and evaluating expressions without solving an equation. Add standalone tasks if necessary. |
| ALG.EQUIVALENT_EXPRESSIONS | 20261209-M1-5 matches polynomial forms under factoring. Check equivalence beyond factoring. |
| ALG.RATIONAL_EXPONENTS | 20261209-M1-6 tests a rational exponent identity under exponent rules. Review for a more specific primary tag. |
| ALG.POLYNOMIAL_ZEROS | 20261209-M2-1 covers factored quadratics. Check higher degrees and repeated roots separately. |
| ALG.RATIONAL_EQUATIONS | 20261209-M1-4 evaluates after cancellation. Add solving with excluded values and extraneous roots. |
| FUNC.GRAPH_FEATURES | 20261213G-M3-1 reads a maximum under quadratic functions. Check further graphs for intercepts and intervals. |
| FUNC.TRANSFORMATIONS | Verify shifts, scaling and reflections using paired graphs and equations. |
| FUNC.POLYNOMIAL | Check degree, end behavior and the link between factors and a graph. |
| FUNC.RATIONAL | Check domain, holes and asymptotes independently of expression simplification. |
| FUNC.EXPONENTIAL | 20261209-M3-2 covers growth over two periods under modeling. Check recognition and graph interpretation. |
| FUNC.LOGARITHMIC | Reassess the direct mapping before adding scored material. Treat logarithm laws as potential enrichment. |
| GEO.PYTHAGOREAN | 20261209-G3-1 finds a hypotenuse under right triangle trigonometry. Review whether the theorem is the primary method. |
| STAT.DISTRIBUTIONS | 20261209-D3-5 scales standard deviation under variability. Check shape, center and spread comparisons separately. |
| PROB.INDEPENDENCE | 20261209-D5-4 uses given independence under compound probability. Add tasks that decide whether events are independent. |
