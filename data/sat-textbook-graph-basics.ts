import type { Chapter } from "./sat-textbook.ts";
import { check } from "./foundation-questions.ts";
import { graphSets } from "./graph-basics-practice.ts";

export const graphBasics: Chapter[] = [
  {
    slug: "plotting-points",
    title: "Plotting points on the coordinate plane",
    skillCode: null,
    leadVideo: { title: "Plotting points in all four quadrants · Math with Mr. J", url: "https://www.youtube.com/watch?v=pl9nSVzRWvA" },
    supplementaryVideos: [{ title: "Plotting points explained · Math with Mr. J", url: "https://www.youtube.com/watch?v=NCo1x2fOREY" }],
    foundationSets: graphSets.points,
    related: ["signed-integers", "understanding-slope", "motions-on-the-coordinate-plane"],
    intro: "A map puts the library at the center of town. A friend is three blocks west and two blocks north of the library. How can you send that location using just two numbers?",
    sections: [
      {
        title: "Start at the crossing",
        text: "The horizontal number line is the x-axis. The vertical number line is the y-axis. They meet at the origin, $(0,0)$. With east to the right and north at the top, moving west makes x negative and moving north makes y positive. Your friend is at $(-3,2)$.",
        diagram: "plotPoints",
      },
      {
        title: "Read across, then up or down",
        text: "In an ordered pair $(x,y)$, the first number gives horizontal position. Start at zero and go left for a negative x or right for a positive x. From there, go up for a positive y or down for a negative y. To read a plotted point, trace straight to each axis and read its label.",
      },
      {
        title: "Use the signs to check the region",
        text: "The axes divide the plane into four regions called quadrants. Start at the upper right and count counterclockwise. A point on either axis belongs to no quadrant.",
        table: {
          headers: ["Quadrant", "Location", "Example"],
          rows: [["I","Upper right","$(3,2)$"],["II","Upper left","$(-3,2)$"],["III","Lower left","$(-3,-2)$"],["IV","Lower right","$(3,-2)$"]],
          caption: "The first sign sets left or right. The second sets up or down.",
        },
      },
      {
        title: "What a zero tells you",
        text: "If $x=0$, the point stays on the y-axis. If $y=0$, it stays on the x-axis. The origin lies on both. Remember that the labels tell you how far one grid space goes. A space can represent more or less than one unit.",
      },
    ],
    example: {
      title: "Find the food stand",
      question: "On a map, the library is at the origin. Each unit is one block, with east to the right and north at the top. A stand is two blocks east and three blocks south of the library. What are its coordinates and quadrant?",
      steps: [
        "Start at $(0,0)$. Two blocks east give $x=2$.",
        "Three blocks south give $y=-3$. Write $(2,-3)$.",
        "The stand is below and to the right of the origin, in quadrant IV.",
      ],
    },
    moreExamples: [{
      title: "Move from a point away from the origin",
      question: "A piece starts at $(-4,1)$. Move it four units right and three down. Where does it land?",
      steps: [
        "Add 4 to the first coordinate. The new x is $-4+4=0$.",
        "Subtract 3 from the second coordinate. The new y is $1-3=-2$.",
        "The destination is $(0,-2)$, on the y-axis below the origin.",
      ],
    }],
    pitfall: "Swapping coordinates can change the location completely. In $(-3,2)$ the negative sign sends you left. In $(2,-3)$ it sends you down.",
    lesson: {
      quick: check("Which point is three units left and two up from the origin?", "C",
        ["$(3,2)$", "A positive first number moves right."], ["$(2,-3)$", "This moves right two and down three."],
        ["$(-3,2)$", "Negative three moves left and positive two moves up."], ["$(-3,-2)$", "The last number sends you down."]),
      review: [
        check("What is the y-coordinate of $(5,-4)$?", "B",
          ["5", "The first entry is the x-coordinate."], ["$-4$", "The second entry gives vertical position."],
          ["4", "Keep the sign because the point is below the x-axis."], ["$-5$", "Start with the second entry."]),
        check("Which point lies on the x-axis?", "A",
          ["$(6,0)$", "Its vertical coordinate is zero."], ["$(0,6)$", "This one lies on the y-axis."],
          ["$(6,6)$", "This point is six units above the x-axis."], ["$(-6,1)$", "A height of one keeps it above the axis."]),
        check("Which quadrant contains $(-2,-1)$?", "D",
          ["I", "Both coordinates in I are positive."], ["II", "The upper left requires positive y."],
          ["IV", "The lower right requires positive x."], ["III", "Two negative coordinates put the point in the lower left."]),
      ],
      takeaways: ["Read x first and y second.", "Use signs to check the quadrant.", "Zero in either position puts the point on an axis."],
    },
    check: { question: "A robot moves five units left and two up to reach $(-1,4)$. Where did it start?",
      solution: "Reverse both moves. Go five right to get $-1+5=4$, then two down to get $4-2=2$. The start was $(4,2)$." },
  },
  {
    slug: "understanding-slope",
    title: "Understanding slope",
    skillCode: null,
    leadVideo: { title: "How to find slope · Math with Mr. J", url: "https://www.youtube.com/watch?v=EgPpaT8Tb5I" },
    supplementaryVideos: [{ title: "A beginner’s guide to slope · Math with Mr. J", url: "https://www.youtube.com/watch?v=Azh3iWkexNA" }],
    foundationSets: graphSets.slope,
    related: ["plotting-points", "reading-graph-scales", "linear-functions", "parallel-and-perpendicular-lines"],
    intro: "A path climbs 2 meters while you travel 4 meters horizontally. A second path climbs 3 meters over 9 horizontal meters. Which path is steeper? Compare how much each climbs per horizontal meter.",
    sections: [
      {
        title: "Break the trip into two movements",
        text: "The slope of a straight line tells you how much y changes for each unit increase in x. The vertical change is the rise and the horizontal change is the run. Follow the dashed steps between the marked points. Divide rise by run to get slope.",
        diagram: "riseAndRunGrid",
      },
      {
        title: "Subtract in the same order",
        text: "Call the two points $(x_1,y_1)$ and $(x_2,y_2)$. Subtract the starting y from the ending y, then do the same for x. The slope is $m=(y_2-y_1)/(x_2-x_1)$ when the run is nonzero. Reversing both subtractions flips both signs, leaving the quotient unchanged.",
      },
      {
        title: "Check the direction",
        text: "Look from left to right. A rising line has positive slope. A falling line has negative slope. A horizontal line has zero rise and a nonzero run, so its slope is zero. On a vertical line the run is zero. You cannot divide by zero, so the slope is undefined.",
      },
      {
        title: "Compare steepness with units",
        text: "For the two paths, the slopes are $2/4=1/2$ and $3/9=1/3$. The first path climbs more per horizontal meter. With the same units, the larger absolute slope is steeper. For example, a slope of $-3$ represents a steeper descent than a slope of $-1$.",
      },
    ],
    example: {
      title: "Find a slope across the axes",
      question: "What is the slope from $(-2,3)$ to $(4,0)$?",
      steps: [
        "The rise is $0-3=-3$. The line falls as you go right.",
        "The run is $4-(-2)=6$. You travel two units to zero and another four to reach 4.",
        "Divide to get $-3/6=-1/2$. Every two units right go with one unit down.",
      ],
    },
    moreExamples: [{
      title: "Use slope to find a missing height",
      question: "A line through $(1,4)$ has slope $2/3$. What is y when $x=7$?",
      steps: [
        "The run is $7-1=6$. That is two groups of three horizontal units.",
        "Each group adds 2 to y, so the rise is 4. Add this to the starting height to get $4+4=8$.",
      ],
    }],
    pitfall: "If your answer is positive for a line falling from left to right, check the subtraction order. Both differences must start at the same point and end at the same point.",
    lesson: {
      quick: check("A line rises 6 units over a run of 3 units. What is its slope?", "B",
        ["$1/2$", "You divided run by rise. Put rise on top."], ["2", "Divide 6 by 3 to get 2 units up per unit right."],
        ["3", "This is the run alone."], ["9", "Use a quotient to find the change per unit."]),
      review: [
        check("Which slope describes a line falling from left to right?", "D",
          ["3", "A positive slope rises."], ["0", "A zero slope stays level."],
          ["$1/3$", "Even a small positive slope rises."], ["$-2$", "Each step right goes with two steps down."]),
        check("What is the slope through $(1,5)$ and $(4,5)$?", "C",
          ["5", "Five is the common height."], ["3", "Three is the horizontal change."],
          ["0", "The rise is zero and the run is three."], ["Undefined", "The run is nonzero, so division is possible."]),
        check("What is the slope through $(2,1)$ and $(2,4)$?", "A",
          ["Undefined", "Both points have x equal to 2, so the run is zero."], ["0", "A slope of zero requires equal heights."],
          ["3", "This is only the vertical change."], ["2", "The shared x-coordinate locates the vertical line."]),
      ],
      takeaways: ["Slope is vertical change divided by horizontal change.", "Use the same point order twice.", "Horizontal lines have slope zero. Vertical lines have undefined slope."],
    },
    check: { question: "Do $(0,1)$, $(2,4)$ and $(6,10)$ lie on one straight line?",
      solution: "The first slope is $(4-1)/(2-0)=3/2$. The next is $(10-4)/(6-2)=6/4=3/2$. The segments share a point and have the same slope, so yes." },
  },
  {
    slug: "reading-graph-scales",
    title: "Reading graph scales",
    skillCode: null,
    leadVideo: { title: "Working with scale on the Cartesian plane", url: "https://www.youtube.com/watch?v=dNb7lMBKYuU" },
    supplementaryVideos: [{ title: "Graph labels and scales · Khan Academy", url: "https://www.youtube.com/watch?v=IoPQtvXkde0" }],
    foundationSets: graphSets.scales,
    related: ["plotting-points", "understanding-slope", "matching-tables-and-graphs", "reading-data-displays"],
    intro: "A dot sits three spaces to the right and two spaces up. Could it represent six minutes and ten liters? Change the labels on the graph and watch what happens to the coordinates.",
    sections: [
      {
        title: "Read each axis separately",
        text: "A scale tells you the value of a distance on an axis. On a linear scale, equal gaps along the same axis represent equal changes. One horizontal gap might represent 2 minutes while one vertical gap represents 5 liters. Switch the labels below and read the same dot each time.",
        diagram: "axisScales",
      },
      {
        title: "Count the gaps",
        text: "When some tick marks have no numbers, pick two labels on the same axis. Subtract the smaller label from the larger, then divide by the number of equal gaps between them. From 10 to 30 with four gaps, each gap is worth $(30-10)/4=5$. The five marks read 10, 15, 20, 25 and 30.",
      },
      {
        title: "Start at the first visible value",
        text: "A graph may show only part of a scale. If the bottom label is 40 and each gap adds 5, the second mark above the bottom is $40+2(5)=50$. A cropped scale can make a small difference look large. Read the two values before comparing them.",
      },
      {
        title: "Use actual values for a rate",
        text: "To find slope, convert horizontal and vertical gaps into units first. If a graph rises two gaps of 5 liters over three gaps of 2 minutes, the rate is $10/6=5/3$ liters per minute. Changing the spacing of the labels can change the angle you see on the page.",
      },
    ],
    example: {
      title: "Read between labels",
      question: "A time axis has four equal gaps from 8 to 20 seconds. A marker is three gaps after 8. What time does it show?",
      steps: [
        "The total interval is $20-8=12$ seconds. Each gap is $12/4=3$ seconds.",
        "Three gaps add 9 seconds to the starting value. The marker reads $8+9=17$ seconds.",
        "One more gap takes you to 20, which checks the scale.",
      ],
    },
    moreExamples: [{
      title: "Read a tank graph",
      question: "The horizontal scale starts at zero and counts by 2 minutes. The vertical scale starts at 30 liters and counts by 5 liters. A point is four gaps right and three up. What does it mean?",
      steps: [
        "Four horizontal gaps give $4(2)=8$ minutes.",
        "Three vertical gaps add $3(5)=15$ liters to 30. The point is $(8,45)$.",
        "After 8 minutes the tank contains 45 liters. Its increase from the bottom label is 15 liters.",
      ],
    }],
    pitfall: "Five tick marks enclose four gaps. When finding the value of one step, count the spaces between labels. Check by stepping all the way to the next known number.",
    lesson: {
      quick: check("The labels are 0, 5, 10 and 15 at equal spacing. What is one gap worth?", "D",
        ["3", "There are three gaps. Find the value of each one."], ["4", "This counts the marks."],
        ["15", "This is the total change across all three gaps."], ["5", "Every pair of neighboring labels differs by 5."]),
      review: [
        check("Four equal gaps run from 20 to 60. What is one gap worth?", "A",
          ["10", "The change is 40. Four equal pieces give 10 each."], ["15", "Subtract the starting value before dividing."],
          ["8", "There are five marks but only four gaps."], ["40", "This is the entire span."]),
        check("The bottom label is 50. Each gap adds 2. What is three gaps above the bottom?", "C",
          ["6", "This is the increase. Add it to 50."], ["53", "Each gap adds two units."],
          ["56", "Start at 50 and add 6."], ["60", "This would take five gaps."]),
        check("From zero, move two gaps right at 3 per gap and one gap up at 10 per gap. What point is this?", "B",
          ["$(2,1)$", "These are gap counts. Convert both to axis values."], ["$(6,10)$", "Two threes give 6 and one ten gives 10."],
          ["$(10,6)$", "Write the horizontal value first."], ["$(6,3)$", "Use the vertical scale of 10 per gap."]),
      ],
      takeaways: ["Check the units and first label on each axis.", "Divide the label difference by the number of gaps.", "Use coordinate changes to calculate a rate."],
    },
    check: { question: "A graph rises from 80 to 88. Its bottom label is 78. What is the percent increase from the original value?",
      solution: "The actual change is $88-80=8$. Divide by the original value 80 to get $8/80=0.1$, a 10 percent increase. The bottom label does not affect this calculation." },
  },
];
