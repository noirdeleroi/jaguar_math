// Original SAT-style items. Each block gives the official domain and skill,
// then three independently authored items in Easy, Medium, Hard order.
// Item fields: Jaguar skill, subtopic, representation, prompt, answer, explanation,
// and (for multiple choice) four choices in A–D order.
export const pilot = [
  ['ALGEBRA', 'Linear equations in one variable', [
    ['ALG.LINEAR_EQ_1VAR','Inverse operations','equation','If $7x-9=26$, what is $x$?','5','Add 9 to get $7x=35$, then divide by 7.'],
    ['ALG.LINEAR_EQ_CONTEXT','Fixed fee and unit rate','word_problem','A pottery studio charges a setup fee of 18 dollars and 7 dollars per bowl. A group pays 116 dollars altogether. How many bowls does the group make?','14','Subtract the setup fee. The remaining 98 dollars pays for $98/7=14$ bowls.'],
    ['ALG.LINEAR_EQ_1VAR','Conditions for no solution','equation','For what value of $k$ does $k(2x-3)=6x+5$ have no solution?','3','The slopes must match and the constants must differ. Setting $2k=6$ gives $k=3$, and the constants are then $-9$ and $5$.'],
  ]],
  ['ALGEBRA', 'Linear equations in two variables', [
    ['ALG.LINEAR_EQ_2VAR','Satisfying an equation','equation','Which ordered pair $(x,y)$ satisfies $2x+3y=18$?','C','Substitution gives $2(3)+3(4)=18$.',['$(0,5)$','$(2,4)$','$(3,4)$','$(6,3)$']],
    ['ALG.LINEAR_EQ_2VAR','Intercepts','equation','A line has equation $5x-2y=20$. What is its $y$-intercept as a $y$-coordinate?','-10','Set $x=0$. Then $-2y=20$, so $y=-10$.'],
    ['ALG.LINEAR_EQ_2VAR','Parallel lines','equation','The line $3x-4y=11$ is parallel to $6x+ky=19$. What is $k$?','-8','Doubling the first line’s coefficients gives $6x-8y$. Equal slopes with different constants give parallel lines.'],
  ]],
  ['ALGEBRA', 'Linear functions', [
    ['FUNC.LINEAR','Function evaluation','equation','For $f(x)=4x-6$, what is $f(5)$?','14','Substitute 5 to get $20-6=14$.'],
    ['FUNC.RATE_CHANGE','Rate from a table','table','A linear function $f$ has the values in the table. What is its rate of change? $$\\begin{array}{c|rrr}x&2&6&10\\\\ f(x)&3&13&23\\end{array}$$','2.5','From the first two entries, the output rises by 10 while the input rises by 4, giving $10/4=2.5$.'],
    ['FUNC.LINEAR','Comparing function outputs','equation','Linear functions $f$ and $g$ satisfy $f(2)=7$, $f(6)=19$, and $g(x)=5x-9$. Find $x$ when $g(x)$ is 4 greater than $f(x)$.','7','The slope of $f$ is 3 and its intercept is 1. Solving $5x-9=(3x+1)+4$ gives $x=7$.'],
  ]],
  ['ALGEBRA', 'Systems of two linear equations in two variables', [
    ['ALG.SYSTEMS_LINEAR','Substitution','equation','If $x+y=12$ and $y=4$, what is $x$?','8','Substitute 4 for $y$ and subtract 4 from 12.'],
    ['ALG.SYSTEMS_CONTEXT','Price from two purchases','word_problem','Two notebooks and three pens cost 17 dollars. Four notebooks and one pen cost 19 dollars. What is the price, in dollars, of one notebook?','4','Multiply the second equation by 3 and subtract the first. The result is $10n=40$, so one notebook costs 4 dollars.'],
    ['ALG.SYSTEMS_LINEAR','Conditions for infinitely many solutions','equation','The equations $4x+6y=10$ and $ax+9y=15$ have infinitely many common solutions. What is $a$?','6','The second equation must be $9/6=1.5$ times the first. The coefficient of $x$ is $4(1.5)=6$.'],
  ]],
  ['ALGEBRA', 'Linear inequalities in one or two variables', [
    ['ALG.LINEAR_INEQUALITIES','Solve a one-variable inequality','equation','Which inequality is equivalent to $3x+2<20$?','B','Subtract 2 and divide by positive 3 to get $x<6$.',['$x>6$','$x<6$','$x<18$','$x>18$']],
    ['ALG.LINEAR_INEQUALITIES','Budget with a whole-number bound','word_problem','A supply budget is 85 dollars. Shipping costs 13 dollars and each pack costs 8 dollars. What is the greatest number of packs that can be ordered?','9','The packs can cost at most 72 dollars. Since $72/8=9$, nine packs fit exactly.'],
    ['ALG.LINEAR_INEQUALITIES','Feasible points under two constraints','equation','A point must satisfy $y>2x-3$ and $x+2y\\le13$. Which point satisfies both?','D','For $(3,4)$, $4>3$ and $3+2(4)=11\\le13$. Each other point fails at least one condition.',['$(4,5)$','$(1,7)$','$(3,3)$','$(3,4)$']],
  ]],
  ['ADVANCED_MATH', 'Equivalent expressions', [
    ['ALG.EXPONENT_RULES','Product of powers','equation','Which expression is equivalent to $a^3a^5$?','A','When multiplying powers of the same base, add the exponents.',['$a^8$','$a^{15}$','$2a^8$','$a^2$']],
    ['ALG.FACTORING','Factor a quadratic','equation','Which expression is equivalent to $x^2-2x-35$?','C','The factors of $-35$ that sum to $-2$ are $-7$ and 5.',['$(x-5)(x+7)$','$(x-7)(x-5)$','$(x-7)(x+5)$','$(x+5)(x+7)$']],
    ['ALG.RATIONAL_EXPRESSIONS','Cancellation and domain','equation','Which expression is equivalent to $\\frac{x^2-16}{x^2+7x+12}$ for every $x$ where the given expression is defined?','B','Factor the numerator as $(x-4)(x+4)$ and the denominator as $(x+3)(x+4)$. Cancel $x+4$ on the original domain.',['$\\frac{x-4}{x+4}$','$\\frac{x-4}{x+3}$','$\\frac{x+4}{x+3}$','$\\frac{x-16}{x+12}$']],
  ]],
  ['ADVANCED_MATH', 'Nonlinear equations in one variable and systems of equations in two variables', [
    ['ALG.QUADRATIC_SOLVE','Positive root of a quadratic','equation','What is the positive solution of $x^2-49=0$?','7','The two roots are $-7$ and 7. The requested root is 7.'],
    ['ALG.RADICAL_EQUATIONS','Checking extraneous roots','equation','Solve $\\sqrt{x+6}=x$.','3','Squaring gives $x^2-x-6=0$, with candidates 3 and $-2$. The square root is nonnegative, so only 3 works.'],
    ['ALG.NONLINEAR_SYSTEMS','Tangency of a line and parabola','equation','For what value of $k$ do $y=x^2-6x+13$ and $y=2x+k$ have exactly one intersection?','-3','Equating gives $x^2-8x+13-k=0$, or $(x-4)^2=k+3$. Exactly one real solution occurs when $k+3=0$.'],
  ]],
  ['ADVANCED_MATH', 'Nonlinear functions', [
    ['FUNC.QUADRATIC','Evaluate a quadratic','equation','If $f(x)=x^2-3x$, what is $f(-2)$?','10','The square is 4, and $-3(-2)=6$. Their sum is 10.'],
    ['FUNC.EXPONENTIAL_MODELING','Interpret a growth factor','word_problem','A colony’s size after $t$ days is modeled by $P(t)=80(1.25)^t$. What is the daily percent increase?','25','A factor of 1.25 is 1 plus 0.25, so the increase is 25 percent per day.'],
    ['FUNC.QUADRATIC_FORMS','Recover a coefficient from symmetry','equation','The quadratic function $f(x)=ax^2+bx+5$ has zeros at $-1$ and 5. What is $f(2)$?','9','Write $f(x)=a(x+1)(x-5)$. From $f(0)=5$, get $a=-1$. Then $f(2)=-1(3)(-3)=9$.'],
  ]],
  ['PROBLEM_SOLVING_DATA_ANALYSIS', 'Ratios, rates, proportional relationships, and units', [
    ['NUM.RATIOS_RATES','Ratio scaling','word_problem','A paint mixture uses 2 cups of blue paint for every 5 cups of white paint. How many cups of white paint are needed for 6 cups of blue paint?','15','The blue amount triples, so the white amount triples to 15 cups.'],
    ['NUM.UNITS','Convert a flow rate','word_problem','A pump fills a tank at 270 liters per hour. How many liters does it deliver in 16 minutes?','72','The pump delivers $270/60=4.5$ liters per minute. Multiplying by 16 gives 72.'],
    ['NUM.RATIOS_RATES','Average speed over equal distances','word_problem','A cyclist travels 12 kilometers uphill at 8 kilometers per hour and returns along the same route at 24 kilometers per hour. What is the average speed, in kilometers per hour, for the trip?','12','The two legs take 1.5 and 0.5 hours. The 24-kilometer trip takes 2 hours, giving 12 kilometers per hour.'],
  ]],
  ['PROBLEM_SOLVING_DATA_ANALYSIS', 'Percentages', [
    ['NUM.PERCENT','Percent of a quantity','word_problem','A garden has 240 plants. If 15 percent are herbs, how many are herbs?','36','Multiply $240$ by $0.15$ to get 36.'],
    ['NUM.PERCENT','Recover the original price','word_problem','A coat costs 54 dollars after a 25 percent discount. What was its original price in dollars?','72','The sale price is 75 percent of the original. Divide 54 by 0.75 to get 72.'],
    ['NUM.PERCENT','Combine successive percentage changes','word_problem','A shop raises a price by 40 percent and later discounts the new price by 25 percent. By what percent is the final price greater than the original price?','5','The overall multiplier is $1.40(0.75)=1.05$, so the final price is 5 percent greater.'],
  ]],
  ['PROBLEM_SOLVING_DATA_ANALYSIS', 'One-variable data: Distributions and measures of center and spread', [
    ['STAT.CENTER','Median','data_list','What is the median of $2, 5, 9, 11, 18$?','9','The third value is the middle of the five sorted values.'],
    ['STAT.CENTER','Recover a missing value from a mean','data_list','Five values have a mean of 14. Four of the values are 8, 11, 16, and 19. What is the fifth value?','16','The five values sum to 70. The four given values sum to 54, leaving 16.'],
    ['STAT.VARIABILITY','Compare spread after a transformation','equation','A data set $B$ is formed by replacing each value $x$ in data set $A$ with $3x-7$. If $A$ has standard deviation 4, what is the standard deviation of $B$?','12','Adding a constant does not affect deviations from the mean. Multiplication by 3 scales each deviation by 3, so the standard deviation is 12.'],
  ]],
  ['PROBLEM_SOLVING_DATA_ANALYSIS', 'Two-variable data: Models and scatterplots', [
    ['STAT.REGRESSION','Use a prediction equation','equation','A model predicts $y=1.5x+2$. What is the predicted value when $x=8$?','14','Substitute 8 to obtain $1.5(8)+2=14$.'],
    ['STAT.REGRESSION','Calculate a residual','word_problem','A model predicts $\\hat y=2x+9$. An observed point is $(7,19)$. What is the residual, defined as observed value minus predicted value?','-4','The predicted value is 23. The residual is $19-23=-4$.'],
    ['STAT.SCATTERPLOTS','Extrapolation and association','word_problem','For households using 6 to 20 cubic meters of water monthly, a fitted line predicts cost from usage. Which conclusion is supported by the fitted line alone?','C','The fit describes the relationship among the observed usage values. It supplies neither causal evidence nor validation far beyond the observed range.',['The model must be accurate at 80 cubic meters.','Changing water usage causes every household’s bill to increase by the same amount.','The line can provide an estimate at 12 cubic meters.','Every household in the sample lies on the fitted line.']],
  ]],
  ['PROBLEM_SOLVING_DATA_ANALYSIS', 'Probability and conditional probability', [
    ['PROB.BASIC','Probability from counts','word_problem','A bag has 7 green and 13 purple tiles. One tile is selected at random. What is the probability that it is green?','0.35','There are 7 favorable tiles among 20 equally likely tiles, so the probability is $7/20=0.35$.'],
    ['PROB.CONDITIONAL','Conditional probability from a table','table','One student is selected at random from the survey. What is the probability that the student walks to school, given that the student is in Grade 11? $$\\begin{array}{c|rr}\\text{Grade}&\\text{Walks}&\\text{Other}\\\\ 10&14&26\\\\ 11&18&22\\end{array}$$','0.45','Restrict the denominator to Grade 11. Of its 40 students, 18 walk, giving $18/40=0.45$.'],
    ['PROB.COMPOUND','At least one without replacement','word_problem','A box contains 4 black and 6 white markers. Two markers are drawn without replacement. What is the probability of getting at least one black marker?','D','Subtract the probability that both are white: $1-(6/10)(5/9)=2/3$.',['$2/5$','$3/5$','$4/5$','$2/3$']],
  ]],
  ['PROBLEM_SOLVING_DATA_ANALYSIS', 'Inference from sample statistics and margin of error', [
    ['STAT.MARGIN_ERROR','Construct a margin-of-error interval','word_problem','A survey estimates that 61 percent of residents support a proposal, with a margin of error of 4 percentage points. What percent is the upper endpoint?','65','Add 4 percentage points to the estimate of 61 percent.'],
    ['STAT.SAMPLING','Identify the sampled population','word_problem','A random sample of students enrolled at one school is surveyed about lunch preferences. Which population is most directly represented by the sample?','B','The sampling frame contains students enrolled at that school. It does not represent people who could not have been selected.',['All students in the city','All students enrolled at that school','All students who buy lunch','All parents at that school']],
    ['STAT.INFERENCE','Interpret a confidence interval','word_problem','A random sample gives an estimated population proportion of 48 percent, with a margin of error of 5 percentage points. Which conclusion follows from the resulting interval?','D','The interval runs from 43 to 53 percent and includes 50 percent. It does not establish which side of 50 percent the population proportion lies on.',['The population proportion is exactly 48 percent.','The population proportion must be below 50 percent.','The sample proportion could be any value from 43 to 53 percent.','The interval includes a population proportion of 50 percent.']],
  ]],
  ['PROBLEM_SOLVING_DATA_ANALYSIS', 'Evaluating statistical claims: Observational studies and experiments', [
    ['STAT.STUDY_DESIGN','Identify an observational study','word_problem','A researcher records the sleep habits and quiz scores of students without changing their routines. What type of study is this?','A','The researcher measures existing behavior without assigning a treatment.',['An observational study','A randomized experiment','A controlled laboratory experiment','A simulation']],
    ['STAT.STUDY_DESIGN','Distinguish association from causation','word_problem','Students who choose to attend tutoring score higher on average than those who do not. Why does this comparison alone fail to show that tutoring caused the higher scores?','C','Students chose their groups. Motivation, prior performance, or other factors could differ between the groups.',['An average cannot compare groups.','The groups must contain the same number of students.','The groups may differ in factors other than tutoring.','Test scores cannot be used in a study.']],
    ['STAT.STUDY_DESIGN','Separate random sampling and assignment','word_problem','Volunteers from one gardening club are randomly assigned to use one of two fertilizers. Which statement best describes what the design supports?','B','Random assignment supports causal comparison for the study participants. Volunteer recruitment from one club does not support broad population generalization.',['It supports neither causal comparison nor generalization.','It supports causal comparison for the participants, with limited generalization.','It supports generalization to all gardeners, but no causal comparison.','It guarantees each fertilizer will perform the same way for all gardeners.']],
  ]],
  ['GEOMETRY_TRIGONOMETRY', 'Area and volume', [
    ['GEO.AREA','Triangle area','figure_description','A triangle has a base of 12 centimeters and a perpendicular height of 7 centimeters. What is its area in square centimeters?','42','Use half of base times height: $12(7)/2=42$.'],
    ['GEO.VOLUME','Cylinder volume','figure_description','A cylinder has radius 3 meters and height 8 meters. Its volume is $k\\pi$ cubic meters. What is $k$?','72','The volume is $\\pi r^2h=\\pi(3^2)(8)=72\\pi$.'],
    ['GEO.VOLUME','Volume scale factor','figure_description','Two solid cones are similar. The smaller cone’s volume is 54 cubic centimeters. The larger cone’s radius is $5/3$ times the smaller cone’s radius. What is the larger cone’s volume in cubic centimeters?','250','Volume scales by the cube of the linear factor. Thus $54(5/3)^3=250$.'],
  ]],
  ['GEOMETRY_TRIGONOMETRY', 'Lines, angles, and triangles', [
    ['GEO.ANGLES_LINES','Supplementary angles','figure_description','Two adjacent angles form a straight line. One measures $68^\\circ$. What is the measure, in degrees, of the other?','112','The measures sum to 180 degrees. Subtract 68 to obtain 112.'],
    ['GEO.SIMILARITY','Corresponding sides of similar triangles','figure_description','Triangles $ABC$ and $DEF$ are similar, with vertices corresponding in the listed order. If $AB=8$, $DE=12$, and $BC=10$, what is $EF$?','15','The scale factor from $ABC$ to $DEF$ is $12/8=1.5$. Apply it to $BC$ to get $EF=15$.'],
    ['GEO.ANGLES_LINES','Triangle exterior angle','figure_description','An exterior angle of a triangle measures $124^\\circ$. Its two remote interior angles differ by $18^\\circ$. What is the measure, in degrees, of the larger remote angle?','71','The two remote angles sum to 124. The larger is $(124+18)/2=71$.'],
  ]],
  ['GEOMETRY_TRIGONOMETRY', 'Right triangles and trigonometry', [
    ['TRIG.RIGHT_TRIANGLE','Identify a sine ratio','figure_description','In a right triangle, the side opposite acute angle $A$ is 8 and the hypotenuse is 17. Which is $\\sin A$?','A','Sine is opposite divided by hypotenuse.',['$8/17$','$15/17$','$8/15$','$17/8$']],
    ['TRIG.SPECIAL_TRIANGLES','Side length in a 30-60-90 triangle','figure_description','The hypotenuse of a right triangle is 26 and one angle measures $30^\\circ$. What is the length of the side opposite that angle?','13','In a 30-60-90 triangle the short leg is half the hypotenuse.'],
    ['TRIG.RIGHT_TRIANGLE','Relate complementary angle ratios','figure_description','Acute angles $A$ and $B$ belong to the same right triangle. If $\\tan A=5/12$, which equals $\\sin B$?','C','Take the opposite and adjacent legs for $A$ as 5 and 12. The hypotenuse is 13, and the side opposite $B$ is 12.',['$5/13$','$5/12$','$12/13$','$13/12$']],
  ]],
  ['GEOMETRY_TRIGONOMETRY', 'Circles', [
    ['GEO.CIRCLE_MEASURE','Circumference coefficient','figure_description','A circle has diameter 18. Its circumference is $k\\pi$. What is $k$?','18','Circumference is diameter times $\\pi$.'],
    ['GEO.CIRCLE_EQUATIONS','Recover the radius','equation','A circle has equation $(x-4)^2+(y+2)^2=49$. What is its radius?','7','The right side is the square of the radius.'],
    ['GEO.CIRCLE_EQUATIONS','Find an intersection from a general circle equation','equation','The circle $x^2+y^2-8x+6y=0$ crosses the $x$-axis at the origin and one other point. What is the $x$-coordinate of the other point?','8','Set $y=0$ and factor $x^2-8x=x(x-8)=0$. The nonzero root is 8.'],
  ]],
];

