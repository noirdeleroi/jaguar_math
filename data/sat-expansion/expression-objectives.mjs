import { question } from "./question.mjs";
import { objectiveBatches } from "./objective-batches.mjs";

const evaluate = "ALG.EXPRESSIONS";
const rewrite = "ALG.EQUIVALENT_EXPRESSIONS";
const math = text => "$" + text + "$";

function substitution(n) {
  const total = n*(n+3) + 2;
  const value = n*n + 2*n;
  const pairs = n+3;
  return [
    question(evaluate, "Collect terms with the same variable",
      `Which expression is equal to $${n+4}x+5-2x$?`, math(`${n+2}x+5`),
      `Subtract the two coefficients of $x$. The constant 5 stays separate, giving $${n+2}x+5$.`,
      [`${n+7}x`, `${n+6}x+5`, `${n+4}x+3`].map(math)),
    question(evaluate, "Translate a fixed fee and an item count",
      `A museum charges a group a single booking fee of 2 dollars plus ${n} dollars per visitor. What is the total cost in dollars for ${n+3} visitors?`,
      String(total), `The group pays the fee once. The cost is $2+${n}(${n+3})=${total}$ dollars.`,
      [total-2, (2+n)*(n+3), n+2].map(String)),
    question(evaluate, "Square a negative input",
      `What is the value of $x^2-2x$ when $x=-${n}$?`, String(value),
      `Use parentheses around the input. $(-${n})^2-2(-${n})=${n*n}+${2*n}=${value}$.`),
    question(evaluate, "Distribute a subtraction",
      `Which expression equals $10x-(${n}x-7)+2$ for all real values of $x$?`, math(`${10-n}x+9`),
      `Removing the parentheses gives $10x-${n}x+7+2$. Collecting terms gives $${10-n}x+9$.`,
      [`${10-n}x-5`, `${10+n}x-5`, `${10-n}x+5`].map(math)),
    question(evaluate, "Evaluate using two symmetric quantities",
      `If $a+b=${pairs}$ and $ab=${n*3}$, what is the value of $a^2+b^2+ab$?`,
      String(pairs**2-3*n),
      `Expand $(a+b)^2=a^2+2ab+b^2$. Subtract one copy of $ab$ to get $${pairs}^2-${3*n}=${pairs**2-3*n}$.`,
      [pairs**2, pairs**2-6*n, pairs**2+3*n].map(String)),
  ];
}

function structure(n) {
  const rate = 100-5*n;
  const half = n+1;
  const k = 2*n+3;
  return [
    question(rewrite, "Expose a shared factor",
      `Which expression is equivalent to $${n}x+${3*n}$?`, math(`${n}(x+3)`),
      `Both terms contain the factor ${n}. Dividing them by ${n} leaves $x$ and 3 inside the parentheses.`,
      [`${n}(x+${3*n})`, `${n}(x-3)`, `${n+3}x`].map(math)),
    question(rewrite, "Show the percent remaining",
      `An item priced at $p$ dollars is discounted by ${5*n}%. Which expression gives the sale price in dollars?`,
      math(`0.${rate}p`),
      `After the discount, the buyer pays $100-${5*n}=${rate}$ percent of the price. That is $0.${rate}p$.`,
      [`0.${5*n}p`, `1.${5*n}p`, `p-${5*n}`].map(math)),
    question(rewrite, "Collect a repeated expression",
      `Which expression equals $${n+4}(x-2)-3(x-2)$ for every $x$?`, math(`${n+1}(x-2)`),
      `Treat $x-2$ as a single quantity. There are $${n+4}-3=${n+1}$ copies left.`,
      [`${n+7}(x-2)`, `${n+1}x-2`, `${n+1}(x+2)`].map(math)),
    question(rewrite, "Match coefficients in a product",
      `For all real $x$, $(x+${n})(2x+3)=2x^2+kx+${3*n}$. What is $k$?`, String(k),
      `The two middle terms are $3x$ and $${2*n}x$. Together they give $${k}x$, so $k=${k}$.`),
    question(rewrite, "Reveal a minimum by completing the square",
      `Which equivalent form of $2x^2-${4*half}x+${2*half**2+5}$ shows its minimum value as a constant added to a nonnegative term?`,
      math(`2(x-${half})^2+5`),
      `The first two terms match $2(x-${half})^2$, which includes a constant of ${2*half**2}. The remaining constant is 5. The square vanishes at $x=${half}$, so the minimum is 5.`,
      [`2(x+${half})^2+5`, `2(x-${half})^2+${2*half**2+5}`, `2(x-${2*half})^2+5`].map(math)),
  ];
}

export function expressionBatches() {
  const skills = { [evaluate]: "Equivalent expressions", [rewrite]: "Equivalent expressions" };
  return objectiveBatches("ADVANCED_MATH", skills, [
    ["E1", "Simplify and evaluate expressions", substitution],
    ["E2", "Rewrite expressions to reveal structure", structure],
  ]);
}
