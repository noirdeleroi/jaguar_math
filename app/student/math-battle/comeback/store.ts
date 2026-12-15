import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { battleStore } from "../store";
import { classMisses, personalMisses, queue, uuid, type Records, type Ref } from "./practice";

export async function loadPractice(ref?:Ref, group?:string) {
  const store = await battleStore();
  if (!store) return null;
  const db = createAdminClient();
  const student = store.id;
  async function fromClass(id:string) {
    if (!uuid.test(id)) return [];
    const {data,error} = await db.rpc("class_battle_sync",{p_actor:student,p_class:id,p_op:"sync"});
    if (error?.code === "42501") return [];
    if (error) throw new Error("Couldn’t load class review.");
    return classMisses(data.state,student,id);
  }
  const misses = group ? await fromClass(group) : personalMisses(await store.history());
  const ids = [...new Set(misses.map(m=>m.match))];
  const table = () => db.from("math_comebacks");
  const {data,error} = ids.length ? await table().select("match_id, round_index, attempts, solved_at")
    .eq("student_id",student).in("match_id",ids) : {data:[],error:null};
  if (error) throw new Error("Couldn’t load comeback progress.");
  return { ...queue(misses,data ?? [],ref),table,student };
}

export async function battleRecords(student:string):Promise<Records> {
  const {data,error} = await createAdminClient().rpc("math_battle_records",{p_student:student});
  if (error) throw new Error("Couldn’t load personal records.");
  return data;
}
