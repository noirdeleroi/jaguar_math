# SAT Math practice coverage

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
