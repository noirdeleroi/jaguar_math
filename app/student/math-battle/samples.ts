// Standalone, unscored examples. Never include practice bank keys in the preview.
type Sample = {
  name: string;
  short: string;
  prompt: string;
  choices?: string[];
  answer: string;
  explanation: string;
  cpuCorrect: boolean;
};

export const samples: Sample[] = [
  {
    name: "Math Words", short: "Words",
    prompt: "In the expression 6x + 9, what does “coefficient of x” mean?",
    choices: ["The number added to 6x", "The number multiplying x", "The value of x", "The whole expression"],
    answer: "The number multiplying x",
    explanation: "6x means 6 times x. The coefficient is 6. The 9 is the constant.",
    cpuCorrect: false,
  },
  {
    name: "Basics", short: "Basics",
    prompt: "If x − 5 = 7, what is the value of x?",
    choices: ["2", "−2", "12", "35"], answer: "12",
    explanation: "Add 5 to both sides. That gives x = 7 + 5 = 12.",
    cpuCorrect: true,
  },
  {
    name: "SAT Foundations", short: "SAT Easy",
    prompt: "If 3x + 4 = 25, what is the value of 2x?",
    choices: ["7", "14", "21", "42"], answer: "14",
    explanation: "Subtract 4 to get 3x = 21. Divide by 3 to find x = 7. The question asks for twice that value.",
    cpuCorrect: false,
  },
  {
    name: "SAT Standard", short: "Standard",
    prompt: "One gym charges $24 to join and $5 per visit. Another charges $8 to join and $7 per visit. After how many visits are the total costs equal?",
    answer: "8",
    explanation: "Set 24 + 5x = 8 + 7x. The $16 difference in joining fees closes by $2 per visit, so x = 8.",
    cpuCorrect: true,
  },
  {
    name: "SAT Challenge", short: "Challenge",
    prompt: "For what value of k does the equation k(3x − 2) = 15x + 8 have no solution?",
    answer: "5",
    explanation: "The x terms must cancel, so 3k = 15 and k = 5. That leaves −10 = 8, which is impossible.",
    cpuCorrect: false,
  },
];

export function checkAnswer(sample: Sample, input: string) {
  if (sample.choices) return sample.choices.includes(input) ? input === sample.answer : null;
  // Both numeric samples ask for whole numbers. Avoid rounding long decimals to the key.
  const text = input.trim().replace("−", "-").replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
  return text.replace(/^\+/, "").replace(/^0+(?=\d)/, "").replace(/\.0*$/, "") === sample.answer;
}

export function roundResult(correct: boolean, cpuCorrect: boolean) {
  if (correct === cpuCorrect) {
    return { you: 100, cpu: 100, message: correct ? "Both correct! Both shields held." : "Both missed. No HP lost." };
  }
  return correct
    ? { you: 100, cpu: 80, message: "Only you got it right. CPU loses 20 HP." }
    : { you: 80, cpu: 100, message: "Only the CPU got it right. You lose 20 HP." };
}
