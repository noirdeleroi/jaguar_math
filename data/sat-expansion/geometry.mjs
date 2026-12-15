import { question as q } from "./question.mjs";

export const geometry = {
  measurement(n) {
    const a = "GEO.AREA",
      v = "GEO.VOLUME";
    return [
      q(
        a,
        "Area of a trapezoid",
        `A trapezoid has parallel bases of ${n + 2} and ${n + 6} centimeters and a perpendicular height of 4 centimeters. Find its area in square centimeters.`,
        4 * n + 16,
        `Average the two base lengths to get ${n + 4} centimeters, then multiply by 4.`,
        [8 * n + 32, 2 * n + 8, 4 * n + 8],
      ),
      q(
        v,
        "Volume of a prism",
        `A rectangular prism measures ${n} by ${n + 1} by 3 inches. What is its volume in cubic inches?`,
        3 * n * (n + 1),
        `Multiply all three dimensions: $${n}(${n + 1})(3)$.`,
        [n * (n + 1), 3 * n * n, 3 * (n + 1) * (n + 1)],
      ),
      q(
        a,
        "Area of a border",
        `A square courtyard of side ${n + 4} meters surrounds a centered square garden of side ${n} meters. How many square meters lie outside the garden but inside the courtyard?`,
        8 * n + 16,
        `Subtract the garden's area from the courtyard's area: $${n + 4}^2-${n}^2=${8 * n + 16}$.`,
        [16, 8 * n + 8, (n + 4) ** 2],
      ),
      q(
        v,
        "Recover a cone's height",
        `A cone's volume is $${n * n * (n + 1)}\\pi$ cubic units and its radius is ${n} units. Find its height.`,
        3 * (n + 1),
        `Use $V=\\pi r^2 h/3$. Solving gives $h=3(${n * n * (n + 1)})/${n * n}=${3 * (n + 1)}$.`,
      ),
      q(
        v,
        "Compare similar solids",
        `Two similar storage bins have corresponding lengths in the ratio $2:3$. The smaller bin holds ${8 * n} liters. How many more liters can the larger bin hold?`,
        19 * n,
        `Volume scales by $(3/2)^3=27/8$. The larger capacity is ${27 * n} liters. Subtract ${8 * n}.`,
      ),
      q(
        a,
        "Infer area from a diagonal",
        `The diagonal of a square is $${2 * n}\\sqrt{2}$ centimeters. What is the area, in square centimeters, of a triangle formed by one diagonal and two sides of this square?`,
        2 * n * n,
        `The square's side is ${2 * n}, so its area is ${4 * n * n}. The diagonal splits that into two equal areas.`,
      ),
    ];
  },

  angles(n) {
    const a = "GEO.ANGLES_LINES",
      s = "GEO.SIMILARITY";
    return [
      q(
        a,
        "Third angle",
        `A triangle has angles measuring ${40 + n} and ${55 + n} degrees. How many degrees are in its third angle?`,
        85 - 2 * n,
        `Subtract both given angles from 180: $180-${40 + n}-${55 + n}$.`,
        [95 + 2 * n, 85 - n, 180 - 2 * n],
      ),
      q(
        a,
        "Vertical angles",
        `Two straight lines intersect. One angle measures ${6 * n + 12} degrees. What is the measure in degrees of the angle directly opposite it?`,
        6 * n + 12,
        `Vertical angles have equal measure, so the opposite angle also measures ${6 * n + 12} degrees.`,
      ),
      q(
        s,
        "Use a scale factor",
        `Corresponding sides of two similar triangles measure 6 and 9 cm. A different side of the smaller triangle measures ${2 * n} cm. How long is its corresponding side in the larger triangle, in cm?`,
        3 * n,
        `The large-to-small scale factor is $9/6=1.5$. Multiply ${2 * n} by that factor.`,
      ),
      q(
        a,
        "Isosceles exterior angle",
        `The exterior angle at the vertex between the equal sides of an isosceles triangle measures ${80 + 2 * n} degrees. Find either base angle in degrees.`,
        40 + n,
        `The exterior angle is the sum of the two equal remote base angles. Divide ${80 + 2 * n} by 2.`,
        [80 + 2 * n, 40 + 2 * n, 20 + n],
      ),
      q(
        s,
        "Use parallel cross sections",
        `In triangle $ABC$, points $D$ and $E$ lie on $AB$ and $AC$, and $DE$ is parallel to $BC$. If $AD=${n}$, $DB=${2 * n}$, and $BC=${6 * n + 3}$, find $DE$.`,
        2 * n + 1,
        `Triangles $ADE$ and $ABC$ are similar, with scale factor $AD/AB=1/3$. Divide ${6 * n + 3} by 3.`,
      ),
      q(
        a,
        "Transversal angle equations",
        `Two interior angles on the same side of a transversal cutting parallel lines measure $(3x+${n})$ and $(2x+${20 - n})$ degrees. What is the measure in degrees of the first angle?`,
        96 + n,
        `The two angles sum to 180, so $5x+20=180$ and $x=32$. Substitute into the first expression.`,
      ),
    ];
  },

  trig(n) {
    const t = "TRIG.RIGHT_TRIANGLE",
      special = "TRIG.SPECIAL_TRIANGLES";
    return [
      q(
        t,
        "Find a hypotenuse",
        `The legs of a right triangle have lengths ${3 * n} and ${4 * n}. What is its hypotenuse?`,
        5 * n,
        `The legs are a ${n}-fold scale of a 3–4–5 triangle. Equivalently, take the square root of $${3 * n}^2+${4 * n}^2$.`,
        [7 * n, n, 6 * n],
      ),
      q(
        special,
        "A square's diagonal",
        `A square has side length ${n + 1}. Its diagonal is $k\\sqrt{2}$. What is $k$?`,
        n + 1,
        `The diagonal is the hypotenuse of a 45–45–90 triangle. Its length is the side times $\\sqrt{2}$.`,
      ),
      q(
        t,
        "Height from a tangent ratio",
        `A ramp rises at an angle $\\theta$ with $\\tan\\theta=3/8$. For a horizontal distance of ${8 * n} meters, what is its vertical rise in meters?`,
        3 * n,
        `Tangent is rise divided by horizontal run. Multiply ${8 * n} by $3/8$.`,
      ),
      q(
        special,
        "Convert a long leg to a hypotenuse",
        `The longer leg of a 30–60–90 triangle is $${n + 2}\\sqrt{3}$. Find its hypotenuse.`,
        2 * (n + 2),
        `The side lengths are in the ratio $1:\\sqrt{3}:2$. The shorter leg is ${n + 2}, so double it.`,
        [n + 2, 3 * (n + 2), 4 * (n + 2)],
      ),
      q(
        t,
        "Read complementary ratios",
        `A right triangle has acute angles $A$ and $B$. If $\\sin A=5/13$ and the hypotenuse is ${13 * n}, find the length of the leg adjacent to angle $B$.`,
        5 * n,
        `The leg adjacent to $B$ is opposite $A$. Its length is $(5/13)(${13 * n})$.`,
      ),
      q(
        t,
        "Recover the gap between two heights",
        `Two guy wires are anchored at the same point ${12 * n} meters from a vertical mast and attach at different heights on it. Their lengths are ${13 * n} and ${15 * n} meters. How many meters apart are their attachment points?`,
        4 * n,
        `Using the Pythagorean theorem, the attachment heights are ${5 * n} and ${9 * n} meters, from the scaled 5–12–13 and 9–12–15 triangles. Subtract.`,
      ),
    ];
  },

  circles(n) {
    const m = "GEO.CIRCLE_MEASURE",
      e = "GEO.CIRCLE_EQUATIONS";
    return [
      q(
        m,
        "Radius from area",
        `A circle has area $${(n + 2) ** 2}\\pi$ square centimeters. Find its radius in centimeters.`,
        n + 2,
        `Divide the area by $\\pi$ and take the positive square root of ${(n + 2) ** 2}.`,
      ),
      q(
        e,
        "Read a center coordinate",
        `For the circle $(x+${n})^2+(y-${n + 3})^2=36$, what is the $x$-coordinate of the center?`,
        -n,
        `Standard form uses $(x-h)^2$. Here $h=-${n}$.`,
        [n, n + 3, -n - 3],
      ),
      q(
        m,
        "Fractional arc length",
        `An arc of a circle of radius ${3 * n} meters subtends 120 degrees at the center. The arc length is $k\\pi$ meters. Find $k$.`,
        2 * n,
        `Use one-third of the circumference $${6 * n}\\pi$ to get $${2 * n}\\pi$.`,
        [6 * n, 3 * n, n],
      ),
      q(
        e,
        "Radius from center and a point",
        `A circle centered at $(${n},2)$ passes through $(${4 * n},${4 * n + 2})$. Find the radius.`,
        5 * n,
        `The horizontal and vertical differences are ${3 * n} and ${4 * n}, so the distance is ${5 * n}.`,
      ),
      q(
        e,
        "Complete two squares",
        `The equation $x^2+y^2-${2 * n}x+6y=${4 * n + 7}$ represents a circle. Find the square of its radius.`,
        n * n + 4 * n + 16,
        `Add ${n * n} and 9 to complete the squares. The right-hand side becomes $${4 * n + 7}+${n * n}+9=${n * n + 4 * n + 16}$.`,
      ),
      q(
        m,
        "Infer a sector angle",
        `Two concentric circles have radii ${n} and ${n + 2}. A sector of the larger circle cuts out a piece of the ring between them with area $${n * (n + 1)}/3\\cdot\\pi$. How many degrees does the sector span?`,
        30 * n,
        `The ring area is $(${n + 2}^2-${n}^2)\\pi=${4 * (n + 1)}\\pi$. The piece occupies $${n}/12$ of the ring, so its angle is $360(${n}/12)$ degrees.`,
      ),
    ];
  },
};
