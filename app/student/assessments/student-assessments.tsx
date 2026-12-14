"use client";

import { useState } from "react";
import { AssignmentCard } from "./assignment-card";
import type { DashboardAssignment } from "@/lib/student-assignments";

type AssessmentFilter = "todo" | "in-progress" | "completed" | "all";

export default function StudentAssessments({ assignments, initialFilter }: { assignments: DashboardAssignment[]; initialFilter: AssessmentFilter }) {
  const [filter, setFilter] = useState<AssessmentFilter>(initialFilter);
  const tabs = [
    ["todo", "To do"], ["in-progress", "In progress"], ["completed", "Completed"], ["all", "All"],
  ] as const;
  const shown = assignments.filter((item) => {
    if (filter === "todo") return item.actionable && item.action === "start";
    if (filter === "in-progress") return item.actionable && item.action === "continue";
    if (filter === "completed") return item.completed;
    return true;
  });
  const empty = {
    todo: "Nothing to start.",
    "in-progress": "No assessments in progress.",
    completed: "No completed assessments yet.",
    all: "No assessments available.",
  };
  return (
    <section className="dashboard-assignments" aria-label="Assigned work">
      <div className="dashboard-section-heading">
        <div className="dashboard-tabs" role="group" aria-label="Assessment filter">
          {tabs.map(([value, label]) => (
            <button aria-pressed={filter === value} className={filter === value ? "active" : ""}
              key={value} onClick={() => setFilter(value)} type="button">{label}</button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <div className="dashboard-assignment-list">
          {shown.map((assignment) => <AssignmentCard assignment={assignment} key={assignment.id} />)}
        </div>
      ) : (
        <div className="dashboard-list-empty" role="status">
          <h2>{empty[filter]}</h2>
          <p>Assessments shared by your teachers will appear here.</p>
        </div>
      )}
    </section>
  );
}
