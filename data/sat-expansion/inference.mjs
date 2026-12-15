import { question as q } from "./question.mjs";

const campuses = [
  "chess club",
  "rowing club",
  "library association",
  "debate society",
  "garden club",
  "music society",
  "art collective",
  "community gym",
  "tennis club",
  "science society",
];

// Units, exposure, response, sampling frame, and pre-treatment confounder.
export const studies = [
  [
    "seedlings",
    "supplemental lighting",
    "weekly stem growth",
    "one nursery's seedlings",
    "Initial plant size",
  ],
  [
    "runners",
    "a coaching program",
    "race time",
    "one running club's roster",
    "Baseline fitness",
  ],
  [
    "classrooms",
    "a reading routine",
    "reading scores",
    "all classrooms in a district",
    "Prior reading achievement",
  ],
  [
    "farms",
    "drip irrigation",
    "crop yield",
    "all farms in one county",
    "Soil quality",
  ],
  [
    "libraries",
    "extended opening hours",
    "monthly visits",
    "all libraries in one region",
    "Neighborhood population density",
  ],
  [
    "cyclists",
    "a training schedule",
    "sprint speed",
    "one cycling league's roster",
    "Previous training volume",
  ],
  [
    "orchards",
    "a pruning method",
    "fruit mass per tree",
    "a cooperative's orchards",
    "Tree age",
  ],
  [
    "cafeterias",
    "a new menu layout",
    "vegetable purchases",
    "a district's cafeterias",
    "Baseline demand for vegetables",
  ],
  [
    "workshops",
    "a scheduling system",
    "weekly output",
    "all workshops in one industrial park",
    "Staff experience",
  ],
  [
    "teams",
    "a passing drill",
    "pass completion rate",
    "all teams in one league",
    "Prior team skill",
  ],
];

export const inference = {
  sampleInference(n) {
    const margin = "STAT.MARGIN_ERROR",
      estimate = "STAT.INFERENCE";
    return [
      q(
        margin,
        "Lower bound of an estimate",
        `A poll estimates support at ${45 + n}% with a margin of error of 4 percentage points. What is the lower endpoint in percent?`,
        41 + n,
        `Subtract 4 points from ${45 + n}%.`,
        [45 + n, 49 + n, 41 + n - 4],
      ),
      q(
        estimate,
        "Estimate a population count",
        `In a simple random sample of 100 members, ${3 * n + 7} use the club's morning sessions. Based on the sample proportion, how many out of the club's 2,000 members are estimated to use them?`,
        20 * (3 * n + 7),
        `Estimate the count by multiplying 2,000 by the sample proportion $${3 * n + 7}/100$.`,
      ),
      q(
        margin,
        "Recover the margin",
        `A confidence interval centered on a survey estimate runs from ${33 + n}% to ${37 + 3 * n}%. What is the margin of error in percentage points?`,
        n + 2,
        `The width is ${2 * n + 4} percentage points. The margin is half that width.`,
        [2 * n + 4, 35 + 2 * n, n + 4],
      ),
      q(
        "STAT.SAMPLING",
        "Match a sampling frame",
        `A team wants to estimate the proportion of all ${campuses[n - 2]} members who commute by bike. Which sample gives each member an equal chance of selection?`,
        "A simple random sample drawn from the complete membership roster",
        "The roster covers the target population, and simple random selection gives each member the same chance.",
        [
          "Everyone who leaves a bike at the entrance",
          "The first members to arrive before 8 a.m.",
          "People who volunteer after seeing a cycling poster",
        ],
      ),
      q(
        margin,
        "Plan sample size",
        `For a survey design the estimated margin of error is proportional to $1/\\sqrt{N}$. With ${25 * n} responses the margin is 6 points. How many responses are needed for a margin of 2 points under the same model?`,
        225 * n,
        `Reducing the margin by a factor of 3 requires multiplying the sample size by $3^2=9$. Multiply ${25 * n} by 9.`,
      ),
      q(
        estimate,
        "Compare ranges of plausible values",
        `An estimate for group A ranges from ${40 + n}% to ${46 + n}%. For group B the range is ${24 + n}% to ${30 + 2 * n}%. Using these ranges, what is the smallest possible value of A minus B, in percentage points?`,
        10 - n,
        `Use the smallest A value and the largest B value: $${40 + n}-${30 + 2 * n}=${10 - n}$.`,
      ),
    ];
  },

  studyDesign(n) {
    const s = "STAT.STUDY_DESIGN";
    const [units, treatment, outcome, population, confounder] = studies[n - 2];
    return [
      q(
        s,
        "Identify the response variable",
        `Researchers record whether ${units} receive ${treatment}, then measure ${outcome}. Which variable is the response?`,
        outcome,
        "The response is the measured outcome used to compare the groups.",
        [treatment, "The number of groups", "The method of assignment"],
      ),
      q(
        s,
        "Recognize an observation",
        `Researchers record existing use of ${treatment} among ${units} and compare ${outcome}. Participants receive no directions about what to use. What kind of investigation is this?`,
        "An observational study",
        "The researchers record an existing exposure and an outcome. They do not assign a treatment.",
        [
          "A randomized experiment",
          "A blinded crossover experiment",
          "An experiment with assigned control and treatment groups",
        ],
      ),
      q(
        s,
        "Recognize a confounding variable",
        `In an observational comparison of ${treatment} and ${outcome} among ${units}, which fact would most directly suggest confounding?`,
        `${confounder} is related to both treatment use and the outcome.`,
        "A variable associated with both the exposure and the outcome can help explain the observed association.",
        [
          "The researchers use the same units for every measurement.",
          "Each record has a distinct ID.",
          "The same outcome is measured in both groups.",
        ],
      ),
      q(
        s,
        "Assign comparable groups",
        `A researcher has ${10 * n} consenting ${units} and wants to investigate whether ${treatment} changes ${outcome}. Which assignment best limits systematic baseline differences?`,
        "Use a random draw to assign half to each group.",
        "Random allocation prevents deliberate sorting and balances preexisting characteristics on average.",
        [
          "Assign those with the highest baseline outcome to the treatment.",
          "Let each participant choose a group.",
          "Assign the earliest arrivals to the treatment.",
        ],
      ),
      q(
        s,
        "Separate selection and assignment",
        `A simple random sample is drawn from ${population}. The researchers observe use of ${treatment} in the sample and measure ${outcome}. Which conclusion is justified by this design?`,
        "The sample can estimate an association in the population sampled.",
        "Random sampling supports population inference. The exposure was observed, so other differences can explain the association.",
        [
          "The observed treatment caused the outcome difference.",
          "The finding automatically applies to every population.",
          "Random sampling guarantees identical treatment groups.",
        ],
      ),
      q(
        s,
        "Block randomization on a baseline factor",
        `A trial of ${treatment} among ${units} aims to balance groups on ${confounder.toLowerCase()} before comparing ${outcome}. Which plan achieves this while retaining random treatment assignment?`,
        "Group units by the baseline factor, then randomize within each group.",
        "Within-block randomization distributes treatment and control units across the levels of the baseline factor.",
        [
          "Give treatment to units with the highest baseline factor.",
          "Assign treatment first, then drop all large outcomes.",
          "Let each unit choose treatment after seeing its baseline value.",
        ],
      ),
    ];
  },
};
