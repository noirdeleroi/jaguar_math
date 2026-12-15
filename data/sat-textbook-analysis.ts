import type { Chapter } from "./sat-textbook.ts";

export const scatterplotModels: Chapter = {
  slug: "choosing-a-scatterplot-model",
  title: "Choosing a model for a scatterplot",
  skill: "Two-variable data: Models and scatterplots",
  practiceTopic: "Choosing a model for a scatterplot",
  skillCode: null,
  leadVideo: { title: "Choosing a linear, quadratic or exponential model | Math Rescue", url: "https://www.youtube.com/watch?v=x08fgxixyCY" },
  relatedVideoSkills: ["STAT.SCATTERPLOTS", "STAT.REGRESSION"],
  related: ["two-variable-data", "reading-regression-residuals", "matching-nonlinear-graphs", "exponential-growth-and-decay"],
  intro: "A runner records the distance covered at the end of each minute. Does each minute add about the same distance, or is the runner speeding up? The shape of the scatterplot helps you choose a rule for predicting the next reading.",
  sections: [
    {
      title: "Follow the gaps between the dots and the curve",
      text: "Try three models on the same six measurements. The gold segments show vertical prediction errors. A useful model keeps the gaps small across the whole plot. Look for runs of points above or below the curve, even if the curve passes through a few dots.",
      diagram: "modelErrors",
    },
    {
      title: "Compare equal steps in the input",
      text: "When the inputs increase by 1, compare successive outputs. A line adds a fixed amount. A quadratic adds amounts that themselves change by a fixed nonzero amount. An exponential multiplies by the same positive factor. Real measurements usually follow these patterns only approximately.",
      table: {
        headers: ["Rule", "Outputs", "Clue"],
        rows: [["Linear", "3, 6, 9, 12", "Add 3"], ["Quadratic", "1, 4, 9, 16", "Add 3, 5, 7"], ["Exponential", "2, 4, 8, 16", "Double"]],
        caption: "Each row uses four equally spaced input values.",
      },
    },
    {
      title: "Use the sign of a residual",
      text: "A residual equals the observed value minus the predicted value. A dot above the curve gives a positive residual. A dot below gives a negative one. A U-shaped pattern of residuals suggests that a straight line missed some curvature.",
    },
    {
      title: "Choose between two models that both rise",
      text: "Rising faster can describe a quadratic or an exponential. Compare differences and ratios, then check actual predictions. If a question asks for the smallest total absolute error, add the sizes of the gaps. Opposite signs should not cancel. A close fit within the data can still give an unreliable prediction far outside it.",
    },
  ],
  example: {
    title: "Recognize a steady rate",
    question: "After 1, 2, 3 and 4 minutes, a runner has covered 101, 199, 302 and 398 meters. Which simple model fits?",
    steps: [
      "The successive increases are 98, 103 and 96 meters. They are all close to 100.",
      "Try $d=100t$. The residuals are 1, $-1$, 2 and $-2$ meters. A line gives small errors on both sides.",
    ],
  },
  moreExamples: [
    {
      title: "Distinguish a bend from repeated multiplication",
      question: "At inputs 0 through 4, the outputs are 2, 5, 10, 17 and 26. Would $y=2(2^x)$ or $y=x^2+2x+2$ fit better?",
      steps: [
        "The increases are 3, 5, 7 and 9. Each increase is 2 greater than the last, a quadratic clue.",
        "The quadratic gives all five outputs. The exponential gives 2, 4, 8, 16 and 32. It undershoots in the middle and overshoots at the end.",
      ],
    },
    {
      title: "Compare the size of errors",
      question: "Model A has residuals $-4,0,4$. Model B has residuals $1,-1,1$. Which has the smaller total absolute error?",
      steps: [
        "Model A has total absolute error $4+0+4=8$. Its signed sum of zero hides two large misses.",
        "Model B has total absolute error $1+1+1=3$. Choose B by this measure.",
      ],
    },
  ],
  pitfall: "Check the spacing of the inputs first. If observations are taken at years 1, 2 and 5, the second change covers three times as much time as the first.",
  lesson: {
    quick: {
      question: "Dots generally fall as you move right. What does that suggest?",
      choices: [
        { text: "Positive association", feedback: "That would rise as you move right." },
        { text: "Negative association", correct: true, feedback: "Larger inputs tend to go with smaller outputs." },
        { text: "No variation", feedback: "The heights change as you move across." },
        { text: "Causation", feedback: "A pattern alone cannot establish a cause." },
      ],
    },
    review: [
      {
        question: "At equal steps the outputs are 5, 8, 11, 14. Which rule fits?",
        choices: [
          { text: "Double each time", feedback: "Doubling 5 would give 10." },
          { text: "Add 5", feedback: "The first change is only 3." },
          { text: "Add 3", correct: true, feedback: "Every neighboring pair differs by 3." },
          { text: "Subtract 3", feedback: "The outputs increase." },
        ],
      },
      {
        question: "A model predicts 12. The observed value is 9. What is the residual?",
        choices: [
          { text: "21", feedback: "Adding the values cannot show which was larger." },
          { text: "12", feedback: "That is the prediction." },
          { text: "3", feedback: "That reverses the subtraction." },
          { text: "$-3$", correct: true, feedback: "Observed minus predicted gives $9-12=-3$." },
        ],
      },
      {
        question: "At equal steps, which outputs suggest exponential growth?",
        choices: [
          { text: "3, 6, 12, 24", correct: true, feedback: "Each output is twice the previous one." },
          { text: "3, 6, 9, 12", feedback: "These add 3 each time." },
          { text: "1, 4, 9, 16", feedback: "These squares have constant second differences." },
          { text: "8, 6, 4, 2", feedback: "These decrease by 2." },
        ],
      },
    ],
    takeaways: [
      "Compare changes at equal input steps.",
      "Check the size and pattern of the residuals.",
      "Treat predictions outside the measured range cautiously.",
    ],
  },
  check: {
    question: "At $x=0,1,2,3$, outputs are 3, 6, 12 and 23. Compare $3(2^x)$ with $3+6x$ by total absolute error.",
    solution: "The exponential predicts 3, 6, 12 and 24, for total absolute error 1. The line predicts 3, 9, 15 and 21, for total $0+3+3+2=8$. The exponential fits these observations better.",
  },
};

