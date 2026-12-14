"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { useRouter } from "next/navigation";
import MathText from "@/app/components/math-text";
import AssessmentGrapherLauncher from "@/app/components/grapher/AssessmentGrapherLauncher";
import { ActionBar, AnswerJump } from "../practice/action-bar";
import controls from "../practice/action-bar.module.css";
import { usePracticeProgress } from "../practice-progress";
import { checkHomeworkResponse, saveStudentResponseWithFeedback, submitAttemptSnapshot, submitExamAttempt, submitStudentAttempt } from "../actions";
import { flushExamActivityQueue, sendExamActivity, type ExamActivityEvent, type ExamResponseSnapshot } from "./exam-activity-client";
import { restoreFullscreenBeforeVerification } from "./exam-mode-attempt";
import { canEnterSecureTestFullscreen, createFullscreenExitTracker, isIPadOS, isSecureTestFullscreenActive, requestSecureTestFullscreen, subscribeToFullscreen } from "./fullscreen-api";
import { requestScreenWakeLock, type ScreenWakeLockHandle } from "./screen-wake-lock";
import { acknowledgePendingAnswers, createStoredDraft, readStoredSubmission, type PendingAnswer, type StoredDraft, type SubmissionSnapshot } from "./attempt-draft";
import styles from "./exam-mode.module.css";
import paperStyles from "./paper-answer-sheet.module.css";

type Question = { id: string; prompt: string; type: string; options: { id: string; text: string }[] | null; points: number; answer: string; serverRevision: number; isCorrect: boolean | null; pointsAwarded: number | null; learningHelp?: { skillName: string; videoTitle: string; videoHref: string } };
type ExamMode = { requireFullscreen: boolean; trackFocusExits: boolean; allowedFocusExits: number; focusViolations: number; violationAction: "warn" | "auto_submit" };
type Feedback = { isCorrect: boolean; pointsAwarded?: number; correctAnswer?: string; explanation?: string | null };
type SyncState = "saved" | "saving" | "offline" | "error";
type WakeLockState = "idle" | "requesting" | "active" | "unavailable";
type AttemptStatus = { serverNow: string; status: "in_progress" | "submitted"; expiresAt: string | null; assignmentStatus: "published" | "closed"; examMode: Omit<ExamMode, "focusViolations"> | null };

const draftKey = (attemptId: string) => `jaguar-attempt-draft:${attemptId}`;

