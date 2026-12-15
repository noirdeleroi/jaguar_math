// Compare decimals and integer fractions exactly, including negative answers.
export function matchesCalculatorAnswer(input: string, expected: number) {
  const value = input.trim().replaceAll("−", "-");
  if (value.length > 36) return false;
  const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(value);
  if (!fraction && !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value)) return false;

  const decimal = (s: string) => {
    const [whole, digits = ""] = s.split(".");
    return [BigInt(whole + digits), BigInt("1" + "0".repeat(digits.length))];
  };
  const [n, d] = fraction ? [BigInt(fraction[1]), BigInt(fraction[2])] : decimal(value);
  const [target, scale] = decimal(String(expected));
  return d !== BigInt(0) && n * scale === target * d;
}