// Additional structures for the pilot, outside the minimum 57 coverage cells.
export const extras = [
  ['ALGEBRA','Linear equations in one variable',3,['ALG.LINEAR_EQ_1VAR','Clear denominators','equation','If $\\frac{x-2}{4}+\\frac{x+2}{6}=6$, what is $x$?','14.8','Multiply by 12 to get $3(x-2)+2(x+2)=72$. This simplifies to $5x-2=72$, so $x=74/5=14.8$.']],
  ['PROBLEM_SOLVING_DATA_ANALYSIS','One-variable data: Distributions and measures of center and spread',3,['STAT.DATA_DISPLAYS','Read frequencies from a bar chart','text_chart','The chart shows books read, with one mark per student. What is the mode of the number of books read? $$\\begin{array}{r|l}0&**\\\\1&***\\\\2&*****\\\\3&**\\end{array}$$','2','The row with the most marks corresponds to 2 books, the most frequent value.']],
  ['GEOMETRY_TRIGONOMETRY','Circles',3,['GEO.CIRCLE_MEASURE','Sector as a fraction of a circle','figure_description','A circular garden has radius 6 meters. A sector of the garden has a central angle of $120^\\circ$. Its area is $k\\pi$ square meters. What is $k$?','12','The sector covers $120/360=1/3$ of the circle. One-third of $36\\pi$ is $12\\pi$.']],
];
