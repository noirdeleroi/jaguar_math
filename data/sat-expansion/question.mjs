// The correct choice is supplied separately. The importer rotates it into A–D.
export function question(
  skill,
  topic,
  prompt,
  answer,
  explanation,
  distractors = [],
  collection = null,
) {
  return { skill, topic, prompt, answer, explanation, distractors, collection };
}