export default function AssessmentRunner({ allowGraphingCalculator, attemptId, expiresAt, formCode, questions, responsesClosed = false, homeworkMode = false, examMode, paperMode = false, questionDisplayMode, serverNow, showFeedbackAfterEachQuestion }: { allowGraphingCalculator: boolean; attemptId: string; expiresAt: string | null; formCode: string | null; questions: Question[]; responsesClosed?: boolean; homeworkMode?: boolean; examMode?: ExamMode; paperMode?: boolean; questionDisplayMode: "one_at_a_time" | "all_at_once"; serverNow?: string; showFeedbackAfterEachQuestion: boolean }) {
  const router = useRouter();
  const refreshProgress = usePracticeProgress();
  const initialAnswers = useMemo(() => Object.fromEntries(questions.map((question) => [question.id, question.answer ?? ""])), [questions]);
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers);
  const [feedback, setFeedback] = useState<Record<string, Feedback | null>>(() => Object.fromEntries(questions.map((question) => [question.id, homeworkMode || question.isCorrect === null ? null : { isCorrect: question.isCorrect, pointsAwarded: question.pointsAwarded ?? 0 }])));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [notice, setNotice] = useState("");
  const pendingFeedback = useRef<string | null>(null);
  useEffect(() => {
    const id = pendingFeedback.current;
    if (!id || !feedback[id]) return;
    pendingFeedback.current = null;
    document.getElementById(`feedback-${id}`)?.scrollIntoView({ block: "start" });
  }, [feedback]);
  const [checkingQuestionId, setCheckingQuestionId] = useState<string | null>(null);
  const [submitting, startSubmitting] = useTransition();
  const [syncState, setSyncState] = useState<SyncState>("saved");
  const [online, setOnline] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [wakeLockState, setWakeLockState] = useState<WakeLockState>(examMode ? "requesting" : "idle");
  const [focusViolations, setFocusViolations] = useState(examMode?.focusViolations ?? 0);
  const [examWarning, setExamWarning] = useState("");
  // The live fullscreen snapshot below provides the initial closed state; this
  // state keeps the warning locked after each detected exit until confirmation.
  const [fullscreenBlocked, setFullscreenBlocked] = useState(false);
  const [verifyingExit, setVerifyingExit] = useState(false);
  const [autoSubmitted, setAutoSubmitted] = useState(false);
  const fullscreenActive = useSyncExternalStore(subscribeToFullscreen, () => isSecureTestFullscreenActive(), () => false);
  const awayAt = useRef<number | null>(null);
  const fullscreenExitTracker = useRef(createFullscreenExitTracker());
  const restoringFullscreen = useRef(false);
  const autoSubmitKnown = useRef(false);
  const activeRef = useRef(true);
  const restoreButtonRef = useRef<HTMLButtonElement | null>(null);
  const pendingRef = useRef<Record<string, PendingAnswer>>({});
  const localAnswersRef = useRef<Record<string, PendingAnswer>>(Object.fromEntries(questions.map((question) => [question.id, { answer: question.answer ?? "", revision: question.serverRevision ?? 0 }])));
  const answersRef = useRef<Record<string, string>>(initialAnswers);
  const syncTimerRef = useRef<number | null>(null);
  const syncPromiseRef = useRef<Promise<boolean> | null>(null);
  const revisionRef = useRef(0);
  const timedSubmitStarted = useRef(false);
  const timedSubmissionPending = useRef(false);
  const statusRefreshInFlight = useRef(false);
  const submissionComplete = useRef(false);
  const submissionRef = useRef<SubmissionSnapshot | null>(null);
  const deadline = expiresAt ? new Date(expiresAt).getTime() : null;
  const [serverOffset, setServerOffset] = useState(() => serverNow ? new Date(serverNow).getTime() - Date.now() : 0);
  const [remaining, setRemaining] = useState(() => deadline ? Math.max(0, deadline - (Date.now() + (serverNow ? new Date(serverNow).getTime() - Date.now() : 0))) : 0);

  const persistDraft = useCallback(() => {
    if (submissionComplete.current) return;
    try {
      const timedSubmission = submissionRef.current?.timed ? submissionRef.current : null;
      const draft = createStoredDraft(localAnswersRef.current, pendingRef.current, timedSubmission);
      localStorage.setItem(draftKey(attemptId), JSON.stringify(draft));
    } catch { /* Answers remain in memory when browser storage is unavailable. */ }
  }, [attemptId]);

  const syncPending = useCallback(async () => {
    if (syncPromiseRef.current) return syncPromiseRef.current;
    const work = async () => {
      const entries = Object.entries(pendingRef.current);
      if (!entries.length) { setSyncState("saved"); return true; }
      setSyncState("saving");
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8_000);
      try {
        const payload = entries.map(([questionId, value]) => ({ questionId, answer: value.answer, revision: value.revision }));
        const response = await fetch("/api/attempt-responses", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ attemptId, responses: payload }), signal: controller.signal });
        const data = await response.json().catch(() => null) as { error?: string } | null;
        if (!response.ok) {
          setSyncState(response.status === 409 ? "error" : "offline");
          setAuthRequired(response.status === 401);
          setNotice(data?.error ?? "Answers could not be synchronized. They remain saved on this device.");
          return false;
        }
        acknowledgePendingAnswers(pendingRef.current, entries);
        persistDraft();
        setOnline(true);
        setAuthRequired(false);
        setSyncState(Object.keys(pendingRef.current).length ? "saving" : "saved");
        if (!Object.keys(pendingRef.current).length) setNotice("");
        return !Object.keys(pendingRef.current).length;
      } catch {
        setOnline(false); setSyncState("offline");
        setNotice("Connection interrupted. Your answers are safe on this device and will retry automatically.");
        return false;
      } finally {
        window.clearTimeout(timeout);
      }
    };
    syncPromiseRef.current = work().finally(() => { syncPromiseRef.current = null; });
    return syncPromiseRef.current;
  }, [attemptId, persistDraft]);

  const scheduleSync = useCallback(() => {
    if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(() => void syncPending(), 450);
  }, [syncPending]);

  const queueAnswer = useCallback((questionId: string, answer: string) => {
    const revision = revisionRef.current = Math.max(revisionRef.current + 1, Date.now() * 1000, (localAnswersRef.current[questionId]?.revision ?? 0) + 1);
    answersRef.current = { ...answersRef.current, [questionId]: answer };
    setAnswers((current) => ({ ...current, [questionId]: answer }));
    if (homeworkMode) setFeedback((current) => ({ ...current, [questionId]: null }));
    pendingRef.current[questionId] = { answer, revision };
    localAnswersRef.current[questionId] = { answer, revision };
    persistDraft();
    setSyncState(navigator.onLine ? "saving" : "offline");
    scheduleSync();
  }, [homeworkMode, persistDraft, scheduleSync]);

  const responseSnapshot = useCallback((): ExamResponseSnapshot[] => questions.flatMap((question) => {
    const local = localAnswersRef.current[question.id];
    const answer = answersRef.current[question.id] ?? question.answer ?? "";
    const revision = local?.revision ?? question.serverRevision ?? 0;
    return answer.trim() || revision > question.serverRevision ? [{ questionId: question.id, answer, revision }] : [];
  }), [questions]);

  const sendPendingBeacon = useCallback(() => {
    const entries = Object.entries(pendingRef.current);
    if (!entries.length || !navigator.sendBeacon) return;
    const responses = entries.map(([questionId, value]) => ({ questionId, answer: value.answer, revision: value.revision }));
    navigator.sendBeacon("/api/attempt-responses", JSON.stringify({ attemptId, responses }));
  }, [attemptId]);

  useEffect(() => {
    activeRef.current = true;
    try {
      const stored = JSON.parse(localStorage.getItem(draftKey(attemptId)) ?? "null") as Partial<StoredDraft> | null;
      if (stored && typeof stored === "object") {
        const validQuestionIds = new Set(questions.map((question) => question.id));
        const valid = (value: PendingAnswer | undefined) => typeof value?.answer === "string" && Number.isSafeInteger(value.revision) && value.revision >= 0;
        const storedAnswers = stored.answers && typeof stored.answers === "object" ? stored.answers : stored.pending;
        const localAnswers = Object.fromEntries(Object.entries(storedAnswers ?? {}).filter(([questionId, value]) => validQuestionIds.has(questionId) && valid(value)));
        localAnswersRef.current = Object.fromEntries(questions.map((question) => {
          const local = localAnswers[question.id];
          return [question.id, local && local.revision >= question.serverRevision ? local : { answer: question.answer ?? "", revision: question.serverRevision ?? 0 }];
        }));
        pendingRef.current = Object.fromEntries(Object.entries(stored.pending ?? {}).filter(([questionId, value]) => validQuestionIds.has(questionId) && valid(value) && value.revision > (questions.find((question) => question.id === questionId)?.serverRevision ?? 0)));
        revisionRef.current = Math.max(0, ...Object.values(localAnswersRef.current).map((value) => value.revision));
        const restoredAnswers = Object.fromEntries(Object.entries(localAnswersRef.current).map(([questionId, value]) => [questionId, value.answer]));
        answersRef.current = restoredAnswers;
        setAnswers(restoredAnswers);
        const storedSubmission = readStoredSubmission(stored.submission, validQuestionIds);
        if (storedSubmission?.timed && deadline !== null && deadline <= Date.now()) {
          submissionRef.current = storedSubmission;
          timedSubmissionPending.current = true;
        }
        persistDraft();
        if (Object.keys(pendingRef.current).length) window.setTimeout(() => {
          setSyncState(navigator.onLine ? "saving" : "offline");
          void syncPending();
        }, 0);
      }
    } catch { /* A malformed old draft is ignored without deleting recoverable browser data. */ }
    return () => { activeRef.current = false; if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current); };
  }, [attemptId, deadline, persistDraft, questions, syncPending]);

  useEffect(() => {
    if (!deadline) return;
    const update = () => setRemaining(Math.max(0, deadline - (Date.now() + serverOffset)));
    const timer = window.setInterval(update, 250);
    return () => window.clearInterval(timer);
  }, [deadline, serverOffset]);

  useEffect(() => {
    if (!examMode || responsesClosed || autoSubmitted) return;
    let disposed = false;
    let requesting = false;
    let wakeLock: ScreenWakeLockHandle | null = null;
    let retryTimer: number | null = null;

    const scheduleRetry = (acquire: () => Promise<void>) => {
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      retryTimer = window.setTimeout(() => void acquire(), 30_000);
    };
    const acquire = async () => {
      if (disposed || requesting || wakeLock || document.visibilityState !== "visible") return;
      requesting = true;
      setWakeLockState("requesting");
      const nextLock = await requestScreenWakeLock();
      requesting = false;
      if (disposed) { await nextLock?.release().catch(() => undefined); return; }
      if (!nextLock) { setWakeLockState("unavailable"); scheduleRetry(acquire); return; }
      wakeLock = nextLock;
      setWakeLockState("active");
      nextLock.addEventListener("release", () => {
        if (disposed || wakeLock !== nextLock) return;
        wakeLock = null;
        setWakeLockState("unavailable");
        if (document.visibilityState === "visible") scheduleRetry(acquire);
      }, { once: true });
    };
    const visibility = () => { if (document.visibilityState === "visible") void acquire(); };

    void acquire();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      disposed = true;
      document.removeEventListener("visibilitychange", visibility);
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      void wakeLock?.release().catch(() => undefined);
      wakeLock = null;
    };
  }, [autoSubmitted, examMode, responsesClosed]);

  const warningFor = useCallback((count: number) => {
    if (!examMode) return "";
    if (examMode.violationAction === "warn") return count > examMode.allowedFocusExits ? "This interruption is flagged for your teacher to review." : `${examMode.allowedFocusExits - count} permitted interruption${examMode.allowedFocusExits - count === 1 ? "" : "s"} remaining.`;
    if (count >= examMode.allowedFocusExits) return "FINAL WARNING: Leaving again will submit your assessment automatically.";
    const remainingExits = examMode.allowedFocusExits - count;
    return `${remainingExits} permitted interruption${remainingExits === 1 ? "" : "s"} remaining.`;
  }, [examMode]);

  const applyActivityResult = useCallback((result: Awaited<ReturnType<typeof sendExamActivity>> | null, violation = false) => {
    if (!result) return;
    if ("error" in result) { setVerifyingExit(false); setExamWarning(result.error ?? "This exit is saved locally and will be verified when the connection returns."); return; }
    setFocusViolations((current) => Math.max(current, result.focusViolations));
    setVerifyingExit(false);
    if (result.autoSubmitted) { autoSubmitKnown.current = true; setAutoSubmitted(true); setFullscreenBlocked(true); setExamWarning(""); persistDraft(); window.setTimeout(() => { if (activeRef.current) router.refresh(); }, 1200); return; }
    if (violation) setExamWarning(`Focus exits: ${result.focusViolations}. ${warningFor(result.focusViolations)}`);
  }, [persistDraft, router, warningFor]);

  const logActivity = useCallback(async (eventType: ExamActivityEvent, awayDurationSeconds?: number, violation = false, keepalive = false) => {
    if (!examMode || !activeRef.current || autoSubmitKnown.current) return;
    if (violation) { setVerifyingExit(true); setExamWarning("Checking this exit against your teacher's limit…"); }
    const result = await sendExamActivity(attemptId, eventType, awayDurationSeconds, keepalive, violation ? responseSnapshot() : undefined);
    applyActivityResult(result, violation);
  }, [applyActivityResult, attemptId, examMode, responseSnapshot]);

  useEffect(() => {
    const onlineHandler = () => { setOnline(true); setSyncState(Object.keys(pendingRef.current).length ? "saving" : "saved"); void syncPending(); if (examMode) void flushExamActivityQueue(attemptId).then((result) => { applyActivityResult(result); if (result && !("error" in result)) setVerifyingExit(false); }); };
    const offlineHandler = () => { setOnline(false); if (Object.keys(pendingRef.current).length) setSyncState("offline"); };
    window.addEventListener("online", onlineHandler); window.addEventListener("offline", offlineHandler);
    return () => { window.removeEventListener("online", onlineHandler); window.removeEventListener("offline", offlineHandler); };
  }, [applyActivityResult, attemptId, examMode, syncPending]);

  useEffect(() => {
    const retry = window.setInterval(() => { if (Object.keys(pendingRef.current).length && document.visibilityState === "visible") void syncPending(); }, 5_000);
    const retryVisible = () => { if (document.visibilityState === "visible" && Object.keys(pendingRef.current).length) void syncPending(); };
    document.addEventListener("visibilitychange", retryVisible);
    return () => { window.clearInterval(retry); document.removeEventListener("visibilitychange", retryVisible); };
  }, [syncPending]);

  useEffect(() => {
    if (!examMode) return;
    const refreshIfChanged = async () => {
      if (document.visibilityState !== "visible" || !navigator.onLine || statusRefreshInFlight.current) return;
      statusRefreshInFlight.current = true;
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8_000);
      try {
        const response = await fetch(`/api/attempt-status?attemptId=${encodeURIComponent(attemptId)}`, { cache: "no-store", credentials: "same-origin", signal: controller.signal });
        if (response.status === 401) { setAuthRequired(true); setNotice("Your session needs to be renewed. Your answers remain safe on this device."); return; }
        if (!response.ok) return;
        const status = await response.json() as AttemptStatus;
        setServerOffset(new Date(status.serverNow).getTime() - Date.now());
        setAuthRequired(false);
        if (status.status !== "in_progress" || status.assignmentStatus !== "published" || status.expiresAt !== expiresAt || !status.examMode || status.examMode.requireFullscreen !== examMode.requireFullscreen || status.examMode.trackFocusExits !== examMode.trackFocusExits || status.examMode.allowedFocusExits !== examMode.allowedFocusExits || status.examMode.violationAction !== examMode.violationAction) router.refresh();
      } catch { /* Autosave owns the visible connection state; status polling is best-effort. */ }
      finally { window.clearTimeout(timeout); statusRefreshInFlight.current = false; }
    };
    void refreshIfChanged();
    const timer = window.setInterval(() => void refreshIfChanged(), paperMode ? 5_000 : 15_000);
    window.addEventListener("online", refreshIfChanged);
    return () => { window.clearInterval(timer); window.removeEventListener("online", refreshIfChanged); };
  }, [attemptId, examMode, expiresAt, paperMode, router]);

  useEffect(() => {
    if (!examMode || responsesClosed || autoSubmitted) return;
    const recordFullscreenExit = (keepalive = false) => {
      if (!examMode.requireFullscreen || autoSubmitKnown.current || !fullscreenExitTracker.current.beginExit()) return;
      setFullscreenBlocked(true);
      void logActivity("fullscreen_exited", undefined, true, keepalive);
    };
    const enforceFullscreen = (keepalive = false) => {
      if (examMode.requireFullscreen && !isSecureTestFullscreenActive()) recordFullscreenExit(keepalive);
    };
    const visibility = () => {
      if (document.visibilityState === "hidden") {
        awayAt.current = Date.now();
        sendPendingBeacon();
        if (examMode.requireFullscreen) recordFullscreenExit(true);
        else if (examMode.trackFocusExits) void logActivity("page_hidden", undefined, true, true);
      } else {
        const duration = awayAt.current ? Math.round((Date.now() - awayAt.current) / 1000) : undefined;
        awayAt.current = null;
        enforceFullscreen();
        window.setTimeout(() => void logActivity("page_visible", duration), 150);
      }
    };
    const blur = () => { if (document.visibilityState === "visible") { if (examMode.requireFullscreen) recordFullscreenExit(true); void logActivity("window_blur"); } };
    const focus = () => { if (document.visibilityState === "visible") { enforceFullscreen(); void logActivity("window_focus"); } };
    const pageHide = () => { sendPendingBeacon(); if (examMode.requireFullscreen) recordFullscreenExit(true); };
    const fullscreen = () => enforceFullscreen();

    const iPadMode = isIPadOS();
    if (examMode.requireFullscreen && !isSecureTestFullscreenActive()) window.setTimeout(recordFullscreenExit, 0);
    document.addEventListener("visibilitychange", visibility);
    if (!iPadMode) window.addEventListener("blur", blur);
    window.addEventListener("focus", focus);
    if (!iPadMode) window.addEventListener("pagehide", pageHide);
    const unsubscribeFullscreen = subscribeToFullscreen(fullscreen);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("blur", blur);
      window.removeEventListener("focus", focus);
      window.removeEventListener("pagehide", pageHide);
      unsubscribeFullscreen();
    };
  }, [autoSubmitted, examMode, logActivity, responsesClosed, sendPendingBeacon]);

  useEffect(() => {
    if (!fullscreenBlocked || autoSubmitted) return;
    const previousOverflow = document.body.style.overflow;
    const keepFocusOnWarning = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      event.preventDefault();
      restoreButtonRef.current?.focus();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", keepFocusOnWarning, true);
    window.setTimeout(() => restoreButtonRef.current?.focus(), 0);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", keepFocusOnWarning, true); };
  }, [autoSubmitted, fullscreenBlocked]);

  const restoreFullscreen = async () => {
    if (autoSubmitKnown.current || verifyingExit || restoringFullscreen.current) return;
    restoringFullscreen.current = true;
    setVerifyingExit(true);
    try {
      if (!canEnterSecureTestFullscreen()) throw new Error("unsupported");
      const recovery = await restoreFullscreenBeforeVerification(
        () => requestSecureTestFullscreen(),
        () => { fullscreenExitTracker.current.markRestored(); return flushExamActivityQueue(attemptId); },
      );
      if (!recovery.restored) throw new Error("not-entered");
      const queuedResult = recovery.result; applyActivityResult(queuedResult);
      if (queuedResult && "error" in queuedResult) {
        if (examMode?.violationAction === "warn" && isSecureTestFullscreenActive()) { setFullscreenBlocked(false); setExamWarning("This interruption is safely queued on this device and will synchronize when the connection returns."); }
        return;
      }
      if (autoSubmitKnown.current) return;
      const restoredResult = await sendExamActivity(attemptId, "fullscreen_restored"); applyActivityResult(restoredResult);
      if (restoredResult && !("error" in restoredResult) && !autoSubmitKnown.current && isSecureTestFullscreenActive()) { setFullscreenBlocked(false); setExamWarning(""); }
    }
    catch { setVerifyingExit(false); await logActivity("fullscreen_unavailable"); setExamWarning("Fullscreen could not be restored. Try again to continue the assessment."); }
    finally { restoringFullscreen.current = false; }
  };

  const checkFeedback = async (questionId: string, answer: string) => {
    if (examMode?.requireFullscreen && (fullscreenBlocked || !isSecureTestFullscreenActive())) { setFullscreenBlocked(true); return; }
    setCheckingQuestionId(questionId);
    try {
      if (!(await syncPending())) { setNotice("Feedback will be available after this answer synchronizes."); setCheckingQuestionId(null); return; }
      const result = homeworkMode
        ? await checkHomeworkResponse(attemptId, questionId, answer)
        : await saveStudentResponseWithFeedback(attemptId, questionId, answer, !examMode);
      if ("error" in result) setNotice(result.error);
      else {
        setNotice("");
        if (!homeworkMode || answersRef.current[questionId] === answer) {
          if (homeworkMode && !examMode) pendingFeedback.current = questionId;
          setFeedback((current) => ({ ...current, [questionId]: result }));
        }
        if (!examMode) refreshProgress(result.isCorrect);
      }
    } catch { setNotice("Feedback is waiting for a connection. Your answer remains saved on this device."); }
    setCheckingQuestionId(null);
  };
  const save = (questionId: string, answer: string, checkImmediately = false) => { if (responsesClosed || fullscreenBlocked || (examMode?.requireFullscreen && !isSecureTestFullscreenActive()) || autoSubmitted || (deadline !== null && remaining === 0)) { if (examMode?.requireFullscreen && !isSecureTestFullscreenActive()) setFullscreenBlocked(true); return; } queueAnswer(questionId, answer); if (checkImmediately) void checkFeedback(questionId, answer); };

  const submit = useCallback((timed = false) => {
    if (submitting || autoSubmitted || (!timed && !responsesClosed && (fullscreenBlocked || (examMode?.requireFullscreen && !isSecureTestFullscreenActive())))) { if (!timed && examMode?.requireFullscreen && !isSecureTestFullscreenActive()) setFullscreenBlocked(true); return; }
    if (timed) timedSubmissionPending.current = true;
    if (!submissionRef.current && (!responsesClosed || (timed && deadline !== null))) submissionRef.current = {
      responses: responseSnapshot(),
      clientSubmittedAt: new Date(timed && deadline !== null ? deadline : Date.now()).toISOString(),
      timed,
    };
    if (submissionRef.current) persistDraft();
    startSubmitting(async () => {
      setNotice(timed && homeworkMode ? "The homework deadline has arrived. Closing your saved work..." : timed ? "Time is up. Submitting your final answer snapshot..." : "Submitting your final answer snapshot...");
      try {
        const snapshot = submissionRef.current;
        if (!snapshot) {
          const result = examMode ? await submitExamAttempt(attemptId) : await submitStudentAttempt(attemptId);
          if (result.error) { setNotice(result.error); return; }
          submissionComplete.current = true; localStorage.removeItem(draftKey(attemptId)); if (homeworkMode) router.replace(`${window.location.pathname}?attempt=${attemptId}#attempt-result`); else router.refresh(); return;
        }
        const result = await submitAttemptSnapshot(attemptId, snapshot.responses, snapshot.clientSubmittedAt, snapshot.timed);
        if (result.error) { timedSubmissionPending.current = timed && result.error.includes("Keep this page open"); if (!timed) { submissionRef.current = null; persistDraft(); } setNotice(result.error); }
        else { timedSubmissionPending.current = false; submissionComplete.current = true; localStorage.removeItem(draftKey(attemptId)); if (homeworkMode) router.replace(`${window.location.pathname}?attempt=${attemptId}#attempt-result`); else router.refresh(); }
      } catch { if (!timed) { submissionRef.current = null; persistDraft(); } setOnline(false); setNotice(timed ? "Submission is waiting for Wi-Fi. Keep this page open; it will retry automatically." : "Submission is waiting for Wi-Fi. Your answers are safe on this device; try Submit again after reconnecting."); }
    });
  }, [attemptId, autoSubmitted, deadline, homeworkMode, examMode, fullscreenBlocked, persistDraft, responseSnapshot, responsesClosed, router, submitting]);

  const confirmAndSubmit = () => {
    const subject = paperMode ? "paper answers" : homeworkMode ? "homework attempt" : "assessment";
    const warning = homeworkMode ? `Finish this ${subject} now? This practice will close, but you can review every solution afterward.` : `Submit your ${subject} now? You will not be able to change these answers afterward.`;
    if (!window.confirm(warning)) return;
    submit(false);
  };

  useEffect(() => {
    if (deadline === null || remaining > 0 || autoSubmitted || timedSubmitStarted.current) return;
    timedSubmitStarted.current = true;
    submit(true);
  }, [autoSubmitted, deadline, remaining, responsesClosed, submit]);
  useEffect(() => {
    if (!timedSubmissionPending.current) return;
    const retry = window.setInterval(() => { if (navigator.onLine && !submitting) submit(true); }, 10_000);
    const retryOnline = () => { if (!submitting) submit(true); };
    window.addEventListener("online", retryOnline);
    return () => { window.clearInterval(retry); window.removeEventListener("online", retryOnline); };
  }, [submit, submitting]);

  const clock = `${String(Math.floor(remaining / 60_000)).padStart(2, "0")}:${String(Math.floor((remaining % 60_000) / 1000)).padStart(2, "0")}`;
  const timeEnded = deadline !== null && remaining === 0;
  const interactionBlocked = fullscreenBlocked || Boolean(examMode?.requireFullscreen && !fullscreenActive) || autoSubmitted || timeEnded;
  const displayQuestions = questionDisplayMode === "all_at_once" ? questions.map((question, index) => ({ question, index })) : questions[currentQuestion] ? [{ question: questions[currentQuestion], index: currentQuestion }] : [];
  const inputDisabled = responsesClosed || interactionBlocked || submitting;
  const syncLabel = syncState === "saved" ? "All answers saved" : syncState === "saving" ? "Saving answers…" : syncState === "offline" ? "Offline · answers safe on this device" : "Answers need attention";

  if (paperMode) {
    const answeredCount = questions.filter((question) => answers[question.id]?.trim()).length;
    const version = formCode?.replace(/^Version\s+/i, "") ?? "—";
    return <section className={`runner ${paperStyles.sheet} ${interactionBlocked ? styles.runnerBlocked : ""}`}>
      <div className="runner-header"><div><p className="eyebrow">Paper answer entry · Version {version}</p><h2>Enter answers in order.</h2><div className={styles.runnerStatus}><span className={`${styles.syncStatus} ${styles[syncState]}`}>{syncLabel}</span><span>{answeredCount} / {questions.length} entered</span><span>Fullscreen exits: {focusViolations}</span></div></div><div className={styles.meta}>{deadline && <strong className={timeEnded ? "timer-expired" : ""}>Answer time: {clock}</strong>}</div></div>
      <section className={paperStyles.intro}><div><p className="eyebrow">Use your printed test</p><h3>One number. One answer.</h3><p>Work straight down this page. Every change saves automatically, including during a brief connection problem.</p></div><div className={paperStyles.version}><span>Assigned paper</span><strong>Version {version}</strong></div></section>
      {responsesClosed && <p className="form-note lifecycle-note">Answers can no longer be changed. Ask your teacher if you need help.</p>}
      <div className={paperStyles.grid}>{questions.map((question, index) => <article className={paperStyles.answer} key={question.id}><span className={paperStyles.number}>{index + 1}</span>{question.type === "multiple_choice" ? <div aria-label={`Question ${index + 1} choices`} className={paperStyles.choices}>{question.options?.map((option, optionIndex) => { const label = String.fromCharCode(65 + optionIndex); return <label aria-label={`Question ${index + 1}, choice ${label}`} key={option.id}><input checked={answers[question.id] === option.id} disabled={inputDisabled} name={question.id} onChange={() => save(question.id, option.id)} type="radio" /><span>{label}</span></label>; })}</div> : <label className={paperStyles.numeric}>{question.type === "numeric" ? "Numerical answer" : "Answer"}<input aria-label={`Answer for question ${index + 1}`} disabled={inputDisabled} inputMode={question.type === "numeric" ? "decimal" : undefined} onChange={(event) => save(question.id, event.target.value)} value={answers[question.id] ?? ""} /></label>}</article>)}</div>
      <div className={paperStyles.footer}><p>You may submit early. Otherwise Jaguar submits the latest saved answer snapshot automatically when the timer reaches zero.</p><button className="teacher-button" disabled={submitting || interactionBlocked} onClick={confirmAndSubmit} type="button">{submitting ? "Submitting…" : "Submit paper answers"} <span aria-hidden="true">→</span></button></div>
      {notice && <p className={syncState === "offline" ? styles.connectionNotice : "notice notice-error"} role="status">{notice}{authRequired && <> <a href={`/login?returnTo=${encodeURIComponent(window.location.pathname)}`}>Sign in again and return to this answer sheet.</a></>}</p>}
      {interactionBlocked && <section aria-live="assertive" className={`${styles.blockOverlay} ${(fullscreenBlocked || (examMode?.requireFullscreen && !fullscreenActive)) && !timeEnded && !autoSubmitted ? styles.fullscreenAlert : ""}`} role="alert">{autoSubmitted ? <><p className="eyebrow">Answers submitted</p><h2>Your paper answers were submitted.</h2><p>Your latest saved answer snapshot is secure.</p></> : (fullscreenBlocked || (examMode?.requireFullscreen && !fullscreenActive)) && !timeEnded ? <><span aria-hidden="true" className={styles.alertIcon}>!</span><p className="eyebrow">Fullscreen exit recorded</p><h2>Return to fullscreen.</h2><p>Answer entry is locked while fullscreen is off. This interruption is visible to your teacher.</p><button className="teacher-button" disabled={verifyingExit} onClick={restoreFullscreen} ref={restoreButtonRef} type="button">{verifyingExit ? online ? "Checking…" : "Waiting for connection…" : "Return to fullscreen"} <span aria-hidden="true">→</span></button></> : <><p className="eyebrow">Answer time is up</p><h2>{submitting ? "Submitting your answers…" : online ? "Finalizing your answers…" : "Waiting for Wi-Fi"}</h2><p>{online ? "Jaguar is submitting your latest answer snapshot." : "Keep this page open. Your answers are safe on this device and will submit after reconnection."}</p></>}</section>}
    </section>;
  }

  const practice = homeworkMode && !examMode;
  const singleQuestion = questionDisplayMode === "one_at_a_time";
  function goToPracticeQuestion(index: number) {
    if (singleQuestion) setCurrentQuestion(index);
    requestAnimationFrame(() => document.getElementById(`practice-${questions[index].id}`)
      ?.scrollIntoView({ block: "start" }));
  }

  return <section className={`runner ${practice ? controls.homework : ""} ${interactionBlocked ? styles.runnerBlocked : ""}`}><div className="runner-header"><div><p className="eyebrow">{examMode ? "Secure mode · Exam Mode" : homeworkMode ? "Homework · Learn and revise" : "Active attempt"}</p><h2>{questions.length} questions</h2><div className={styles.runnerStatus}><span className={`${styles.syncStatus} ${styles[syncState]}`}>{syncLabel}</span>{formCode && !homeworkMode && <span>Form {formCode}</span>}{examMode && <><span>Focus exits: {focusViolations} · allowance {examMode.allowedFocusExits}</span><span>{wakeLockState === "active" ? "Screen sleep blocked" : wakeLockState === "requesting" ? "Blocking screen sleep…" : "Keep laptop awake manually"}</span></>}</div></div><div className={styles.meta}>{deadline && <strong className={timeEnded ? "timer-expired" : ""}>{homeworkMode ? "Deadline in" : "Time remaining"}: {clock}</strong>}{allowGraphingCalculator ? <AssessmentGrapherLauncher attemptId={attemptId} disabled={interactionBlocked || responsesClosed || submitting} /> : null}</div></div>{examWarning && !interactionBlocked && <section className={styles.warning} role="status"><strong>Exam Mode activity</strong><p>{examWarning}</p></section>}{homeworkMode && !responsesClosed && <p className="form-note lifecycle-note"><strong>Practice, not a grade.</strong> Check each solution, use the lesson when you need it, and change your answer until it makes sense. Every change saves automatically.</p>}{responsesClosed && <p className="form-note lifecycle-note">Overdue. Answers can no longer be changed. {deadline ? homeworkMode ? "Jaguar is closing your latest saved practice automatically." : "Your final browser snapshot will be submitted through the offline recovery window." : "Submitting now grades only work already synchronized to the server."}</p>}
    {questionDisplayMode === "one_at_a_time" && <nav aria-label="Question navigation" className={`${styles.questionNavigator} ${examMode ? styles.secureNavigator : ""}`}>{questions.map((question, index) => { const itemFeedback = feedback[question.id]; const state = itemFeedback ? itemFeedback.isCorrect ? styles.correct : styles.incorrect : answers[question.id]?.trim() ? styles.answered : ""; return <button aria-current={index === currentQuestion ? "step" : undefined} aria-label={`Question ${index + 1}: ${itemFeedback ? itemFeedback.isCorrect ? "correct" : "incorrect" : answers[question.id]?.trim() ? "answered" : "not answered"}`} className={`${styles.questionNavButton} ${index === currentQuestion ? styles.active : ""} ${state}`} disabled={interactionBlocked} key={question.id} onClick={() => practice ? goToPracticeQuestion(index) : setCurrentQuestion(index)} type="button">{index + 1}</button>; })}</nav>}
    {displayQuestions.map(({ question, index }) => { const itemFeedback = feedback[question.id]; const correctOptionIndex = itemFeedback?.correctAnswer && question.options ? question.options.findIndex((option) => option.id === itemFeedback.correctAnswer) : -1; const solution = correctOptionIndex >= 0 ? <><b>{String.fromCharCode(65 + correctOptionIndex)}.</b> <MathText>{question.options![correctOptionIndex].text}</MathText></> : itemFeedback?.correctAnswer ? <MathText>{itemFeedback.correctAnswer}</MathText> : null;
      const checking = checkingQuestionId === question.id;
      const response = answers[question.id] ?? "";
      return <article className={practice ? `student-question ${controls.scope}` : "student-question"} key={question.id}
        id={practice ? `practice-${question.id}` : undefined}><div className="question-number">Question {index + 1}{!homeworkMode && <> · {question.points} {question.points === 1 ? "point" : "points"}</>}</div><div className="question-prompt"><MathText>{question.prompt}</MathText></div>{question.type === "multiple_choice" ? <div className="answer-options" id={practice ? `fields-${question.id}` : undefined}>{question.options?.map((option, optionIndex) => <label key={option.id}><input checked={answers[question.id] === option.id} disabled={inputDisabled} name={question.id} onChange={() => save(question.id, option.id, showFeedbackAfterEachQuestion && !homeworkMode)} type="radio" /><b>{String.fromCharCode(65 + optionIndex)}</b><MathText>{option.text}</MathText></label>)}</div> : <label className="answer-text" id={practice ? `fields-${question.id}` : undefined}>Your answer<input disabled={inputDisabled}
          onKeyDown={practice ? event => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing && response.trim() && !checkingQuestionId) {
              event.preventDefault();
              void checkFeedback(question.id, response);
            }
          } : undefined} onChange={(event) => save(question.id, event.target.value)} value={answers[question.id] ?? ""} /></label>}{!practice && (homeworkMode || (showFeedbackAfterEachQuestion && question.type !== "multiple_choice")) && <button className="secondary-inline-button homework-check-button" disabled={inputDisabled || checkingQuestionId === question.id || !answers[question.id]?.trim()} onClick={() => void checkFeedback(question.id, answers[question.id] ?? "")} type="button">{checkingQuestionId === question.id ? "Checking…" : homeworkMode ? "Check answer & solution" : "Check answer"}</button>}{homeworkMode && question.learningHelp && <a className="homework-video-link" href={question.learningHelp.videoHref} rel="noreferrer" target="_blank"><span aria-hidden="true">▶</span><span><small>Lesson for {question.learningHelp.skillName}</small><strong>{question.learningHelp.videoTitle}</strong></span><b aria-hidden="true">↗</b></a>}{itemFeedback && (homeworkMode || showFeedbackAfterEachQuestion) && <section id={practice ? `feedback-${question.id}` : undefined} aria-live="polite" className={itemFeedback.isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect}><strong>{itemFeedback.isCorrect ? "You’ve got it." : "Not yet—use the solution, then change your answer and check again."}</strong>{homeworkMode && solution && <div className="homework-solution"><span>Solution</span><div>{solution}</div>{itemFeedback.explanation && <p><MathText>{itemFeedback.explanation}</MathText></p>}</div>}{!homeworkMode && itemFeedback.isCorrect && <> · {itemFeedback.pointsAwarded} points</>}</section>}
        {practice && !responsesClosed && (
          <ActionBar label={`Question ${index + 1} controls`}>
            {singleQuestion && index > 0 && (
              <button type="button" aria-label="Previous question" disabled={interactionBlocked}
                onClick={() => goToPracticeQuestion(index - 1)}>←<span className={controls.wide}>Previous</span></button>
            )}
            <AnswerJump target={`fields-${question.id}`} disabled={inputDisabled} />
            {(singleQuestion || itemFeedback) && index + 1 < questions.length && (
              <button type="button" aria-label="Next question" disabled={interactionBlocked}
                onClick={() => goToPracticeQuestion(index + 1)}>Next →</button>
            )}
            <button type="button" aria-label={checking ? "Checking…" : "Check answer & solution"}
              disabled={inputDisabled || checkingQuestionId !== null || !response.trim()}
              onClick={() => void checkFeedback(question.id, response)}>
              {checking ? "Checking…" : <>Check answer<span className={controls.wide}>&amp; solution</span></>}
            </button>
          </ActionBar>
        )}
      </article>;
    })}
    {singleQuestion && practice && currentQuestion === questions.length - 1 && (
      <div className={styles.questionControls}>
        <button className="teacher-button" disabled={submitting || interactionBlocked} onClick={confirmAndSubmit} type="button">
          {submitting ? "Submitting..." : "Finish practice →"}
        </button>
      </div>
    )}
    {singleQuestion && !practice && <div className={styles.questionControls}><button className="secondary-inline-button" disabled={interactionBlocked || currentQuestion === 0} onClick={() => setCurrentQuestion((current) => current - 1)} type="button">← Previous</button>{currentQuestion === questions.length - 1 ? <button className="teacher-button" disabled={submitting || interactionBlocked} onClick={confirmAndSubmit} type="button">{submitting ? "Submitting..." : homeworkMode ? "Finish practice" : "Submit assessment"} <span aria-hidden="true">→</span></button> : <button className="secondary-inline-button" disabled={interactionBlocked} onClick={() => setCurrentQuestion((current) => current + 1)} type="button">Next question →</button>}</div>}
    {notice && <p className={syncState === "offline" ? styles.connectionNotice : "notice notice-error"} role="status">{notice}{authRequired && <> <a href={`/login?returnTo=${encodeURIComponent(window.location.pathname)}`}>Sign in again and return to this test.</a></>}</p>}{questionDisplayMode === "all_at_once" && <button className="teacher-button" disabled={submitting || interactionBlocked} onClick={confirmAndSubmit} type="button">{submitting ? "Submitting..." : homeworkMode ? "Finish practice" : "Submit assignment"} <span aria-hidden="true">→</span></button>}{interactionBlocked && <section aria-live="assertive" className={`${styles.blockOverlay} ${(fullscreenBlocked || (examMode?.requireFullscreen && !fullscreenActive)) && !timeEnded && !autoSubmitted ? styles.fullscreenAlert : ""}`} role="alert">{autoSubmitted ? <><p className="eyebrow">Assessment submitted</p><h2>Exam Mode submitted your work.</h2><p>The configured focus-exit limit was exceeded. Your latest browser snapshot was saved before submission, and the local recovery copy remains on this device.</p></> : (fullscreenBlocked || (examMode?.requireFullscreen && !fullscreenActive)) && !timeEnded ? <><span aria-hidden="true" className={styles.alertIcon}>!</span><p className="eyebrow">Critical test security warning · Exit recorded</p><h2>NEVER EXIT FULLSCREEN.</h2><p>The entire test is locked while fullscreen is off. This interruption is being recorded and will be visible to your teacher. {examWarning || warningFor(focusViolations)}</p><strong className={styles.alertInstruction}>{verifyingExit ? "Do not leave this page. Your attempt status is being verified." : "Return to fullscreen immediately. Do not switch tabs, windows, or apps at any time during the test."}</strong><button className="teacher-button" disabled={verifyingExit} onClick={restoreFullscreen} ref={restoreButtonRef} type="button">{verifyingExit ? online ? "Checking attempt status…" : "Waiting for connection…" : "Return to fullscreen"} <span aria-hidden="true">→</span></button></> : <><p className="eyebrow">{homeworkMode ? "Homework closed" : "Time is up"}</p><h2>{homeworkMode ? submitting ? "Closing your practice…" : online ? "Saving your final practice answers…" : "Waiting for Wi-Fi" : submitting ? "Submitting your assessment…" : online ? "Finalizing your assessment…" : "Waiting for Wi-Fi"}</h2><p>{online ? homeworkMode ? "Jaguar is preparing your mistake review and next learning steps." : "Your synchronized answers are being submitted." : "Keep this page open. Your answers are safe on this device and finalization will retry after reconnection."}</p></>}</section>}</section>;
}
