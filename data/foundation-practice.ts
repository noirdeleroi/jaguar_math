import type { PracticeQuestion } from "./sat-textbook.ts";

// Three sets per lesson. Keep each set's five decisions in the same order.
function choice(slot: number, question: string, options: [string, string, string, string],
  hint: string, solution: string): PracticeQuestion {
  const [answer, ...choices] = options;
  choices.splice(slot % 4, 0, answer);
  return { question, choices, answer, hint, solution };
}

function numeric(question: string, answer: number, hint: string, solution: string): PracticeQuestion {
  return { question, answer, hint, solution };
}

const fraction = (a: number, b: number) => `$${a}/${b}$`;

function factors(i: number) {
  const row = i+4;
  const total = row*(row+1);
  const step = i+5;
  const prime = [11,17,23][i];
  const last = [3,5,7][i];
  const seats = [36,42,56][i];
  const rows = [4,6,7][i];
  return [
    choice(i+1, `Which number is a factor of ${total}?`,
      [String(row), String(row-1), String(row+2), String(row+3)],
      "Try dividing the total by each proposed factor.",
      `${row} rows of ${row+1} make ${total} with nothing left over.`),
    numeric(`What is the first multiple of ${step} strictly greater than ${4*step+1}?`, 5*step,
      `Count forward in steps of ${step}.`,
      `Four steps reach ${4*step}. One more step reaches ${5*step}, the first value above ${4*step+1}.`),
    choice(3-i, "Which of these numbers is prime?",
      [String(prime), String(prime-1), String(prime+1), String(prime+4)],
      "Test small divisors such as 2 and 3. A prime has exactly two positive factors.",
      `${prime} is prime. Its two neighbors are even, and ${prime+4} is divisible by 3.`),
    numeric(`A prime factor is hidden in $${12*last}=2\\times2\\times3\\times p$. What is $p$?`, last,
      "Multiply the visible factors, then divide the whole number by that product.",
      `The visible factors give 12. Dividing ${12*last} by 12 gives ${last}.`),
    choice(i, `A theater arranges ${seats} seats in ${rows} equal rows. Which equation gives the number $s$ of seats in one row?`,
      [`$${rows}s=${seats}$`, `$s+${rows}=${seats}$`, `$${seats}s=${rows}$`, `$s=${rows}\\times${seats}$`],
      "Each row adds the same number of seats to the total.",
      `Rows times seats per row gives the total. Each row has ${seats/rows} seats, and $${rows}\\times${seats/rows}=${seats}$.`),
  ];
}

function common(i: number) {
  const n = i+3;
  const period = i+2;
  const kits = i+4;
  const short = [4,6,8][i];
  const long = [6,9,12][i];
  const d = [3,4,5][i];
  return [
    choice(i+2, `What is the greatest common factor of ${2*n} and ${3*n}?`,
      [String(n), "1", String(2*n), String(6*n)],
      "Look for the largest number that divides both totals evenly.",
      `The numbers are 2 and 3 times ${n}. Since 2 and 3 share no larger factor than 1, the GCF is ${n}.`),
    numeric(`What is the least common multiple of ${3*period} and ${4*period}?`, 12*period,
      `List the multiples of ${4*period} until you reach a multiple of ${3*period}.`,
      `The first three are ${4*period}, ${8*period} and ${12*period}. Only the last divides evenly by ${3*period}.`),
    numeric(`A coach has ${3*kits} red bands and ${5*kits} blue bands. How many identical kits can the coach make at most if all bands must be used?`, kits,
      "The number of kits must divide both color counts.",
      `The GCF is ${kits}. Each kit has 3 red and 5 blue bands. Those counts have no further common factor above 1.`),
    choice(i, `Two lights flash together now. One flashes every ${short} seconds and the other every ${long} seconds. How many seconds until the next shared flash?`,
      [String(short*3), String(long), String(short+long), String(short*long)],
      "Compare the next few times for each light.",
      `The first light flashes after ${short}, ${short*2} and ${short*3} seconds. The second flashes after ${long} and ${long*2} seconds. The first match is ${long*2}.`),
    choice(3-i, `What is the smallest positive denominator that works for both $1/${2*d}$ and $1/${5*d}$?`,
      [String(10*d), String(d), String(7*d), String(10*d*d)],
      "Find the smallest number that both denominators divide.",
      `Five groups of ${2*d} equal two groups of ${5*d}. The first multiple of ${5*d} is too small to work, so ${10*d} is the least common denominator.`),
  ];
}

