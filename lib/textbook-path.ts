export const textbookPath = "/student/study?view=learn";

export function chapterHref(slug: string) {
  return textbookPath + "&chapter=" + encodeURIComponent(slug);
}
