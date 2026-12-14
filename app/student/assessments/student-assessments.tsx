"use client";

import { useSearchParams } from "next/navigation";
import { AssignmentCard } from "./assignment-card";
import type { DashboardAssignment } from "@/lib/student-assignments";

export default function StudentAssessments({ assignments }: { assignments: DashboardAssignment[] }) {
  const query = useSearchParams();
  const tabs = [
    ["todo", "To do"], ["in-progress", "In progress"], ["completed", "Completed"], ["all", "All"],
  ] as const;
  const filter = tabs.find(([value]) => value === query.get("filter"))?.[0] ?? "todo";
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
              key={value} onClick={() => window.history.replaceState(null, "", "?filter=" + value)} type="button">{label}</button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <div className="dashboard-assignment-list">
          {shown.map((assignment) => <AssignmentCard filter={filter} assignment={assignment} key={assignment.id} />)}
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
