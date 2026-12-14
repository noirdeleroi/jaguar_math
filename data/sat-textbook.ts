import { chapterHref } from "../lib/textbook-path.ts";
import { linearEquations, percentages, rightTriangles } from "./sat-textbook-illustrated.ts";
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
  | "domainRange" | "piecewiseBoundary" | "roundingBounds" | "rootBounds" | "functionMachine";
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
      {
        slug: "equivalent-expressions", skill: "Equivalent expressions", title: "Equivalent expressions",
        skillCode: "ALG.EQUIVALENT_EXPRESSIONS",
        relatedVideoSkills: ["ALG.EXPRESSIONS", "ALG.POLYNOMIAL_OPS"],
        related: ["factoring-quadratics", "completing-the-square"],
        intro: "Equivalent expressions give the same value throughout the original domain. Rewrite an expression to reveal the feature the question asks for.",
        sections: [
          { title: "Expand or factor with a purpose", text: String.raw`Expanding makes coefficients visible. Factoring highlights common factors and zeros. Useful patterns include $a^2-b^2=(a-b)(a+b)$ and $(a+b)^2=a^2+2ab+b^2$. For powers of the same base, $x^m x^n=x^{m+n}$ wherever both sides are defined.` },
          { title: "Respect domain restrictions", text: String.raw`Cancel common factors, never terms separated by addition. If a factor you cancel was part of the original denominator, its zeros are still excluded. Also remember that $\sqrt{x^2}=|x|$ for real $x$.` },
        ],
        example: { question: String.raw`Simplify $\frac{x^2-9}{x^2+x-6}$ on its original domain.`, steps: [String.raw`Factor the top as $(x-3)(x+3)$ and the bottom as $(x+3)(x-2)$.`, String.raw`The denominator excludes $x=-3$ and $x=2$.`, String.raw`Cancel $x+3$ to get $\frac{x-3}{x-2}$, with both exclusions still in place.`] },
        pitfall: String.raw`Even though the simplified form is defined at $x=-3$, the original is not. Keep the original restrictions.`,
        check: { question: String.raw`What is the coefficient of $x$ in $(2x-5)^2$?`, solution: String.raw`The middle term is $2(2x)(-5)=-20x$, so the coefficient is $-20$.` },
      },
      {
        slug: "nonlinear-equations-and-systems", skill: "Nonlinear equations in one variable and systems of equations in two variables", title: "Nonlinear equations and systems",
        skillCode: null,
        relatedVideoSkills: ["ALG.NONLINEAR_SYSTEMS", "ALG.RADICAL_EQUATIONS"],
        related: ["quadratic-formula", "lines-and-parabolas", "rational-and-radical-equations"],
        intro: "Nonlinear equations can have several solutions or none. In a system, each common solution represents an intersection of the two graphs.",
        sections: [
          { title: "Start with form and domain", text: String.raw`Factor a quadratic when the factors are clear. Completing the square reveals the vertex or the number of real roots. For $ax^2+bx+c=0$, $b^2-4ac$ is positive, zero, or negative for two, one, or no real roots, respectively. Check original restrictions after clearing denominators or squaring.` },
          { title: "Reduce a system to one variable", text: String.raw`If both equations are solved for $y$, set their right sides equal. Solve for $x$, then find the corresponding $y$ with either original equation. A repeated root may describe a tangent point. When squaring a radical equation, substitute candidate roots back because squaring can introduce extraneous answers.` },
        ],
        example: { question: String.raw`Where do $y=x^2-2x+3$ and $y=2x-1$ meet?`, steps: [String.raw`Equate the right sides to obtain $x^2-4x+4=0$.`, String.raw`Factor to get $(x-2)^2=0$. The only $x$ is $2$.`, String.raw`Substitute into $y=2x-1$ to get the single intersection $(2,3)$.`] },
        pitfall: "If the question asks for an intersection point, give both coordinates and verify them in both equations.",
        check: { question: String.raw`Which real values solve $\sqrt{x+2}=x$?`, solution: String.raw`Squaring gives $(x-2)(x+1)=0$. The candidate $-1$ fails in the original equation, and $2$ works.` },
      },
      {
        slug: "nonlinear-functions", skill: "Nonlinear functions", title: "Nonlinear functions",
        skillCode: null,
        relatedVideoSkills: ["FUNC.QUADRATIC", "FUNC.EXPONENTIAL"],
        related: ["quadratics", "quadratic-forms", "exponential-growth-and-decay"],
        intro: "Nonlinear functions change at different rates. Identify the family, then choose an equation form that makes the requested feature visible.",
        sections: [
          { title: "Read quadratic forms", text: String.raw`In $a(x-h)^2+k$, the vertex is $(h,k)$ and the axis of symmetry is $x=h$. A positive $a$ opens upward. Factored form $a(x-r)(x-s)$ gives zeros $r$ and $s$. Standard form $ax^2+bx+c$ makes the vertical intercept $c$ visible.` },
          { title: "Recognize exponential change", text: String.raw`For $f(t)=ab^t$, $a$ is the starting value and $b$ is the factor for each unit of $t$. With $a>0$, a factor above $1$ gives growth and a positive factor below $1$ gives decay. Constant differences suggest linear change, while a constant ratio between nonzero outputs at equally spaced inputs suggests exponential change.` },
        ],
        example: { question: String.raw`Find the minimum and the zeros of $f(x)=2(x+1)^2-8$.`, steps: [String.raw`The square is smallest when $x=-1$, so the minimum output is $-8$.`, String.raw`For zeros, set $2(x+1)^2-8=0$ to get $(x+1)^2=4$.`, String.raw`Use both square roots. $x+1=2$ or $x+1=-2$, giving $1$ and $-3$.`] },
        pitfall: String.raw`A factor of $0.92$ leaves $92\%$ of the previous amount. The decrease is $8\%$ per step.`,
        check: { question: String.raw`In $g(t)=120(1.05)^t$, what are the initial amount and percent change per step?`, solution: String.raw`The initial amount is $120$ at $t=0$. The factor $1.05$ represents $5\%$ growth per step.` },
      },
      ...advancedLessons,
      ...extraAdvanced,
      ...expressionLessons,
    ],
  },
  {
    code: "PROBLEM_SOLVING_DATA_ANALYSIS", title: "Problem-Solving and Data Analysis", chapters: [
      {
        slug: "ratios-rates-and-units", skill: "Ratios, rates, proportional relationships, and units", title: "Ratios, rates, and units",
        skillCode: "NUM.RATIOS_RATES",
        relatedVideoSkills: ["NUM.PROPORTIONS", "NUM.UNITS"],
        intro: "Ratios compare quantities. A rate compares quantities with different units. Write the units beside the numbers so you can see what should cancel.",
        sections: [
          { title: "Find the unit rate", text: String.raw`In a proportional relationship $y=kx$, the factor $k$ stays constant and the graph passes through the origin. Find $k=y/x$ using a nonzero $x$. A fixed starting fee creates a linear relationship that is usually not proportional.` },
          { title: "Convert by multiplying by one", text: String.raw`Choose a conversion fraction equal to one and orient it so the old unit cancels. For example, convert hours in a denominator using $\frac{1\,\text{hour}}{60\,\text{minutes}}$. For a full trip, average speed is total distance divided by total time.` },
        ],
        example: { question: String.raw`A printer produces $84$ labels in $6$ minutes at a steady rate. How many can it print in $1.5$ hours?`, steps: [String.raw`Divide $84$ labels by $6$ minutes to get $14$ labels per minute.`, String.raw`Convert $1.5$ hours to $90$ minutes.`, String.raw`Multiply $14$ by $90$ to get $1{,}260$ labels.`] },
        pitfall: String.raw`A part-to-part ratio of $2:5$ gives a part-to-whole fraction of $2/7$ for the first part.`,
        check: { question: String.raw`A $3:8$ mixture contains $24$ cups of the second ingredient. How many cups of the first ingredient are needed?`, solution: String.raw`The second ingredient is scaled by $24/8=3$, so the first is $3(3)=9$ cups.` },
      },
      percentages,
      {
        slug: "one-variable-data", skill: "One-variable data: Distributions and measures of center and spread", title: "Mean, median, and mode in one-variable data",
        skillCode: "STAT.CENTER",
        relatedVideoSkills: ["STAT.VARIABILITY", "STAT.DISTRIBUTIONS"],
        intro: "Center tells you where values cluster. Spread tells you how much they vary. A data display encodes both through value and frequency.",
        sections: [
          { title: "Measure the center", text: "The mean is the sum divided by the number of observations. The median is the middle of the sorted list, or the average of the two middle values if the count is even. The mode is a most frequent value. In a frequency table, count the frequency of each value when calculating the mean or locating the median." },
          { title: "Compare spread and shifts", text: "Range is maximum minus minimum. Interquartile range measures the width of the middle half. Standard deviation describes typical variation around the mean. Adding the same constant shifts center without changing spread. Multiplying by a positive factor scales the center and spread by that factor." },
        ],
        example: { question: String.raw`Compare the mean and median of $2,4,4,6,14$. What happens if the last value changes to $24$?`, steps: [String.raw`The sum is $30$, so the mean is $6$. The middle value is $4$.`, String.raw`Replacing $14$ with $24$ raises the sum by $10$. The mean rises by $10/5=2$ to $8$.`, String.raw`The middle value is still $4$, so the median stays the same.`] },
        pitfall: "On a histogram, bar height gives frequency, while the horizontal axis gives value intervals. A tall bar is not a large data value.",
        check: { question: "Every value in a data set rises by 7. What happens to the median and range?", solution: "The median rises by 7. The range stays the same because both endpoints rise by 7." },
      },
      {
        slug: "two-variable-data", skill: "Two-variable data: Models and scatterplots", title: "Two-variable data and scatterplots",
        skillCode: "STAT.SCATTERPLOTS",
        relatedVideoSkills: ["STAT.REGRESSION"],
        intro: "A scatterplot shows pairs of measurements. A model summarizes the pattern and provides predictions, while individual observations can sit above or below the model.",
        sections: [
          { title: "Read the relationship", text: String.raw`Look for the direction, shape, and strength of the pattern. In a fitted line $\hat y=mx+b$, $m$ is the change in the predicted outcome for a one-unit increase in $x$. State the units of both variables. Check whether the intercept has a practical meaning in context.` },
          { title: "Check a prediction", text: String.raw`The residual is observed minus predicted, $y-\hat y$. A positive residual lies above the model. Predicting inside the observed input range is interpolation. Predicting far outside it is extrapolation and carries more uncertainty.` },
        ],
        example: { question: String.raw`A model predicts $\hat y=3x+7$. An observed point is $(5,26)$. Find its residual and interpret the sign.`, steps: [String.raw`Substitute $x=5$ to predict $\hat y=22$.`, String.raw`Compute $26-22=4$.`, "The observed value is 4 units higher than the prediction."] },
        pitfall: "A strong association does not establish causation. It also does not mean every point follows the fitted equation exactly.",
        check: { question: "A model was built from inputs between 10 and 25. Which prediction is interpolation, the one at 18 or the one at 35?", solution: "The prediction at 18 is interpolation because 18 falls inside the observed input range." },
      },
      {
        slug: "probability", skill: "Probability and conditional probability", title: "Probability and conditional probability",
        skillCode: "PROB.BASIC",
        relatedVideoSkills: ["PROB.COMPOUND", "PROB.INDEPENDENCE"],
        intro: "The denominator is the group of possible outcomes. A condition changes that group, so find it before counting favorable outcomes.",
        sections: [
          { title: "List equally likely outcomes", text: "A fair coin flipped twice gives four equally likely sequences. Two of them have exactly one head. Listing only the counts 0, 1, and 2 hides the two ways to get one head. Always check that the outcomes you count have equal chances." },
          { title: "Read the condition", text: String.raw`With equally likely outcomes, divide favorable by possible outcomes. In $P(A\mid B)$, restrict to $B$ first, then count outcomes that also belong to $A$. In a table, the denominator is the total for the row or column that matches the condition.` },
          { title: "Combine events", text: String.raw`For sequential events, multiply $P(A)$ by $P(B\mid A)$. Without replacement, update the counts after the first draw. To find the probability of at least one success, calculate $1-P(\text{no successes})$ when the complement is simpler.` },
        ],
        example: { question: "Two fair coins are flipped independently. What is the probability of at least one head?", steps: ["The four equally likely sequences are HH, HT, TH, and TT. Only TT has no heads.", "Three of the four sequences qualify, so the probability is $3/4$. The complement gives the same answer, $1-1/4$."] },
        moreExamples: [{ title: "Narrow the group", question: "In a survey of 50 students, 20 are in the music club. Of those 20, 8 also play a sport. Given that a randomly chosen student is in the music club, what is the probability they play a sport?", steps: ["The condition limits the possible outcomes to the 20 music club members.", "Eight of those students play a sport, so the probability is $8/20=2/5$."] }],
        moreChecks: [{ question: "A fair spinner has eight equal sections numbered 1 to 8. What is the chance of a prime number?", solution: "The prime labels are 2, 3, 5, and 7. Four of eight sections qualify, giving $1/2$." }],
        pitfall: String.raw`$P(A\mid B)$ and $P(B\mid A)$ usually have different denominators, even though they share the same intersection.`,
        check: { question: "A jar contains 3 black and 7 white beads. Two are drawn without replacement. What is the probability that both are black?", solution: String.raw`The two factors are $3/10$ and $2/9$. Their product is $1/15$.` },
      },
      {
        slug: "sample-inference", skill: "Inference from sample statistics and margin of error", title: "Samples, inference, and margin of error",
        skillCode: "STAT.MARGIN_ERROR",
        relatedVideoSkills: ["STAT.SAMPLING"],
        intro: "A sample statistic describes the people or items observed. It can estimate a population value when the sample design gives a sound basis for generalizing.",
        sections: [
          { title: "Identify what the sample can represent", text: "Start by naming the population and asking who could have been selected. Random sampling from a well-defined population supports generalization to that population. Convenience samples can miss entire groups, and a large biased sample can still be misleading." },
          { title: "Interpret the interval", text: String.raw`Compute the endpoints by subtracting and adding the margin of error to the estimate. For $54\%$ with a margin of $3$ percentage points, the interval is $51\%$ to $57\%$. Other things equal, larger random samples generally reduce sampling error.` },
        ],
        example: { question: String.raw`A random survey estimates that $52\%$ of city residents support a plan, with a margin of error of $4$ percentage points. Does the interval rule out $50\%$ support?`, steps: [String.raw`Compute the lower endpoint, $52-4=48$, and the upper endpoint, $52+4=56$.`, String.raw`The interval includes $50\%$. It does not establish that support is above half.`] },
        pitfall: "A margin of error measures sampling uncertainty under the model. It does not fix biased selection, misleading wording, or nonresponse.",
        check: { question: String.raw`An estimate of $38\%$ has a margin of error of $2$ percentage points. What is the upper endpoint?`, solution: String.raw`Add two percentage points to get $40\%$.` },
      },
      {
        slug: "study-design", skill: "Evaluating statistical claims: Observational studies and experiments", title: "Observational studies and experiments",
        skillCode: "STAT.STUDY_DESIGN",
        relatedVideoSkills: ["STAT.SAMPLING"],
        intro: "Separate two questions about a study. Can it support a causal conclusion? And which people can the result represent? The design determines each answer.",
        sections: [
          { title: "Identify how groups formed", text: "An observational study measures what already happens. Differences between groups can arise from other factors, called confounders. In a randomized experiment, the researcher assigns participants to treatments by chance. Comparing the groups can support a causal claim under the study conditions." },
          { title: "Distinguish sampling from assignment", text: "Random sampling concerns who enters the study and supports generalization to the sampled population. Random assignment concerns what treatment participants receive and supports a causal comparison. A study can use either, both, or neither." },
        ],
        example: { question: "Sixty volunteers from one school are randomly assigned to a new review method or their usual method. What can the comparison support?", steps: ["Random assignment makes a causal comparison between the review methods reasonable for the participants.", "The volunteers came from one school. That recruitment does not provide a random sample of students citywide."] },
        pitfall: "The phrase ‘chosen at random’ is incomplete unless you know what was randomized. Look for selection into the study or assignment to a group.",
        check: { question: "A survey finds that students who sleep more earn higher scores. Can it establish that extra sleep caused the gain?", solution: "No. It is an observational association. Study habits or other factors may differ between groups." },
      },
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
