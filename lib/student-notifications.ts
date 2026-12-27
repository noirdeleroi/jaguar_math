export type StudentNotificationKind =
  | "island_ready"
  | "daily_crown"
  | "cafe_spell"
  | "teacher_gift"
  | "streak_prize"
  | "assessment_new"
  | "assessment_score_released"
  | "assessment_review_released"
  | "assessment_pdf_released"
  | "star_gained"
  | "skull_gained"
  | "homework_status"
  | "classwork_status"
  | "classwork_note";

export type StudentNotification = {
  id: string;
  kind: StudentNotificationKind;
  title: string;
  body: string;
  href: string;
  createdAt: string;
  readAt: string | null;
};
