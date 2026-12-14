import { withTimeout } from "@/lib/with-timeout";
import { boundedFetch } from "./bounded-fetch";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { authFailureRequiresLogin, hasSupabaseAuthCookie } from "@/lib/auth-check";

export async function updateSession(request: NextRequest) {
  const originalRequestHeaders = new Headers(request.headers);
  const hadAuthCookie = hasSupabaseAuthCookie(request.cookies.getAll());
  let response = NextResponse.next({ request });
  // Stop SDK refresh retries from issuing more requests after the proxy budget.
  const budget = AbortSignal.timeout(10000);
  const verify: typeof fetch = (input, init) => boundedFetch(input, {
    ...init, signal: init?.signal ? AbortSignal.any([budget, init.signal]) : budget,
  });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { global: { fetch: verify }, cookies: { getAll: () => request.cookies.getAll(), setAll: (cookiesToSet) => { cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value)); response = NextResponse.next({ request }); cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options)); } } });
  const result = await withTimeout(supabase.auth.getClaims(), 10500).catch(() => null);
  if (!result) {
    // Protected pages and API handlers verify identity themselves. Never
    // discard a valid session just because upstream verification stalled.
    console.error("[auth-proxy] verification unavailable");
    return NextResponse.next({ request: { headers: originalRequestHeaders } });
  }
  const { data, error } = result;
  const path = request.nextUrl.pathname;
  if (!data?.claims.sub && (path.startsWith("/student") || path.startsWith("/teacher"))) {
    if (error && !authFailureRequiresLogin(error, hadAuthCookie)) {
      // A parallel request can consume an expiring refresh token first. Keep
      // the original cookie for the protected route's retry instead of
      // clearing it or turning a temporary refresh race into a forced logout.
      console.error(`[auth-proxy] session verification failed temporarily: name=${error.name}; status=${error.status ?? "unknown"}`);
      return NextResponse.next({ request: { headers: originalRequestHeaders } });
    }
    const url = request.nextUrl.clone(); url.pathname = "/login"; url.search = ""; url.searchParams.set("returnTo", `${path}${request.nextUrl.search}`); return NextResponse.redirect(url);
  }
  return response;
}
