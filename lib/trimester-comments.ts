export const TRIMESTER_COMMENT_MAX_LENGTH = 1200;

export type TrimesterComment = { body: string; updatedAt: string };
export type TrimesterComments = Record<string, TrimesterComment>;

export function normalizeTrimesterComment(value: unknown) {
  if (typeof value !== "string") return { error: "Write a comment before saving." } as const;
  const body = value.replace(/\r\n?/g, "\n").trim();
  if (!body) return { error: "Write a comment before saving." } as const;
  if (body.length > TRIMESTER_COMMENT_MAX_LENGTH) return { error: `Keep comments to ${TRIMESTER_COMMENT_MAX_LENGTH} characters or fewer.` } as const;
  return { body } as const;
}

export function trimesterCommentsClipboardText(studentIds: string[], comments: TrimesterComments) {
  return studentIds.map((id) => (comments[id]?.body ?? "").replace(/\s*\n\s*/g, " ")).join("\n");
}
