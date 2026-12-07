"use client";

import { useActionState, useState } from "react";
import MathText from "@/app/components/math-text";
import satTaxonomy from "@/data/sat_taxonomy.json";
import { startPractice, submitPractice } from "./actions";
import type { PracticeQuestion, PracticeTopic } from "./practice-data";
import styles from "./practice.module.css";

export function PracticeSelector({ topics, initialTopic }: { topics: PracticeTopic[]; initialTopic?: PracticeTopic }) {
  const [domain, setDomain] = useState(initialTopic?.domain ?? "");
  const [skill, setSkill] = useState(initialTopic?.skill ?? "");
  const [state, action, pending] = useActionState(startPractice, null);
  const domainTopics = topics.filter((topic) => topic.domain === domain);
  const available = (domain ? domainTopics : topics)
    .filter((topic) => !skill || topic.skill === skill)
    .reduce((sum, topic) => sum + topic.available, 0);
  const maxSize = Math.min(15, available);
  const sizes = [...new Set([3, 5, 10, maxSize].filter((size) => size > 0 && size <= maxSize))];

  return <form action={action} className={styles.selector}>
    <div className={styles.fields}>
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
        <select id="practice-skill" name="skill" value={skill} onChange={(event) => setSkill(event.target.value)}>
          <option value="">{domain ? "All topics in this area" : "All topics"}</option>
          {domainTopics.map((topic) => <option key={topic.skill} value={topic.skill}>{topic.skill}</option>)}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="practice-count">Questions</label>
        <select id="practice-count" key={`${domain}:${skill}`} name="count" defaultValue={Math.min(10, maxSize)} disabled={!available}>
          {sizes.map((size) => <option key={size} value={size}>{size}</option>)}
        </select>
      </div>
    </div>
    <div className={styles.controls}>
      <p aria-live="polite">{available ? `${available} ${available === 1 ? "question" : "questions"} available` : "No questions available for this selection."}</p>
      <button type="submit" className="teacher-button" disabled={pending || !available}>{pending ? "Finding questions…" : "Start practice"}</button>
    </div>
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
    {questions.map((question, index) => <fieldset className={styles.question} key={question.id}>
      <legend>Question {index + 1}</legend>
      <div className={styles.prompt}><MathText>{question.prompt}</MathText></div>
      {question.type === "multiple_choice" ? <div className={styles.options}>
        {question.options?.map((option, optionIndex) => <label key={option.id}>
          <input type="radio" name={`answer-${question.id}`} value={option.id} checked={answers[question.id] === option.id} onChange={() => changeAnswer(question.id, option.id)} />
          <b>{String.fromCharCode(65 + optionIndex)}.</b><span><MathText>{option.text}</MathText></span>
        </label>)}
      </div> : <label className={styles.numeric}>Your answer
        <input name={`answer-${question.id}`} value={answers[question.id] ?? ""} onChange={(event) => changeAnswer(question.id, event.target.value)} maxLength={100} autoComplete="off" placeholder="Integer, decimal, or fraction" />
      </label>}
    </fieldset>)}
    <div className={styles.controls}>
      <p aria-live="polite">{answered} of {questions.length} answered</p>
      <button type="submit" className="teacher-button" disabled={pending || answered === 0}>{pending ? "Scoring…" : "Score practice"}</button>
    </div>
    {state?.error && <p className={styles.error} role="alert">{state.error}</p>}
  </form>;
}
