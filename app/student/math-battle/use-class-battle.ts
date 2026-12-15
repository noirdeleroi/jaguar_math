"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Action, StudentRoom, TeacherRoom } from "./class-engine";

type Snapshot<T> = {room:T | null; revision?:number; token?:string; received:number};

// Mount once per class. Never let a slow read replace a newer action.
export function useClassBattle<T extends StudentRoom | TeacherRoom>(classId:string, projector = false) {
  const [snapshot,setSnapshot] = useState<Snapshot<T>>();
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const current = useRef<AbortController | null>(null);
  const request = useCallback(async (cmd:Action & {revision?:number}) => {
    const poll = cmd.action === "sync";
    if (poll && current.current) return;
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    if (!poll) setBusy(true);
    try {
      const res = await fetch("/api/class-battle",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...cmd,classId,projector}),
        signal:AbortSignal.any([controller.signal,AbortSignal.timeout(10000)]),
      });
      const result = await res.json();
      if (controller.signal.aborted) return;
      if (!res.ok) {
        if (res.status === 403 || res.status === 401) setSnapshot(undefined);
        setError(result.error);
        return;
      }
      setSnapshot({...result,received:performance.now()});
      setError(old=>!poll || old.startsWith("Connection") ? "" : old);
    } catch {
      if (!controller.signal.aborted) setError("Connection interrupted. Reconnecting…");
    } finally {
      if (current.current === controller) {
        current.current = null;
        setBusy(false);
      }
    }
  },[classId,projector]);
  const room = snapshot?.room;
  const delay = !snapshot || room?.stage === "question" || room?.stage === "review" ? 1600 : 3000;
  useEffect(()=>{
    const refresh = () => {
      if (!document.hidden && navigator.onLine) void request({action:"sync"});
    };
    const initial = setTimeout(refresh,0);
    const poll = setInterval(refresh,delay);
    document.addEventListener("visibilitychange",refresh);
    window.addEventListener("online",refresh);
    return ()=>{
      current.current?.abort();
      current.current = null;
      clearInterval(poll);
      clearTimeout(initial);
      document.removeEventListener("visibilitychange",refresh);
      window.removeEventListener("online",refresh);
    };
  },[request,delay]);
  function send(cmd:Action) {
    void request({...cmd,token:room?.token ?? snapshot?.token,index:room?.index,revision:snapshot?.revision});
  }
  return {room,send,busy,error,received:snapshot?.received ?? 0,loading:!snapshot};
}
