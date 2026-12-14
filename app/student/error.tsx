"use client";

export default function StudentError({ retry }: { retry: () => void }) {
  return (
    <main className="auth-page">
      <section className="auth-card" role="alert">
        <h1>We couldn’t open this page.</h1>
        <p>Check your connection and try again. You can also go straight to your assessments.</p>
        <button className="submit-button" onClick={retry}>Try again</button>
        <p className="auth-footer"><a href="/student/assessments">Open assessments</a></p>
      </section>
    </main>
  );
}
