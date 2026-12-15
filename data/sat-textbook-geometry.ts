import type { Chapter } from "./sat-textbook.ts";
import { rightTriangles } from "./sat-textbook-illustrated.ts";

export const geometryReadings: Chapter[] = [
  {
    slug: "area-and-volume",
    title: "Area and volume",
    skill: "Area and volume",
    skillCode: null,
    relatedVideoSkills: ["GEO.AREA", "GEO.SURFACE_AREA", "GEO.VOLUME", "GEO.MODELING"],
    related: ["similarity-and-scale", "unit-conversions", "circles"],
    intro: "Count square units on a base and stack layers of cubes to measure volume.",
    sections: [
      {
        title: "How many cubes fit in one layer?",
        text: "A box has a floor 3 cm long and 2 cm wide. Six squares of side 1 cm cover that floor. Place one unit cube on each square and you have the first layer. Add another layer to double the volume while the floor area stays at 6 square centimeters.",
        diagram: "cubeLayers",
      },
      {
        title: "Find the perpendicular height",
        text: "A triangle has area $bh/2$, where $h$ is perpendicular to the selected base. A prism or cylinder has volume $Bh$, where $B$ is base area. A cone or pyramid has volume $Bh/3$. For composite figures, add pieces that do not overlap, or subtract cutouts from the whole.",
      },
      {
        title: "Scale by dimension",
        text: "When every length is multiplied by $k$, area is multiplied by $k^2$ and volume by $k^3$. For changes to only one dimension, substitute in the formula directly. Doubling a cylinder’s height alone doubles its volume.",
      },
    ],
    example: {
      title: "Build the box in layers",
      question: "A rectangular box is 3 cm long, 2 cm wide and 2 cm tall. Find its base area and volume.",
      steps: [
        "Multiply the two floor dimensions. The base area is $3\\cdot2=6$ square centimeters.",
        "Two layers fit because the box is 2 cm tall. Each layer holds six cubes of side 1 cm.",
        "There are $6\\cdot2=12$ cubes. Each fills one cubic centimeter, so the volume is $12\\,\\text{cm}^3$.",
      ],
    },
    moreExamples: [{
      title: "Scale a cylinder in all dimensions",
      question: "A cylinder has radius $4$ cm and height $9$ cm. A similar cylinder has radius $6$ cm. Find the larger volume.",
      steps: [
        "The smaller volume is $\\pi(4^2)(9)=144\\pi$ cubic centimeters.",
        "The linear scale factor is $6/4=3/2$.",
        "Multiply by $(3/2)^3=27/8$. The larger volume is $486\\pi$ cubic centimeters.",
      ],
    }],
    pitfall: "A slanted side is not the height unless it is perpendicular to the base.",
    lesson: {
      quick: {
        question: "How many 1 cm squares cover a 3 cm by 2 cm floor?",
        choices: [
          { text: "$3$", feedback: "3 counts the squares in one row." },
          { text: "$5$", feedback: "Multiply the row length by the number of rows." },
          { text: "$6$", correct: true, feedback: "Two rows of three make six squares." },
          { text: "$12$", feedback: "12 counts cubes in two layers." },
        ],
      },
      review: [
        {
          question: "Which unit measures volume?",
          choices: [
            { text: "$\\text{cm}^3$", correct: true, feedback: "A cubic centimeter is a cube with 1 cm edges." },
            { text: "$\\text{cm}^2$", feedback: "Square centimeters measure area." },
            { text: "$\\text{cm}$", feedback: "Centimeters measure length." },
            { text: "Degrees", feedback: "Degrees measure angles here." },
          ],
        },
        {
          question: "A prism has base area 5 square meters and height 4 meters. What is its volume in cubic meters?",
          choices: [
            { text: "$9$", feedback: "Multiply the base area by the height." },
            { text: "$10$", feedback: "There are four layers of height 1 meter." },
            { text: "$5$", feedback: "This is the area of the base." },
            { text: "$20$", correct: true, feedback: "Four layers of 5 cubic meters give 20 cubic meters." },
          ],
        },
        {
          question: "A cylinder has volume 30 cubic units. What is the volume of a cone with the same base and height?",
          choices: [
            { text: "$30$", feedback: "The cone fills only one third as much space." },
            { text: "$10$", correct: true, feedback: "Divide 30 by 3 to get 10." },
            { text: "$15$", feedback: "Use one third of the cylinder’s volume." },
            { text: "$90$", feedback: "The cone is smaller, so divide by 3." },
          ],
        },
      ],
      takeaways: [
        "Area counts square units and volume counts cubic units.",
        "For a prism or cylinder, multiply the base area by the perpendicular height.",
        "A cone or pyramid fills one third of the corresponding cylinder or prism with the same base and height.",
      ],
    },
    check: {
      question: "A cone has base area $45$ square meters and height $8$ meters. Find its volume.",
      solution: "Use $Bh/3=45(8)/3=120$ cubic meters.",
    },
  },
  {
    slug: "lines-angles-and-triangles",
    title: "Lines, angles, and triangles",
    skill: "Lines, angles, and triangles",
    skillCode: "GEO.ANGLES_LINES",
    relatedVideoSkills: ["GEO.TRIANGLES"],
    related: ["similarity-and-scale", "right-triangles-and-trigonometry", "radians-and-arcs"],
    intro: "Use straight lines and triangle angles to find a missing angle in two ways.",
    sections: [
      {
        title: "What happens when you extend a side?",
        text: "A triangle has angles of 30°, 90° and 60°. Extend the base past the 60° corner. The new outside angle and the 60° angle form a straight line, so their sum is 180°. The other two angles inside the triangle also fill the amount left after subtracting 60° from 180°.",
        diagram: "outsideAngle",
      },
      {
        title: "Use angle relationships",
        text: "Vertical angles are equal, and adjacent angles on a straight line add to $180^\\circ$. When parallel lines are cut by a transversal, corresponding angles and alternate interior angles are equal. The interior angles of a triangle add to $180^\\circ$. An exterior angle equals the sum of the two nonadjacent interior angles.",
      },
      {
        title: "Match similar triangles",
        text: "Two triangles are similar if two corresponding angle pairs are equal. Corresponding sides then share a single scale factor. Use the angle marks or vertex order to match sides, even if a drawing is rotated or reversed.",
      },
    ],
    example: {
      title: "Check an exterior angle two ways",
      question: "A triangle has angles 30°, 90° and 60°. Find the exterior angle next to the 60° angle.",
      steps: [
        "A straight line measures 180°. Subtract the inside angle to get $180^\\circ-60^\\circ=120^\\circ$.",
        "Now use the two inside angles away from that corner. Their sum is $30^\\circ+90^\\circ=120^\\circ$.",
        "Both methods give the same exterior angle because the three interior angles sum to 180°.",
      ],
    },
    moreExamples: [{
      title: "Match sides in similar triangles",
      question: "Triangles $ABC$ and $PQR$ are similar in that order. If $AB=10$, $PQ=15$, and $QR=21$, find $BC$.",
      steps: [
        "Match $AB$ with $PQ$ and $BC$ with $QR$.",
        "The factor from $ABC$ to $PQR$ is $15/10=1.5$.",
        "Divide $21$ by $1.5$ to get $BC=14$.",
      ],
    }, {
      title: "Follow a transversal",
      question: "A line crosses two parallel lines. Two same-side interior angles measure $(3x+10)$ and $(2x+20)$ degrees. Find both.",
      steps: [
        "Same-side interior angles are supplementary. Set $5x+30=180$ to obtain $x=30$.",
        "Substitution gives 100 and 80 degrees. Their sum checks the straight-angle relationship.",
      ],
    }],
    pitfall: "Keep side ratios in the same direction. If a ratio starts with the smaller triangle, the next ratio should too.",
    lesson: {
      quick: {
        question: "An interior angle is 60°. How large is the adjacent exterior angle?",
        choices: [
          { text: "$60^\\circ$", feedback: "These two angles must fill a straight angle." },
          { text: "$30^\\circ$", feedback: "30° would complete a right angle." },
          { text: "$180^\\circ$", feedback: "180° is the total of both angles." },
          { text: "$120^\\circ$", correct: true, feedback: "Subtract 60° from 180°." },
        ],
      },
      review: [
        {
          question: "Two angles in a triangle are 40° and 70°. Find the third.",
          choices: [
            { text: "$110^\\circ$", feedback: "110° is the sum of the known angles." },
            { text: "$70^\\circ$", correct: true, feedback: "Subtract the known sum of 110° from 180°." },
            { text: "$30^\\circ$", feedback: "Use the total of all three angles." },
            { text: "$90^\\circ$", feedback: "A triangle need not have a right angle." },
          ],
        },
        {
          question: "Two lines cross. An angle is 55°. What is the angle directly opposite it?",
          choices: [
            { text: "$55^\\circ$", correct: true, feedback: "Vertical angles have equal measures." },
            { text: "$125^\\circ$", feedback: "125° is the adjacent angle." },
            { text: "$35^\\circ$", feedback: "The two angles need not sum to 90°." },
            { text: "$110^\\circ$", feedback: "Doubling the given angle is unnecessary." },
          ],
        },
        {
          question: "Triangles $ABC$ and $DEF$ are similar in that order. Which side matches $BC$?",
          choices: [
            { text: "$DE$", feedback: "This matches $AB$." },
            { text: "$DF$", feedback: "This matches $AC$." },
            { text: "$EF$", correct: true, feedback: "The order pairs $B$ with $E$ and $C$ with $F$." },
            { text: "$AB$", feedback: "Choose a side of the second triangle." },
          ],
        },
      ],
      takeaways: [
        "Adjacent angles on a straight line add to 180°.",
        "An exterior angle is the sum of the two nonadjacent interior angles.",
        "Use matching angles to identify corresponding sides in similar triangles.",
      ],
    },
    moreChecks: [{
      question: "Two perpendicular lines form a right angle. A ray splits it into angles of 34 degrees and $x$ degrees. Find $x$.",
      solution: "The pieces total 90 degrees, so $x=90-34=56$.",
    }],
    check: {
      question: "A triangle has an exterior angle of $130^\\circ$. One nonadjacent interior angle is $48^\\circ$. Find the other.",
      solution: "The two nonadjacent angles sum to $130^\\circ$, so the missing angle is $82^\\circ$.",
    },
  },
  rightTriangles,
  {
    slug: "circles",
    title: "Writing and reading circle equations",
    skill: "Circles",
    skillCode: "GEO.CIRCLE_EQUATIONS",
    relatedVideoSkills: ["GEO.CIRCLES"],
    related: ["radians-and-arcs", "completing-the-square", "motions-on-the-coordinate-plane"],
    intro: "Read a circle’s center and radius, then write an equation using the distance to the center.",
    sections: [
      {
        title: "Which points stay on the circle?",
        text: "Start at the center $(2,1)$. Move three units right to $(5,1)$ or three units up to $(2,4)$. Both points are on the same circle. For any point $(x,y)$ on it, the horizontal and vertical changes are $x-2$ and $y-1$. The Pythagorean theorem says their squares must add to $3^2$.",
        diagram: "circleDistance",
      },
      {
        title: "Connect arcs, sectors, and angles",
        text: "Circumference is $2\\pi r$ and area is $\\pi r^2$. For a central angle of $\\theta$ degrees, multiply the full circumference or area by $\\theta/360$ to get arc length or sector area, respectively. A tangent line is perpendicular to the radius at the point of tangency.",
      },
      {
        title: "Read the equation of a circle",
        text: "The equation $(x-h)^2+(y-k)^2=r^2$ gives center $(h,k)$ and radius $r$. If the equation is expanded, group the $x$ and $y$ terms and complete each square, adding the same quantities to both sides.",
      },
    ],
    example: {
      title: "Turn a radius into an equation",
      question: "Write the equation of a circle centered at $(2,1)$ with radius 3. Does $(2,4)$ lie on it?",
      steps: [
        "Subtract each center coordinate from the matching variable. The changes are $x-2$ and $y-1$.",
        "The squared distance is 9, so the equation is $(x-2)^2+(y-1)^2=9$.",
        "At $(2,4)$ the changes are 0 and 3. Since $0^2+3^2=9$, the point lies on the circle.",
      ],
    },
    moreExamples: [{
      title: "Complete two squares to find a center",
      question: "Find the center and radius of $x^2+y^2-6x+4y=12$.",
      steps: [
        "Add $9$ to complete the $x$ square and $4$ to complete the $y$ square.",
        "The result is $(x-3)^2+(y+2)^2=25$.",
        "The center is $(3,-2)$ and the radius is $5$.",
      ],
    }],
    pitfall: "The right side in standard form is $r^2$. Take its square root to get the radius.",
    lesson: {
      quick: {
        question: "What is the radius if the squared distance from the center is 9?",
        choices: [
          { text: "$9$", feedback: "The radius is the square root of 9." },
          { text: "$3$", correct: true, feedback: "A radius of 3 gives $3^2=9$." },
          { text: "$6$", feedback: "6 is the diameter here." },
          { text: "$81$", feedback: "Take a square root instead of squaring again." },
        ],
      },
      review: [
        {
          question: "What is the center of $(x-4)^2+(y+2)^2=25$?",
          choices: [
            { text: "$(-4,2)$", feedback: "Set each expression inside parentheses to zero." },
            { text: "$(4,2)$", feedback: "The expression $y+2$ vanishes at $-2$." },
            { text: "$(4,-2)$", correct: true, feedback: "At $(4,-2)$ both coordinate differences are zero." },
            { text: "$(0,0)$", feedback: "The shifts move the center away from the origin." },
          ],
        },
        {
          question: "Which point lies on the circle $x^2+y^2=16$?",
          choices: [
            { text: "$(0,0)$", feedback: "This is the center." },
            { text: "$(2,0)$", feedback: "The sum of squares is only 4." },
            { text: "$(4,4)$", feedback: "The two squares add to 32." },
            { text: "$(0,4)$", correct: true, feedback: "The squares add to $0+16=16$." },
          ],
        },
        {
          question: "The radius doubles from 3 to 6. What is the new right side in standard form?",
          choices: [
            { text: "$36$", correct: true, feedback: "Square the new radius to get $6^2=36$." },
            { text: "$6$", feedback: "This is the new radius before squaring." },
            { text: "$12$", feedback: "This gives the new diameter." },
            { text: "$18$", feedback: "Doubling the radius quadruples its square." },
          ],
        },
      ],
      takeaways: [
        "Subtract the center coordinates inside the squares.",
        "The right side in standard form is the radius squared.",
        "Substitute a point to check whether it lies on the circle.",
      ],
    },
    moreChecks: [{
      question: "Write the equation of the circle centered at $(-2,5)$ through $(1,9)$.",
      solution: "The squared radius is $3^2+4^2=25$. The equation is $(x+2)^2+(y-5)^2=25$.",
    }],
    check: {
      question: "Find the length of a $60^\\circ$ arc in a circle of radius $9$.",
      solution: "The arc is $1/6$ of the circumference, so the length is $(1/6)(18\\pi)=3\\pi$.",
    },
  },
];
