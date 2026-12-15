// For the Learn exercises only. See the College Board Bluebook directions, page 7.
// https://satsuite.collegeboard.org/media/pdf/english-sat-test-directions-bb.pdf#page=7
export function entryLimit(input: string) {
  return /^[-−]/.test(input) ? 6 : 5;
}

type EntryResult = { correct: boolean; message?: string };

export function checkSatEntry(input: string, expected: number): EntryResult {
  const value = input.replaceAll("−", "-");
  const limit = entryLimit(value);
  if (/\s/.test(value)) {
    return { correct: false, message: "Remove spaces. Convert a mixed number to an improper fraction or decimal first." };
  }
  if (!/^-?(?:\d+\/\d+|\d+|\d*\.\d+)$/.test(value)) {
    return { correct: false, message: "Enter one number. Use a slash for a fraction and leave out units, commas and extra symbols." };
  }
  if (value.length > limit) {
    return { correct: false, message: "This entry is too long. Simplify the fraction or use a decimal that fits." };
  }
  if (value.includes("/")) {
    const [n,d] = value.split("/").map(Number);
    if (d === 0) return { correct: false, message: "A fraction needs a nonzero denominator." };
    return { correct: n/d === expected };
  }
  const number = Number(value);
  if (number === expected) return { correct: true };
  if (!value.includes(".") || Math.sign(number) !== Math.sign(expected)) return { correct: false };

  // A shortened decimal must fill the available space. A leading zero uses one slot.
  const magnitude = value.replace(/^-/, "");
  const integerDigits = magnitude.indexOf(".");
  if (integerDigits > 1 && magnitude.startsWith("0")) return { correct: false };
  const factor = 10 ** (magnitude.length - integerDigits - 1);
  const scaled = Math.abs(expected) * factor;
  const digits = Number(magnitude.replace(".", ""));
  if (digits !== Math.trunc(scaled) && digits !== Math.round(scaled)) return { correct: false };
  if (value.length < limit) {
    return { correct: false, message: "Keep more digits. Use an exact fraction or fill the available space before rounding or cutting off the decimal." };
  }
  return { correct: true };
}
