"use client";
import { ReadingSoon } from "../student/sat-sections";
import Link from "next/link";
import { withTimeout } from "@/lib/with-timeout";
import { type FormEvent, useState } from "react";
import { passwordForAuthentication } from "@/lib/auth-password";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm({ returnTo }: { returnTo?: string }) {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const redirectPath = returnTo ? `/auth/redirect?returnTo=${encodeURIComponent(returnTo)}` : "/auth/redirect";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;
    setError("");
    if (!signedIn) {
      const form = new FormData(event.currentTarget);
      const email = String(form.get("email") ?? "").trim();
      const password = String(form.get("password") ?? "");
      if (!email || !password) {
        setError("Enter both your email address and password.");
        return;
      }
      setIsLoading(true);
      try {
        const { error } = await withTimeout(createClient().auth.signInWithPassword({
          email, password: passwordForAuthentication(password),
        }), 12000);
        if (error) {
          setError(error.code === "invalid_credentials"
            ? "Check your email and password and try again."
            : error.status === 429 ? "Too many attempts. Wait a minute before trying again."
            : "Sign-in is temporarily unavailable. Please try again.");
          setIsLoading(false);
          return;
        }
      } catch {
        setError("We couldn’t reach Jaguar Math. Check your connection and try again.");
        setIsLoading(false);
        return;
      }
      setSignedIn(true);
    }
    setIsLoading(true);
    // One navigation with the newly written cookies. A stalled redirect can
    // be retried without sending the password a second time.
    window.setTimeout(() => {
      setError("You’re signed in. Try opening your page again.");
      setIsLoading(false);
    }, 12000);
    window.location.replace(redirectPath);
  }

  return <main className="auth-page"><section className="auth-card" aria-labelledby="login-title"><Link className="auth-brand" href="/"><span className="brand-mark" aria-hidden="true">∑</span>Jaguar Math</Link><h1 id="login-title">Welcome back.</h1><p>Sign in with the account provided by your teacher.</p><form onSubmit={handleSubmit} noValidate><label className="form-field" htmlFor="email">Email<input autoComplete="email" id="email" name="email" type="email" required /></label><label className="form-field" htmlFor="password">Password<input autoComplete="current-password" id="password" name="password" type="password" required /></label><p className="form-error" role="alert">{error}</p><button className="submit-button" disabled={isLoading} type="submit">{isLoading ? (signedIn ? "Opening your page…" : "Signing in…") : signedIn ? "Try again" : "Login"}</button></form><p className="auth-footer"><Link href="/">← Back to Jaguar Math</Link></p>
    <ReadingSoon variant="login" />
  </section></main>;
}
