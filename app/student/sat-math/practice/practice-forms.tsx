"use client";

import { useActionState, useState } from "react";
import { TopicPicker } from "../../practice/topic-picker";
import { ActionBar } from "../../practice/action-bar";
import controls from "../../practice/action-bar.module.css";
import dynamic from "next/dynamic";
import MathText from "@/app/components/math-text";
import satTaxonomy from "@/data/sat_taxonomy.json";
import { startPractice, submitPractice } from "./actions";
import type { PracticeQuestion, PracticeResult, PracticeTopic } from "./practice-data";
import styles from "./practice.module.css";

const JaguarGrapher = dynamic(() => import("@/app/components/grapher/JaguarGrapher"), {
  ssr: false,
  loading: () => <p role="status">Loading graphing calculator…</p>,
});

// A prefilled expression would give away the vertical shift in a graph-reading question.
function ReciprocalPlot({ shift }: { shift: number }) {
  const x = (t: number) => 214 + 36*t;
  const y = (t: number) => 48 - 36*t;
  const branch = (start: number, end: number) => Array.from({ length: 151 }, (_, i) => {
    const t = start + (end-start)*i/150;
    return `${x(t)},${y(1/t+shift)}`;
  }).join(" ");
  return <svg viewBox="0 0 428 338" style={{ display: "block", width: "100%", maxWidth: 460 }}
    role="img" aria-label={`Two branches pass through (−1, ${shift-1}) and (1, ${shift+1}). The vertical asymptote is the y-axis.`}>
    <rect x="34" y="12" width="360" height="288" fill="#fffef9" />
    <g textAnchor="middle" fontSize="16" fill="#203d33">
      {Array.from({ length: 11 }, (_, i) => i-5).map(t => <g key={t}>
        <path d={`M${x(t)} 12V300`} stroke={t ? "#cfdfda" : "#385748"} strokeWidth={t ? 1 : 2} />
        <text x={x(t)} y="325">{t}</text>
      </g>)}
      {Array.from({ length: 9 }, (_, i) => i-7).map(t => <g key={t}>
        <path d={`M34 ${y(t)}H394`} stroke={t ? "#cfdfda" : "#385748"} strokeWidth={t ? 1 : 2} />
        <text x="15" y={y(t)+5}>{t}</text>
      </g>)}
      <text x="412" y="53">x</text><text x="248" y="26">y</text>
    </g>
    <g stroke="#126549" fill="none" strokeWidth="3.5">
      <polyline points={branch(-5, 1/(-7-shift))} />
      <polyline points={branch(1/(1-shift), 5)} />
    </g>
    {[-1, 1].map(t => <circle key={t} cx={x(t)} cy={y(shift+t)} r="5.5" stroke="#133e33" strokeWidth="2" fill="#ffd079" />)}
  </svg>;
}

export function PracticeCalculator({ expressions }: { expressions?: string[] | null }) {
  // Only render shifts inside the plot's window. Keep other calculator activities editable.
  const match = expressions?.length === 1 && /^y=1\/x(-[2-4])$/.exec(expressions[0]);
  return match ? <><ReciprocalPlot shift={Number(match[1])} /><CalculatorPanel /></>
    : <CalculatorPanel expressions={expressions} />;
}

function CalculatorPanel({ expressions }: { expressions?: string[] | null }) {
  const [mode, setMode] = useState(expressions?.length ? "open" : "unused");
  const [revision, setRevision] = useState(0);
  return <div className={styles.calculator}>
    {mode !== "open" && <button type="button" className="secondary-inline-button" onClick={() => setMode("open")}>Open graphing calculator</button>}
    {mode !== "unused" && <div hidden={mode !== "open"} onKeyDown={event => {
      // Editing an expression must never submit the student's answer.
      if (event.key === "Enter" && event.target instanceof HTMLInputElement) event.preventDefault();
    }}>
      <div className={styles.graphPanel}>
        <JaguarGrapher key={revision} initialExpressions={expressions?.length ? expressions : [""]} onRequestClose={() => setMode("closed")} />
      </div>
      {expressions?.length ? <button type="button" className="secondary-inline-button" onClick={() => setRevision(value => value + 1)}>Restore original graph</button> : null}
    </div>}
  </div>;
}

// One-based PDF page numbers for the two math modules and their explanations.
const paperTests = [
  { number: 11, questions: [32, 42], solutions: [34, 43] },
  { number: 10, questions: [32, 44], solutions: [32, 40] },
  { number: 9, questions: [32, 40], solutions: [31, 40] },
  { number: 8, questions: [32, 42], solutions: [32, 41] },
  { number: 7, questions: [32, 42], solutions: [31, 39] },
  { number: 6, questions: [32, 44], solutions: [34, 44] },
  { number: 5, questions: [32, 42], solutions: [34, 42] },
  { number: 4, questions: [32, 40], solutions: [34, 44] },
];

