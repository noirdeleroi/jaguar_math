"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Pixel } from "@/app/student/streak/art";
import s from "./menu.module.css";

export default function CafeMenu({ classes }: { classes: { id: string; name: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  const query = useSearchParams();

  useEffect(() => {
    function outside(event: Event) {
      const panel = menu.current;
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details className={s.menu} ref={menu}>
      <summary><span><Pixel tile={0} /></span>Café</summary>
      <nav aria-label="Class cafés">
        <strong>Visit a class</strong>
        {classes.map(room => (
          <Link key={room.id} href={"/teacher/cafe?class=" + room.id} prefetch={false}
            aria-current={path === "/teacher/cafe" && query.get("class") === room.id ? "page" : undefined}
            onClick={() => { if (menu.current) menu.current.open = false; }}>
            {room.name}
          </Link>
        ))}
        {!classes.length && <Link href="/teacher/classes">Create a class →</Link>}
      </nav>
    </details>
  );
}
