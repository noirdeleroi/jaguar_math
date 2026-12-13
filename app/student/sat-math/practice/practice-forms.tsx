"use client";

import { useActionState, useState } from "react";
import dynamic from "next/dynamic";
import MathText from "@/app/components/math-text";
import satTaxonomy from "@/data/sat_taxonomy.json";
import { checkPracticeAnswer, startPractice, submitPractice } from "./actions";
import type { PracticeQuestion, PracticeTopic } from "./practice-data";
import styles from "./practice.module.css";

const JaguarGrapher = dynamic(() => import("@/app/components/grapher/JaguarGrapher"), {
  ssr: false,
  loading: () => <p role="status">Loading graphing calculator…</p>,
});

function PracticeCalculator({ expressions }: { expressions?: string[] | null }) {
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
  return <form action={action} className={styles.selector}>
    {focused ? <>
      <input type="hidden" name="domain" value={domain} />
      <input type="hidden" name="skill" value={skill} />
    </> : <div className={styles.fields}>
      <div className={styles.field}>
        <label htmlFor="practice-domain">SAT Math area</label>
        <select id="practice-domain" name="domain" value={domain} onChange={(event) => { setDomain(event.target.value); setSkill(""); }}>
          <option value="">Mixed practice</option>
          {satTaxonomy.domains.filter(({ code }) => topics.some((topic) => topic.domain === code))
            .map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="practice-skill">Topic</label>
        <select id="practice-skill" name="skill" value={skill} onChange={(event) => {
          const selected = domainTopics.find((topic) => topic.skill === event.target.value);
          if (selected) setDomain(selected.domain);
          setSkill(event.target.value);
        }}>
          <option value="">{domain ? "All topics in this area" : "All topics"}</option>
          {domainTopics.map((topic) => <option key={topic.skill} value={topic.skill}>{topic.skill} ({topic.available})</option>)}
        </select>
      </div>
    </div>}
    <div className={styles.controls}>
      <p aria-live="polite">{available ? `${available} ${available === 1 ? "question" : "questions"} available` : "No questions available for this selection."}</p>
      <button type="submit" className="teacher-button" disabled={pending || !available}>{pending ? "Finding questions…" : focused ? domain === "GRAPHING" ? "Start graphing practice" : "Start quadratics practice" : "Start practice"}</button>
    </div>
    {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
  </form>;
}

export function PracticeAnswerFields({ question, position, name, answer, onAnswer }: {
  question: PracticeQuestion; position: number; name: string; answer: string; onAnswer: (answer: string) => void;
}) {
  return <fieldset className={styles.question}>
    <legend>Question {position}</legend>
    <div className={styles.prompt}><MathText>{question.prompt}</MathText></div>
    <PracticeCalculator expressions={question.graphExpressions} />
    {question.type === "multiple_choice" ? <div className={styles.options}>
      {question.options?.map((option, index) => <label key={option.id}>
        <input type="radio" name={name} value={option.id} checked={answer === option.id} onChange={() => onAnswer(option.id)} />
        <b>{String.fromCharCode(65 + index)}.</b><span><MathText>{option.text}</MathText></span>
      </label>)}
    </div> : <label className={styles.numeric}>Your answer
      <input name={name} value={answer} onChange={(event) => onAnswer(event.target.value)} maxLength={100} autoComplete="off" placeholder="Integer, decimal, or fraction" />
    </label>}
  </fieldset>;
}

export function PracticeQuestionForm({ runId, question, position }: { runId: string; question: PracticeQuestion; position: number }) {
  const [state, action, pending] = useActionState(checkPracticeAnswer, null);
  const [answer, setAnswer] = useState("");

  return <form action={action} className={styles.quiz}>
    <input type="hidden" name="run" value={runId} />
    <input type="hidden" name="question" value={question.id} />
    <PracticeAnswerFields question={question} position={position} name="answer" answer={answer} onAnswer={setAnswer} />
    <button type="submit" className={`teacher-button ${styles.checkButton}`} disabled={pending || !answer.trim()}>{pending ? "Checking…" : "Check answer"}</button>
    {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
  </form>;
}

export function PracticeQuiz({ setId, questions }: { setId: string; questions: PracticeQuestion[] }) {
  const [state, action, pending] = useActionState(submitPractice, null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const answered = Object.values(answers).filter((answer) => answer.trim()).length;
  const changeAnswer = (id: string, answer: string) => setAnswers((previous) => ({ ...previous, [id]: answer }));

  return <form action={action} className={styles.quiz}>
    <input type="hidden" name="set" value={setId} />
    {questions.map((question, index) => <PracticeAnswerFields key={question.id} question={question} position={index + 1}
      name={`answer-${question.id}`} answer={answers[question.id] ?? ""} onAnswer={(answer) => changeAnswer(question.id, answer)} />)}
    <div className={styles.controls}>
      <p aria-live="polite">{answered} of {questions.length} answered</p>
      <button type="submit" className="teacher-button" disabled={pending || answered === 0}>{pending ? "Scoring…" : "Score practice"}</button>
    </div>
    {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
  </form>;
}
