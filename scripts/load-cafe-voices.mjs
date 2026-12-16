// node --env-file=.env.local scripts/load-cafe-voices.mjs <omg.mp3> <chopchop.mp3>
import { readFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";

const paths = process.argv.slice(2);
if (paths.length !== 2) throw new Error("Expected two MP3 paths, OMG followed by ChopChop.");
const rows = await Promise.all(["omg", "chopchop"].map(async (voice, i) => {
  const file = await readFile(paths[i]);
  if (file.length > 65536 || !(file.toString("ascii", 0, 3) === "ID3" || (file[0] === 255 && file[1] >= 224))) {
    throw new Error("Expected a short MP3 for " + voice);
  }
  return { voice, mp3: "\\x" + file.toString("hex") };
}));
const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY,
  { auth: { persistSession: false } });
const { error } = await admin.from("cafe_voice_clips").upsert(rows);
if (error) throw new Error(error.message);
console.log("Loaded OMG and ChopChop.");
