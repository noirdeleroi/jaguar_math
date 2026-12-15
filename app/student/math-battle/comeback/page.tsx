import { requireStudent } from "@/lib/auth";
import { chapterHref } from "@/lib/textbook-path";
import { arcade } from "../../arcade";
import { getAvatar } from "../../avatar/data";
import { battleRecords, loadPractice } from "./store";
import { challenge, lesson, uuid } from "./practice";
import { comebackHref } from "./links";
import { Comeback } from "./session";
import s from "../battle.module.css";

export const metadata = {title:"Comebacks & badges | Jaguar Math"};

export default async function ComebackPage({searchParams}:{
  searchParams:Promise<{match?:string;round?:string;group?:string}>;
}) {
  const student = await requireStudent();
  const {match,round,group} = await searchParams;
  const requested = match!==undefined || round!==undefined;
  const ref = typeof match==="string" && uuid.test(match) && typeof round==="string" && /^[0-4]$/.test(round)
    ? {match,round:Number(round)} : undefined;
  const valid = (!requested || ref) && (group===undefined || (typeof group==="string" && uuid.test(group)));
  const practice = await loadPractice(ref,typeof group==="string" ? group : undefined);
  const [avatar,records] = practice ? await Promise.all([getAvatar(student.id),battleRecords(student.id)]) : [];
  const current = valid ? practice?.current : undefined;
  const next = practice?.next;
  const item = current?.item;
  return <main className={`${s.page} ${arcade.variable}`}>
    <div className={s.shell}>
      <header className={s.header}><h1>Comebacks</h1></header>
      {!practice ? <p>Finish your exam before practicing.</p> :
        !avatar || !records ? <p>Couldn’t load your avatar. Please reload.</p> :
        <Comeback key={item ? item.match+"/"+item.round+"/"+current.attempts : "empty"}
          avatar={avatar} records={records} item={item} unavailable={!valid || (requested && !item)}
          pending={practice.pending} group={group}
          question={item && !current.solved ? challenge(item,current.attempts) : null}
          lessonHref={item && chapterHref(lesson(item))}
          nextHref={next && comebackHref(next.match,next.round,next.group)} />}
    </div>
  </main>;
}