export function OfficialPractice() {
  const [test, setTest] = useState(paperTests[0]);
  const path = `https://satsuite.collegeboard.org/media/pdf/sat-practice-test-${test.number}`;
  return <section className={styles.official} aria-labelledby="official-heading">
    <h2 id="official-heading">Official SAT Math questions</h2>
    <p>Practice by skill in the <a href="https://satsuite.collegeboard.org/practice/student-question-bank" target="_blank" rel="noreferrer">College Board Student Question Bank ↗</a> or open a paper test below.</p>
    <details>
      <summary>8 official tests with solutions</summary>
      <label className={styles.field}>College Board practice test
        <select value={test.number} onChange={event => setTest(paperTests[event.target.selectedIndex])}>
          {paperTests.map(({ number }) => <option key={number} value={number}>SAT Practice Test {number}</option>)}
        </select>
      </label>
      {test.questions.map((page, index) => <div className={styles.moduleRow} key={page}>
        <strong>Math module {index + 1}</strong>
        <a href={`${path}-digital.pdf#page=${page}`} target="_blank" rel="noreferrer" aria-label={`Math module ${index + 1} questions, PDF page ${page}`}>27 questions ↗</a>
        <a href={`${path}-answers-digital.pdf#page=${test.solutions[index]}`} target="_blank" rel="noreferrer" aria-label={`Math module ${index + 1} solutions, PDF page ${test.solutions[index]}`}>Solutions ↗</a>
      </div>)}
      <p>These PDFs open on College Board. Jaguar Math saves progress for the practice above.</p>
    </details>
  </section>;
}

export function PracticeSelector({ topics, initialTopic, focused = false }: { topics: PracticeTopic[]; initialTopic?: PracticeTopic; focused?: boolean }) {
  const [domain, setDomain] = useState(initialTopic?.domain ?? "");
  const [skill, setSkill] = useState(initialTopic?.skill ?? "");
  const [state, action, pending] = useActionState(startPractice, null);
  const domainTopics = domain ? topics.filter((topic) => topic.domain === domain) : topics;
  const available = domainTopics
    .filter((topic) => skill ? topic.skill === skill : !topic.is_collection)
    .reduce((sum, topic) => sum + topic.available, 0);
  const selection = skill || satTaxonomy.domains.find(area => area.code === domain)?.name || "Mixed practice";
  return <form action={action} className={styles.selector}>
    <input type="hidden" name="domain" value={domain} />
    <input type="hidden" name="skill" value={skill} />
    {!focused && <TopicPicker
      topics={topics}
      selected={skill ? [skill] : []}
      domain={domain}
      onSelect={([name]) => {
        const topic = topics.find(item => item.skill === name);
        if (topic) { setDomain(topic.domain); setSkill(topic.skill); }
      }}
      onMix={area => { setDomain(area); setSkill(""); }}
    />}
    {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
    <ActionBar label="Start practice">
      <span aria-live="polite">
        {!focused && <strong className={styles.selection}>{selection}</strong>}
        {available ? `${available} ${available === 1 ? "question" : "questions"} available` : "No questions available"}
      </span>
      <button type="submit" disabled={pending || !available}>
        {pending ? "Finding questions…" : focused ? domain === "GRAPHING" ? "Start graphing practice" : "Start quadratics practice" : "Start practice"}
      </button>
    </ActionBar>
  </form>;
}

export function PracticeAnswerFields({ question, position, name, answer, onAnswer, onCheck, daily, result }: {
  daily?: boolean; result?: PracticeResult;
  question: PracticeQuestion; position: number; name: string; answer: string; onAnswer: (answer: string) => void; onCheck?: () => void;
}) {
  return <fieldset className={daily ? styles.daily : styles.question} aria-label={daily ? "Question " + position : undefined}>
    {!daily && <legend>Question {position}</legend>}
    <div className={styles.prompt}><MathText>{question.prompt}</MathText></div>
    <PracticeCalculator expressions={question.graphExpressions} />
    {question.type === "multiple_choice" ? <div id={`fields-${question.id}`} className={daily ? styles.choices : styles.options}>
      {question.options?.map((option, index) => {
        const selected = answer === option.id;
        const correct = result?.correctAnswer === option.id;
        return <label key={option.id} data-state={correct ? "correct" : selected ? result ? "incorrect" : "selected" : undefined}>
          <input type="radio" disabled={!!result} name={name} value={option.id} checked={selected}
            onChange={() => onAnswer(option.id)}
            onKeyDown={event => {
              if (daily && selected && event.key === "Enter") {
                event.preventDefault();
                onCheck?.();
              }
            }} />
          <b>{String.fromCharCode(65 + index)}{!daily && "."}</b><span><MathText>{option.text}</MathText></span>
          {result && (correct || selected) && <small>{correct ? "✓ Correct" : "× Yours"}</small>}
        </label>;
      })}
    </div> : <label id={`fields-${question.id}`} className={styles.numeric}>Your answer
      <input name={name} readOnly={!!result} onKeyDown={event => {
        if (onCheck && event.key === "Enter" && !event.nativeEvent.isComposing && answer.trim()) {
          event.preventDefault();
          onCheck();
        }
      }} value={answer} onChange={(event) => onAnswer(event.target.value)} maxLength={100} autoComplete="off" placeholder="Integer, decimal, or fraction" />
    </label>}
  </fieldset>;
}

export function PracticeQuiz({ setId, questions }: { setId: string; questions: PracticeQuestion[] }) {
  const [state, action, pending] = useActionState(submitPractice, null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const answered = Object.values(answers).filter((answer) => answer.trim()).length;
  const changeAnswer = (id: string, answer: string) => setAnswers((previous) => ({ ...previous, [id]: answer }));

  return <form action={action} className={`${styles.quiz} ${controls.scope}`}>
    <input type="hidden" name="set" value={setId} />
    {questions.map((question, index) => <PracticeAnswerFields key={question.id} question={question} position={index + 1}
      name={`answer-${question.id}`} answer={answers[question.id] ?? ""} onAnswer={(answer) => changeAnswer(question.id, answer)} />)}
    {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
    <ActionBar>
      <span aria-live="polite">{answered} of {questions.length} answered</span>
      <button type="submit" disabled={pending || answered === 0}>{pending ? "Scoring…" : "Score practice"}</button>
    </ActionBar>
  </form>;
}
