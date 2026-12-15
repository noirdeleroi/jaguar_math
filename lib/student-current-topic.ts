export type StudentCurrentTopic = {
  label: string;
  className: string;
  gradeLevel: number;
  topic: string;
  focus: string;
  gradingMode: "stars" | "classwork";
  stars: number;
  skulls: number;
  classworkGrade: number;
};
