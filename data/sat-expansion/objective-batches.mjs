// Five distinct designs, with two regular items and one mock per design.
// A published family ID reuses its three variants and their existing history.
export function objectiveBatches(domain, skills, objectives) {
  return objectives.map(([code, collection, designs], index) => {
    const entries = [];
    const reused = [];
    ["01", "02", "09"].forEach((variant, i) => {
      const questions = designs(i + 2);
      if (questions.length !== 5) throw new Error("Expected five designs for " + collection);
      questions.forEach((q, j) => {
        if (typeof q === "string") {
          reused.push(`JMSAT-${q}-${variant}`);
          return;
        }
        const position = (index + j + 3*i) % 4;
        const choices = q.distractors.length ? [...q.distractors] : undefined;
        choices?.splice(position, 0, q.answer);
        const format = q.graphExpressions ? "graphing_calculator" : "equation_in_text";
        entries.push({
          itemCode: `JMSAT-20261215-${code}-${j+1}-${variant}`,
          graphExpressions: q.graphExpressions,
          row: [domain, skills[q.skill], [2,2,3,3,4][j],
            [q.skill, q.topic, format, q.prompt, choices ? "ABCD"[position] : q.answer, q.explanation, choices]],
        });
      });
    });
    return { batchCode: "sat-math-20261215-" + code.toLowerCase(), collection, entries, reused };
  });
}