export const combinedMeans: Chapter = {
  slug: "weighted-and-combined-means",
  title: "Weighted and combined means",
  skill: "One-variable data: Distributions and measures of center and spread",
  practiceTopic: "Weighted and combined means",
  skillCode: null,
  leadVideo: { title: "Calculating a combined mean | Magical Whiteboard Educational Channel", url: "https://www.youtube.com/watch?v=06uvz4uWoDI" },
  relatedVideoSkills: ["STAT.CENTER", "STAT.DATA_DISPLAYS"],
  related: ["one-variable-data", "reading-data-displays", "percentages", "sample-inference"],
  intro: "Two players average 60 points each, while six others average 80. The overall mean should be closer to 80 because six players contribute at that level. Recover each group’s total to see how much it contributes.",
  sections: [
    {
      title: "Give every player the same influence",
      text: "Compare the groups, their totals and the equal share. Each tile represents one player’s share of a group total. A group mean of 80 need not mean every player actually scored 80.",
      diagram: "groupTotals",
    },
    {
      title: "Turn each mean back into a total",
      text: "A mean is a total divided by a count. Multiply by the count to undo the division. For two nonempty groups with no overlap, add both totals and divide by the combined count.",
      table: {
        headers: ["Group", "Count", "Mean", "Total"],
        rows: [["A", "2", "60", "120"], ["B", "6", "80", "480"], ["All", "8", "75", "600"]],
        caption: "The overall mean of 75 lies between 60 and 80.",
      },
    },
    {
      title: "Use weights for scores or frequencies",
      text: "If a test counts for 70% of a grade, it contributes $0.70$ times its score. When weights sum to 1, add these contributions directly. A frequency is a count. Multiply every value by its frequency, add, then divide by the sum of the frequencies.",
      table: {
        headers: ["Mass (g)", "Books", "Total (g)"],
        rows: [["200", "3", "600"], ["300", "4", "1200"], ["600", "1", "600"]],
        caption: "Multiply each book mass by its frequency to find the mass of that group.",
      },
    },
    {
      title: "Work backward to a missing group",
      text: "Start with the grand total. Subtract the total for the known group, then divide the remaining total by the remaining count. A quick check is to put the groups back together and see whether the original mean returns.",
    },
  ],
  example: {
    title: "Combine a project and an exam",
    question: "A project score of 90 counts for 30% of a grade. The exam score of 70 counts for the rest. What is the grade?",
    steps: [
      "The project contributes $0.30(90)=27$ points. The exam contributes $0.70(70)=49$.",
      "The grade is $27+49=76$. It is closer to the more heavily weighted exam score.",
    ],
  },
  moreExamples: [
    {
      title: "Read a frequency table",
      question: "A shelf has three books weighing 200 g each, four weighing 300 g each and one weighing 600 g. What is the mean weight?",
      steps: ["The total is $3(200)+4(300)+600=2400$ grams.", "Count all $3+4+1=8$ books. The mean is $2400/8=300$ grams."],
    },
    {
      title: "Recover the other group’s mean",
      question: "The mean time for 12 runners is 25 minutes. Five average 18 minutes. What do the other seven average?",
      steps: [
        "The total time is $12(25)=300$ minutes. The first five account for $5(18)=90$.",
        "The remaining seven account for $300-90=210$ minutes, so their mean is $210/7=30$ minutes.",
        "Check that $90+7(30)=300$.",
      ],
    },
  ],
  pitfall: "Averaging two different group means gives each group half the influence. That works for equal group sizes. With unequal groups, count how many observations each mean represents.",
  lesson: {
    quick: {
      question: "Four scores have mean 7. What is their total?",
      choices: [
        { text: "7", feedback: "That is the equal share per score." },
        { text: "11", feedback: "Adding the count to the mean does not undo division." },
        { text: "1.75", feedback: "This divides the mean by 4 a second time." },
        { text: "28", correct: true, feedback: "Four equal shares of 7 total 28." },
      ],
    },
    review: [
      {
        question: "Two scores average 60 and six average 80. Which mean is closer to the combined mean?",
        choices: [
          { text: "60", feedback: "Only two scores are in this group." },
          { text: "80", correct: true, feedback: "The larger group contributes six of eight scores." },
          { text: "Equally close", feedback: "Equal influence would require equal group sizes here." },
          { text: "Neither can be compared", feedback: "The counts and means are enough to compare." },
        ],
      },
      {
        question: "A score of 80 carries 25% of the grade. How many grade points does it contribute?",
        choices: [
          { text: "20", correct: true, feedback: "One quarter of 80 is 20." },
          { text: "25", feedback: "That is the weight expressed as a percent." },
          { text: "60", feedback: "That uses the remaining 75%." },
          { text: "80", feedback: "That would apply a weight of 100%." },
        ],
      },
      {
        question: "A table lists 2 twice and 5 three times. What count goes below the total?",
        choices: [
          { text: "2", feedback: "There are two different values but five entries." },
          { text: "7", feedback: "That adds the values themselves." },
          { text: "5", correct: true, feedback: "Add the frequencies, $2+3=5$." },
          { text: "19", feedback: "That is the total of all five observations." },
        ],
      },
    ],
    takeaways: ["Group total equals count times mean.", "Add totals and counts separately.", "A combined mean stays between the group means."],
  },
  check: {
    question: "A class of 20 has a mean of 76. After five students join, the mean is 78. What is the mean of the five new scores?",
    solution: "The new total is $25(78)=1950$. The original total was $20(76)=1520$. The five new scores total 430, so their mean is $430/5=86$.",
  },
};
