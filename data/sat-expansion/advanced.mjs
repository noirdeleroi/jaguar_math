import { question as q } from "./question.mjs";

export const advanced = {
  expressions(n) {
    const f = "ALG.FACTORING",
      powers = "ALG.EXPONENT_RULES",
      rational = "ALG.RATIONAL_EXPRESSIONS";
    return [
      q(
        powers,
        "Combine a product and a quotient",
        `For $a>0$, $a^{${n + 4}}a^3/a^2=a^k$. What is $k$?`,
        n + 5,
        `Add the exponents in the product and subtract 2 for division: $${n + 4}+3-2=${n + 5}$.`,
      ),
      q(
        f,
        "Read the constant from factors",
        `When $(x-${n})(x+${n + 3})$ is expanded, what is the constant term?`,
        -n * (n + 3),
        `The constant is the product $(-${n})(${n + 3})$.`,
        [n * (n + 3), 3, -3],
        "Quadratics",
      ),
      q(
        f,
        "Complete the square",
        `The expressions $x^2+${2 * n}x+7$ and $(x+${n})^2+c$ are identical. What is $c$?`,
        7 - n * n,
        `Expanding the square gives constant ${n * n}. Set $${n * n}+c=7$.`,
        [7 + n * n, -n * n, n * n],
        "Quadratics",
      ),
      q(
        rational,
        "Evaluate after canceling",
        `For $x\\ne ${n}$, let $g(x)=(x^2-${n * n})/(x-${n})$. What is $g(${n + 2})$?`,
        2 * n + 2,
        `Factor the numerator as $(x-${n})(x+${n})$. Cancel the common factor and substitute ${n + 2}.`,
      ),
      q(
        f,
        "Match two polynomial forms",
        `For all $x$, $(2x+a)(x-${n})=2x^2+5x+b$. Find $b$.`,
        -n * (2 * n + 5),
        `The linear coefficient is $a-${2 * n}=5$, so $a=${2 * n + 5}$. The constant is $-${n}a$.`,
        [],
        "Quadratics",
      ),
      q(
        powers,
        "Rational exponent identity",
        `For $x>0$, $(x^{3/2})^{${2 * n + 2}}/x^{${n}}=x^r$. What is $r$?`,
        2 * n + 3,
        `Multiply the exponents to get ${3 * n + 3} and subtract ${n} for the denominator.`,
      ),
    ];
  },

  nonlinearEquations(n) {
    const root = "ALG.QUADRATIC_SOLVE",
      system = "ALG.NONLINEAR_SYSTEMS";
    return [
      q(
        root,
        "Zeros from factored form",
        `One solution of $(x+${n})(x-${n + 4})=0$ is negative. What is the other solution?`,
        n + 4,
        `A zero product requires a zero factor. The second factor vanishes at $x=${n + 4}$.`,
        [],
        "Quadratics",
      ),
      q(
        root,
        "A repeated root",
        `The equation $x^2-${2 * n}x+${n * n}=0$ has one real solution. What is it?`,
        n,
        `The left side factors as $(x-${n})^2$. Its only zero is ${n}.`,
        [-n, 2 * n, n * n + 1],
        "Quadratics",
      ),
      q(
        "ALG.RADICAL_EQUATIONS",
        "Isolate a square root",
        `Solve $\\sqrt{2x+${n * n}}=${n + 2}$.`,
        2 * n + 2,
        `Both sides are nonnegative. Squaring gives $2x+${n * n}=${(n + 2) ** 2}$, so $x=${2 * n + 2}$.`,
      ),
      q(
        root,
        "Use product of roots",
        `The roots of $2x^2+bx-${2 * n * (n + 3)}=0$ include $-${n}$. Find the other root.`,
        n + 3,
        `The product of the roots is $-${n * (n + 3)}$. Divide by $-${n}$ to obtain ${n + 3}.`,
        [-n - 3, n * (n + 3), -n * (n + 3)],
        "Quadratics",
      ),
      q(
        system,
        "Line tangent to a parabola",
        `For which value of $b$ does $y=${2 * n}x+b$ intersect $y=x^2+3$ at exactly one point?`,
        3 - n * n,
        `Equating the functions and completing the square gives $(x-${n})^2=b+${n * n - 3}$. One intersection requires the right side to equal zero.`,
        [],
        "Quadratics",
      ),
      q(
        root,
        "Two distinct integer roots",
        `A monic quadratic has two real roots whose sum is ${2 * n + 2} and whose difference is 4. What is its constant coefficient?`,
        (n - 1) * (n + 3),
        `The midpoint of the roots is ${n + 1}. Moving 2 either way gives ${n - 1} and ${n + 3}. Their product is the constant coefficient.`,
        [],
        "Quadratics",
      ),
    ];
  },

  nonlinearFunctions(n) {
    const quad = "FUNC.QUADRATIC_FORMS",
      exp = "FUNC.EXPONENTIAL_MODELING";
    return [
      q(
        quad,
        "Read a minimum from vertex form",
        `What is the minimum value of $f(x)=3(x-${n})^2-${2 * n + 1}$?`,
        -2 * n - 1,
        `The squared term reaches zero at $x=${n}$. The remaining constant is $-${2 * n + 1}$.`,
        [n, 2 * n + 1, -n],
        "Quadratics",
      ),
      q(
        exp,
        "Growth over two periods",
        `A culture starts with ${5 * n} cells and triples each hour. How many cells does the model predict after two hours?`,
        45 * n,
        `Two hours give two growth factors of 3: $${5 * n}\\cdot3^2=${45 * n}$.`,
      ),
      q(
        quad,
        "Symmetry of equal outputs",
        `A parabola has axis of symmetry $x=${n + 3}$. One point on it is $(${n},8)$. What is the other $x$-coordinate where $y=8$?`,
        n + 6,
        `The given point is 3 units left of the axis. Its reflection is 3 units right, at $x=${n + 6}$.`,
        [n + 3, n, 2 * n + 6],
        "Quadratics",
      ),
      q(
        exp,
        "Recover an initial amount",
        `A substance halves in mass every 3 hours. After 9 hours its mass is ${n + 2} grams. What was its initial mass in grams?`,
        8 * (n + 2),
        `Nine hours is three half-lives. Reverse the change by multiplying ${n + 2} by $2^3$.`,
      ),
      q(
        quad,
        "Fit a parabola from a vertex and a point",
        `A quadratic has vertex $(${n},4)$ and passes through $(${n + 2},${4 * n + 4})$. Find its value at $x=${n - 1}$.`,
        n + 4,
        `Write $f(x)=a(x-${n})^2+4$. The second point gives $4a+4=${4 * n + 4}$, so $a=${n}$. One unit from the vertex, $f=${n}+4$.`,
        [],
        "Quadratics",
      ),
      q(
        "FUNC.QUADRATIC",
        "Maximum area under a constraint",
        `A rectangle has perimeter ${8 * n + 4} centimeters. Its width can vary continuously. What is its greatest possible area in square centimeters?`,
        (2 * n + 1) ** 2,
        `Adjacent sides sum to ${4 * n + 2}. Their product is greatest when they are equal, so both sides measure ${2 * n + 1} centimeters.`,
        [],
        "Quadratics",
      ),
    ];
  },
};
