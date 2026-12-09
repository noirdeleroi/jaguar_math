"use client";

import { useActionState, useState } from "react";
import MathText from "@/app/components/math-text";
import satTaxonomy from "@/data/sat_taxonomy.json";
import { checkPracticeAnswer, startPractice, submitPractice } from "./actions";
import type { PracticeQuestion, PracticeTopic } from "./practice-data";
import styles from "./practice.module.css";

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
      <button type="submit" className="teacher-button" disabled={pending || !available}>{pending ? "Finding questions…" : focused ? "Start quadratics practice" : "Start practice"}</button>
    </div>
    {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
  </form>;
}

function PracticeAnswerFields({ question, position, name, answer, onAnswer }: {
  question: PracticeQuestion; position: number; name: string; answer: string; onAnswer: (answer: string) => void;
}) {
  return <fieldset className={styles.question}>
    <legend>Question {position}</legend>
    <div className={styles.prompt}><MathText>{question.prompt}</MathText></div>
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
