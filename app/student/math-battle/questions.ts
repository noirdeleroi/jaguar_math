// Original linear-equation material for the server. Family indices are stable within a level.
export type Question = {
  id: string;
  family: number;
  prompt: string;
  choices?: string[];
  answer: string;
  hint: string;
  explanation: string;
};

type Value = number | string;
function q(prompt: string, key: Value, hint: string, explanation: string, ...others: Value[]) {
  const answer = String(key);
  return { prompt, answer, hint, explanation, choices: others.length ? [answer, ...others.map(String)] : undefined };
}

// n ranges from 3 to 12. Each variant preserves the intended operations.
export function questions(level: number, n: number): Question[] {
  const a = n + 2;
  const b = 3 * n;
  const c = 2 * n;
  const p = n * n;
  const words = [
    [`${n}x + 2`, "coefficient", n, 2, "x", n + 2, "Look for multiplication.", `${n} multiplies x.`],
    [`${a}x + ${n}`, "constant term", n, a, "x", `${a}x`, "Which part stays fixed?", `${n} has no variable attached.`],
    [`${n}x = ${b}`, "variable", "x", n, b, "=", "Find the unknown.", "The letter x stands for the unknown number."],
  ] as const;
  const banks = [
    () => [
      ...words.map(([expr, term, key, f, g, h, hint, why]) => q(`In ${expr}, which is the ${term}?`, key, hint, why, f, g, h)),
      q(`Which expression means “${n} less than twice x”?`, `2x − ${n}`, "Start with twice x.", `Subtract ${n} from 2x.`, `${n} − 2x`, `2(x − ${n})`, `2x + ${n}`),
      q(`Which expression means “the quotient of x and ${n}”?`, `x / ${n}`, "Think of dividing into equal groups.", "Quotient means the result of division, in the order given.", `${n} / x`, `${n}x`, `x + ${n}`),
      q(`Which statement is an equation involving ${n} and x?`, `x + ${n} = 0`, "An equation states equality.", "The equals sign connects two expressions of equal value.", `${n}x`, `x > ${n}`, `x + ${n}`),
      q(`Which phrase describes ${n}(x + 2)?`, `${n} times the sum of x and 2`, "Check what the parentheses group.", `Both x and 2 are multiplied by ${n}.`, `2 more than ${n} times x`, `${n} more than twice x`, `${n} times the difference of x and 2`),
      q(`What does “solve ${n}x = 12 for x” mean?`, "Find the value that makes the equation true", "Think about substituting your result.", "The solution makes both sides equal.", "Identify the coefficient", "Write the left side only", "Change the equal sign"),
      q(`Which operation is the inverse of adding ${n}?`, `Subtracting ${n}`, "How would you undo the change?", `Adding and subtracting ${n} restores the original value.`, `Adding ${n}`, `Dividing by ${n}`, `Multiplying by ${n}`),
      q(`If x = ${n} is a solution, what does “substitute” mean?`, `Replace x with ${n}`, "You already know the value of x.", "Substitution puts the known value wherever x appears.", `Multiply x by ${n}`, `Subtract ${n} from x`, `Divide x by ${n}`),
    ],
    () => [
      q(`x + 2 = ${a}. Find x.`, n, "Undo addition.", `Subtract 2 from ${a}.`, a + 2, a, -n),
      q(`x − ${n} = 2. Find x.`, a, "Undo subtraction.", `Add ${n} to 2.`, 2 - n, n, c),
      q(`3x = ${b}. Find x.`, n, "Undo multiplication.", `Divide ${b} by 3.`, b, b + 3, -n),
      q(`x / 2 = ${n}. Find x.`, c, "Undo division.", `Multiply ${n} by 2.`),
      q(`−x = ${n}. Find x.`, -n, "Which number has this opposite?", "Multiply both sides by −1.", n, 0, c),
      q(`If x = ${n}, what is x + 5?`, n + 5, "Replace x first.", `${n} + 5 = ${n + 5}.`),
      q(`Combine like terms. What is the coefficient of x in ${n}x + 2x?`, a, "Add the coefficients.", `${n} groups of x plus 2 more make ${a} groups.`),
      q(`A box has ${b} pencils. You take out ${n}. How many are left?`, c, "Subtract the number removed.", `${b} − ${n} = ${c}.`),
      q(`Which value makes 2 + x = ${n} true?`, n - 2, "Try each value in place of x.", `2 + ${n - 2} = ${n}.`, n, a, -n),
      q(`Each ticket costs $${n}. What do 4 tickets cost in dollars?`, 4*n, "Multiply the unit price by the count.", `4 × ${n} = ${4*n}.`),
    ],
    () => [
      q(`If 3x + 2 = ${b+2}, what is x?`, n, "Subtract 2 first.", `3x = ${b}, so x = ${n}.`, b, a, -n),
      q(`If 2(x − 1) = ${c}, what is x?`, n+1, "Divide both sides by 2 first.", `x − 1 = ${n}. Add 1.`, n-1, n, c+1),
      q(`If x / 3 + 2 = ${a}, what is x?`, b, "Isolate the quotient.", `x / 3 = ${n}. Multiply by 3.`),
      q(`A taxi charges $4 plus $2 per mile. A trip costs $${c+4}. How many miles was it?`, n, "Remove the fixed fee.", `The distance cost $${c}. Divide by 2.`),
      q(`If 4x = ${4*n}, what is x + 7?`, n+7, "Find x, then add 7.", `x = ${n}, so x + 7 = ${n+7}.`, n, 4*n+7, n-7),
      q(`If 5x = 4x + ${a}, what is x?`, a, "Collect the x terms on the left.", `Subtracting 4x leaves x = ${a}.`),
      q(`A tank starts with ${b+1} liters. It loses 3 liters per minute. After how many minutes will 1 liter remain?`, n, "How many liters must leave?", `${b} liters leave at 3 liters per minute.`),
      q(`If ${a} − x = 2, what is x?`, n, "Add x to both sides.", `${a} = 2 + x, so x = ${n}.`, -n, a, a+2),
      q(`Which equation models a total of $${b+5} for x notebooks at $3 each plus $5 shipping?`, `3x + 5 = ${b+5}`, "Shipping is charged once.", "The notebook cost is 3x. Add the fixed shipping charge.", `5x + 3 = ${b+5}`, `3(x + 5) = ${b+5}`, `3x − 5 = ${b+5}`),
      q(`The average of x and 2 is ${n}. What is x?`, c-2, "The sum is twice the average.", `x + 2 = ${c}. Subtract 2.`),
    ],
    () => [
      q(`If 5x + 7 = 2x + ${b+7}, what is 2x?`, c, "Collect like terms before solving.", `3x = ${b}, so x = ${n}. Double it.`, n, b, -c),
      q(`A gym charges $${c+8} plus $3 per visit. Another charges $8 plus $5 per visit. After how many visits are the costs equal?`, n, "Find the difference in fees and the savings per visit.", `The $${c} gap closes by $2 per visit.`),
      q(`If (x + 2) / 3 = (x + ${a}) / 6, what is x?`, n-2, "Multiply both sides by 6.", `2x + 4 = x + ${a}, so x = ${n-2}.`),
      q(`A rectangle has perimeter ${4*n+6}. Its length exceeds its width by 3. What is its width?`, n, "Use width w and length w + 3.", `2w + 2(w + 3) = ${4*n+6}, so 4w = ${4*n}.`),
      q(`If 4(2x − 1) + 3 = ${4*n+3}, what is 2x − 1?`, n, "Keep the parentheses together.", `Subtract 3 and divide by 4. The group equals ${n}.`, b, 4*n, n+1),
      q(`The equation 2(x + k) = ${c+10} has solution x = 5. What is k?`, n, "Replace x with 5.", `5 + k = ${n+5}. Subtract 5.`),
      q(`A price including 20% tax is $${12*n}. What was the original price in dollars?`, 10*n, "The final price is 120% of the original.", `Divide ${12*n} by 1.2 to get ${10*n}.`),
      q(`If 3(x − ${n}) = 5(x + ${n}), what is x?`, -4*n, "Expand both sides and watch the signs.", `3x − ${b} = 5x + ${5*n}. Thus −2x = ${8*n}.`),
      q(`Three consecutive integers have sum ${b+3}. What is the smallest?`, n, "The middle number equals the average.", `The middle is ${n+1}, so the smallest is ${n}.`),
      q(`A trapezoid has area ${4*(n+5)}, height 8 and one base of length 5. Using A = h(b + c) / 2, find the other base.`, n, "Substitute the area and height.", `4(5 + c) = ${4*(n+5)}, so c = ${n}.`),
    ],
    () => [
      q(`For what k does k(2x − 1) = ${c}x + 3 have no solution?`, n, "Match the x coefficients, then check the constants.", `2k = ${c}. At k = ${n}, −${n} ≠ 3, so there is no solution.`, c, -3, -c),
      q(`For what k is ${n}(3x + 2) − k = ${b}x − 5 true for every x?`, c+5, "The variable terms already match.", `Equate constants. ${c} − k = −5, so k = ${c+5}.`),
      q(`If (x − ${n}) / 4 + (x + ${n}) / 3 = ${n}, what is 7x?`, 11*n, "Multiply by 12 before expanding.", `3(x − ${n}) + 4(x + ${n}) = ${12*n}. Subtract ${n} to get 7x = ${11*n}.`),
      q(`The solution to a(x − 3) + ${n+1} = 2x + ${5*n-1} is x = 7. What is a?`, n+3, "Substitute the prescribed solution.", `4a + ${n+1} = ${5*n+13}. Subtract ${n+1} and divide by 4.`),
      q(`A printer charges $${n} per book plus a fixed setup fee. A revised order costs $${p+n} less with the same fee. How many fewer books were ordered?`, n+1, "Subtract the two cost equations to eliminate the fixed fee.", `The fee cancels. Each book removed saves $${n}, so divide ${p+n} by ${n}.`, c, n, p),
      q(`The equations 2x − 7 = ${c-7} and 3(x + k) = ${6*n} have the same solution. What is k?`, n, "Use the first equation in the second.", `x = ${n}. Then x + k = ${c}, giving k = ${n}.`),
      q(`For any positive t, the equation t(x − ${n}) = ${c}t has solution x = r. What is r − 1?`, b-1, "What can you divide by since t is positive?", `Divide by t. Then x − ${n} = ${c}, so r = ${b}.`),
      q(`A tank is one-third full. Adding ${n} liters makes it three-quarters full. What is five times its capacity in liters?`, 12*n, "Find the fraction of the tank that was added.", `The increase is 5/12 of capacity C. Thus 5C = 12 × ${n}.`),
      q(`If (4x + 3) / 5 = (2x + ${c+3}) / 5, what is 6(2x + 1) + 3?`, 12*n+9, "Both fractions have the same denominator. Compare their numerators.", `4x + 3 = 2x + ${c+3}, so 2x = ${c}. Then 6(${c} + 1) + 3 = ${12*n+9}.`),
      q(`For which value of k does (k + 1)x + ${n} = ${a}x + ${n} fail to have exactly one solution?`, n+1, "When do the equations on the two sides become identical?", `k + 1 = ${a}, so k = ${n+1}. All real x then work.`, n, a, -a),
    ],
  ];
  return banks[level - 1]().map((item, family) => ({ ...item, family, id: `linear-${level}-${family}-${n}` }));
}
