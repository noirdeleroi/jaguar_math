import { createBrowserClient } from "@supabase/ssr";

import { boundedFetch } from "./bounded-fetch";

// Bound auth separately so uploads and assessment saves keep their own deadlines.
const browserFetch: typeof fetch = (input, init) => {
  const url = input instanceof Request ? input.url : input.toString();
  return url.includes("/auth/v1/") ? boundedFetch(input, init) : fetch(input, init);
};

export function createClient() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { global: { fetch: browserFetch } });
}
