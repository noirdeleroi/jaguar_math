export const textbookPath = "/student/study?view=learn";
export const satCalculatorUrl = "https://www.desmos.com/testing/collegeboard/graphing";

export function chapterHref(slug: string) {
  return textbookPath + "&chapter=" + encodeURIComponent(slug);
}
