"use client";

import { useEffect, useRef, useState } from "react";
import { activityWeek, defaultActivity, sharedPoints, studentGrade, type Marks, type T2Project } from "@/lib/t2-project";
import { audienceOptions, rubric } from "./t2-rubric";
import s from "./t2-project.module.css";

type Props = {
  classId: string;
  className: string;
  project: T2Project;
  students: { id: string; fullName: string }[];
  onSaved: (project: T2Project) => void;
  onClose: () => void;
};

function useGradeQueue({ project, classId, onSaved }: Props) {
  const [marks, setMarks] = useState(project.marks);
  const [status, setStatus] = useState<"saved" | "saving" | "error" | "conflict">("saved");
  const latest = useRef(project.marks);
  const revision = useRef(project.revision);
  const saving = useRef(false);

  useEffect(() => {
    if (status === "saved") return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [status]);

  // Keep controls responsive during rapid taps. Only send the newest pending
  // snapshot once the previous request has returned its revision.
  async function flush() {
    if (saving.current || status === "conflict") return;
    saving.current = true;
    setStatus("saving");
    try {
      for (;;) {
        const pending = latest.current;
        const response = await fetch(`/api/classes/${classId}/t2-project`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ revision: revision.current, marks: pending }),
          signal: AbortSignal.timeout(20000),
        });
        if (response.status === 409) { setStatus("conflict"); return; }
        if (!response.ok) throw new Error("Save failed");
        const result = await response.json();
        if (result.revision !== revision.current + 1) throw new Error("Invalid revision");
        revision.current = result.revision;
        onSaved({ ...project, revision: result.revision, marks: pending });
        if (latest.current === pending) break;
      }
      setStatus("saved");
    } catch {
      setStatus("error");
    } finally {
      saving.current = false;
    }
  }

  function change(index: number, next: Marks) {
    if (status === "conflict") return;
    latest.current = latest.current.map((item, i) => i === index ? next : item);
    setMarks(latest.current);
    void flush();
  }
  return { marks, change, status, flush };
}

