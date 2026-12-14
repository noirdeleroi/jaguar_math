"use client";

export default function RedirectError({ retry }: { retry: () => void }) {
  return (
    <main className="auth-page">
      <section className="auth-card" role="alert">
        <h1>We couldn’t load your account.</h1>
        <p>Try again to continue with your current session.</p>
        <button className="submit-button" onClick={retry}>Try again</button>
      </section>
    </main>
  );
}
