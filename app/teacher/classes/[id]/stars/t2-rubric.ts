export const rubric = [
  {
    title: "Mathematical correctness & presentation",
    levels: [
      "No meaningful mathematical content.",
      "Unrelated to the syllabus, or mathematics is seriously incorrect or lacks a meaningful explanation.",
      "Minor issues in both mathematics and presentation, or a significant mistake such as an incorrect formula.",
      "One minor math or presentation issue, such as an incorrect answer or unclear step.",
      "Excellent accuracy and presentation. Reinforces existing concepts, such as solving equations in a game.",
      "Excellent accuracy and presentation. Deepens understanding, e.g. discovering why the discriminant predicts real roots.",
    ],
  },
  {
    title: "Organization",
    levels: [
      "The activity cannot function because of lack of preparation.",
      "Multiple major issues seriously interfere with the activity.",
      "One major issue, such as a late start, failed game without backup or substantial time overrun.",
      "Several minor issues, such as repeated delays or unclear instructions.",
      "One minor issue, such as a brief delay distributing worksheets.",
      "Starts at the bell, with clear instructions, ready materials and smooth transitions. Finishes within 10–15 minutes.",
    ],
  },
  {
    title: "Creativity & design",
    levels: [
      "No meaningful evidence of creativity, design or effort.",
      "Minimal effort. The work appears rushed or unfinished.",
      "Very basic idea with inadequate design or resources.",
      "Conventional concept with noticeable limitations, such as confusing visuals.",
      "Excellent design and execution of a familiar idea, such as a beautifully prepared quiz.",
      "Impressive, original concept with excellent design and attention to detail, such as a polished original puzzle.",
    ],
  },
  {
    title: "Audience engagement & management",
    levels: [
      "No meaningful attempt to involve the class or manage behaviour.",
      "Most students are disengaged or excluded. Hosts make little effort to redirect them.",
      "Limited opportunities to participate, or hosts repeatedly ignore disruptive behaviour.",
      "Inconsistent engagement. Hosts overlook some off-task or excluded classmates.",
      "Most students participate. Hosts address minor lapses promptly.",
      "Captivating and inclusive. Hosts monitor the room, communicate confidently and redirect distractions effectively.",
    ],
  },
];

export const audienceOptions = [
  { mark: 1, label: "+1", description: "Active participation, even if the answer is incorrect" },
  { mark: -1, label: "−1", description: "Minor disruption after a reminder" },
  { mark: -2, label: "−2", description: "Major disruption that seriously interferes with the activity" },
  { mark: "reset", label: "→0", description: "Deliberate sabotage or serious disrespect resets the score to zero" },
] as const;