function normalize(name: string) {
  return name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export default function T2ProjectDialog(props: Props) {
  const { project, students, className, onClose } = props;
  const { teams } = project;
  const { marks, change, status, flush } = useGradeQueue(props);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(() => {
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Bogota" });
    return defaultActivity(project, today);
  });
  const [grading, setGrading] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileRoster, setMobileRoster] = useState(false);
  const roster = students.filter(student => teams.some(team => team.members.includes(student.id)));
  const names = new Map(roster.map(student => [student.id, student.fullName]));
  const teamNames = (i: number) => teams[i].members.map(id => names.get(id) ?? "Former student").join(" · ");
  const team = teams[index];
  const active = marks[index];
  const completed = marks.filter(item => sharedPoints(item) !== null).length;
  const visible = roster.filter(student => normalize(student.fullName).includes(normalize(search.trim())));
  const locked = status === "conflict";

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  function close() {
    if (status === "saving") return;
    if (status !== "saved" && !window.confirm("Discard unsaved grading changes?")) return;
    onClose();
  }

  return <dialog ref={dialog} aria-labelledby="t2-title" className={s.dialog} onCancel={event => { event.preventDefault(); close(); }}>
    <header className={s.top}>
      <div><small>{className} · Trimester 2 project</small><h2 id="t2-title">Become the Teacher!</h2></div>
      <div className={s.actions}>
        <span role="status">{status === "saved" ? "✓ Saved" : status === "saving" ? "Saving…" : locked ? "Changed elsewhere. Unsaved." : "Not saved"}</span>
        {status === "error" && <button onClick={() => void flush()}>Retry</button>}
        {locked && <button onClick={() => { if (window.confirm("Discard local changes and reload the saved grades?")) window.location.reload(); }}>Reload</button>}
        <button disabled={status === "saving"} onClick={close}>Close</button>
      </div>
    </header>
    <nav className={s.tabs}>
      <button aria-pressed={!mobileRoster} onClick={() => setMobileRoster(false)}>Teams & scores</button>
      <button aria-pressed={mobileRoster} onClick={() => setMobileRoster(true)}>Participation</button>
    </nav>
    <div className={s.columns}>
      <section className={mobileRoster ? s.hideMobile : ""}>
        {!grading ? <>
          <div className={s.sectionTitle}><h3>Activity schedule</h3><span>{completed} of {teams.length} graded</span></div>
          <p>Choose a team to grade criteria 1–4 and track its audience.</p>
          <div className={s.scroll}>
            {teams.map((item, i) => {
              const total = sharedPoints(marks[i]);
              const count = marks[i].scores.filter(score => score !== null).length;
              return <button className={s.team} aria-pressed={index === i} key={item.members.join(":")} onClick={() => { setIndex(i); setGrading(true); }}>
                <span className={s.number}>{i + 1}</span>
                <span><small>{activityWeek(item.start)}{i === index ? " · Selected" : ""}</small><strong>{teamNames(i)}</strong></span>
                <b>{total !== null ? total + "/20" : count ? count + "/4 scored" : "Grade"} ›</b>
              </button>;
            })}
            <p>2027 · Regular activities finish by March 11.</p>
          </div>
        </> : <>
          <div className={s.sectionTitle}>
            <button onClick={() => setGrading(false)}>‹ All teams</button>
            <span>{activityWeek(team.start)} · Team {index + 1}</span>
          </div>
          <div className={s.sectionTitle}><h3>{teamNames(index)}</h3><b>{sharedPoints(active) ?? "—"}/20</b></div>
          <div className={s.scroll} key={team.members.join(":")}>
            {rubric.map(({ title, levels }, i) => {
              const score = active.scores[i];
              return <div className={s.criterion} key={title}>
                <details>
                  <summary>{i + 1}. {title}</summary>
                  {[5,4,3,2,1,0].map(value => <p key={value}><b>{value}</b> {levels[value]}</p>)}
                </details>
                <div className={s.scale}>{levels.map((description, value) =>
                  <button key={value} title={description} disabled={locked} aria-label={`${title}: ${value}`} aria-pressed={score === value}
                    onClick={() => change(index, { ...active, scores: active.scores.map((old, j) => j === i ? (score === value ? null : value) : old) })}>{value}</button>
                )}</div>
                {score !== null && <p>{levels[score]}</p>}
              </div>;
            })}
            <p>Expand each criterion for the rubric. Tap a selected score to clear it. Prizes are optional. Asking for help managing the class carries no penalty.</p>
            <p>Project grade = (shared points + participation) × 4%.</p>
          </div>
        </>}
      </section>
      <section className={mobileRoster ? "" : s.hideMobile}>
        <div className={s.sectionTitle}><h3>5. Participation & attitude</h3><span>{roster.length} students</span></div>
        <select aria-label="Presenting team" value={index} onChange={event => setIndex(Number(event.target.value))}>
          {teams.map((item, i) => <option key={item.members.join(":")} value={i}>Team {i + 1} · {activityWeek(item.start)} · {teamNames(i)}</option>)}
        </select>
        <details className={s.guide}>
          <summary>Starts at 3/5 · One mark per activity · Rubric</summary>
          {audienceOptions.map(option => <p key={option.label}><b>{option.label}</b> {option.description}.</p>)}
          <p>Quiet cooperation or excused absence means no change. Record only the most serious disruption instead of a positive point. Tap again to undo. Scores stay within 0–5 and can recover in later activities.</p>
        </details>
        <input type="search" placeholder="Find a student…" aria-label="Find a student" value={search} onChange={event => setSearch(event.target.value)} />
        <div className={s.scroll}>
          {!visible.length && <p>No matching students.</p>}
          {visible.map(student => {
            const { id, fullName } = student;
            const grade = studentGrade({ ...project, marks }, id)!;
            return <div className={s.row} key={id}>
              <strong>{fullName}{grade.percent !== null && <small>Project {grade.percent}%</small>}</strong>
              <b>{grade.participation}/5</b>
              {team.members.includes(id) ? <span className={s.host}>Hosting</span> :
                <div className={s.controls}>{audienceOptions.map(({ mark, label, description }) => {
                  const selected = active.audience[id] === mark;
                  return <button key={label} disabled={locked} aria-label={`${fullName} ${label}`} aria-pressed={selected} title={description} onClick={() => {
                    const audience = { ...active.audience };
                    if (selected) delete audience[id];
                    else {
                      if (mark === "reset" && !window.confirm(`Reset ${fullName}’s participation to 0 for serious disrespect or sabotage?`)) return;
                      audience[id] = mark;
                    }
                    change(index, { ...active, audience });
                  }}>{label}</button>;
                })}</div>}
            </div>;
          })}
        </div>
      </section>
    </div>
  </dialog>;
}