function reduce(i: number) {
  const k = i+3;
  const a = i+2;
  const b = a+1;
  const m = i+4;
  const green = i+2;
  const total = (green+1)*m;
  return [
    choice(i, `Which fraction equals $${6*a}/${6*b}$ in simplest form?`,
      [fraction(a,b), fraction(2*a,2*b), fraction(a,6*b), fraction(b,a)],
      "A correct choice must be equivalent and fully reduced.",
      `Divide the numerator and denominator by 6. The result $${a}/${b}$ has consecutive counts, so no factor larger than 1 divides both.`),
    numeric(`If $${k*m}/${k*7}=x/7$, what is $x$?`, m,
      "How did the denominator change?",
      `The denominator was divided by ${k}. Divide ${m*k} by ${k} too, giving ${m}.`),
    choice(i+1, "Which fraction is already in simplest form?",
      [fraction(k,k+1), fraction(2*k,2*k+2), fraction(k,3*k), fraction(3*k,3*k+3)],
      "Check both counts for a common factor larger than 1.",
      `The counts in $${k}/${k+1}$ differ by one. The other choices have common factors of 2, ${k} or 3.`),
    choice(i+2, `Which fraction equals $\\frac{${m}+2}{${m}+4}$?`,
      [fraction(m+2,m+4), fraction(2,4), fraction(m+4,m+2), fraction(2,m+4)],
      "Add the terms in each part before looking for common factors.",
      `The numerator is ${m+2} and the denominator is ${m+4}. The added ${m}s cannot cancel.`),
    numeric(`A box contains ${m} yellow and ${green*m} green tiles. Write the fraction that are green in simplest form. What is its denominator?`, green+1,
      "Use the total number of tiles for the original denominator.",
      `There are ${total} tiles. Divide both counts in $${green*m}/${total}$ by ${m} to get $${green}/${green+1}$. The requested denominator is ${green+1}.`),
  ];
}

function powers(i: number) {
  const n = 5+i;
  const b = 3+i;
  const edge = [9,12,11][i];
  const side = [4,6,8][i];
  const area = n*n+3;
  return [
    choice(i+3, "Which of these numbers is a perfect square?",
      [String(n*n), String(n*n-2), String(n*n+1), String(n*n+4)],
      "Try products of equal integers.",
      `$${n}\\times${n}=${n*n}$. The remaining numbers lie between consecutive squares.`),
    numeric(`What is $${b}^3$?`, b**3,
      "Multiply three copies of the base.",
      `$${b}\\times${b}=${b*b}$. Multiply by ${b} again to get ${b**3}.`),
    choice(i, `A square patio has area ${edge*edge} square meters. How long is one side in meters?`,
      [String(edge), String(edge*2), String(edge*edge), String(edge*edge/2)],
      "Find a length whose square equals the area.",
      `A side length of ${edge} meters gives $${edge}\\times${edge}=${edge*edge}$ square meters.`),
    choice(i+2, `Between which two consecutive integers does $\\sqrt{${area}}$ lie?`,
      [n,n-1,n+1,n+2].map(x => `${x} and ${x+1}`) as [string, string, string, string],
      "Find the square just below the given number and the next one above it.",
      `Since $${n*n}<${area}<${(n+1)**2}$, the root lies between ${n} and ${n+1}.`),
    numeric(`A solid cube is built with ${side**3} identical unit blocks. How many blocks are along one edge?`, side,
      "Look for three equal factors of the total.",
      `Each layer has ${side*side} blocks. There are ${side} layers because $${side}^3=${side**3}$, so each edge is ${side} blocks long.`),
  ];
}

export const arithmeticSets = {
  factors: [0,1,2].map(factors),
  common: [0,1,2].map(common),
  reduce: [0,1,2].map(reduce),
  powers: [0,1,2].map(powers),
};
