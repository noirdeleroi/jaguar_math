import Link from "next/link";
import { arcade } from "./arcade";
import { MenuIcon, type Destination } from "./menu-icon";
import { SatSections } from "./sat-sections";
import s from "./destination.module.css";

export function DestinationPage({ name, title, children }: {
  name: Destination;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className={`${s.page} ${arcade.variable}`}>
      <div className={s.banner}>
        <h1><MenuIcon name={name} />{title}</h1>
      </div>
      <div className={s.content}>
        {(name === "learn" || name === "practice") && <SatSections />}
        {children}
      </div>
    </main>
  );
}

type Option = readonly [href: string, title: string, detail: string];

export function Options({ label, options, highlightFirst }: {
  label: string;
  options: readonly Option[];
  highlightFirst?: boolean;
}) {
  return (
    <nav className={s.options} aria-label={label}>
      {options.map(([href, title, detail], index) => (
        <Link key={href} href={href} prefetch={false} className={highlightFirst && index === 0 ? s.featured : undefined}>
          <strong>{title}</strong>
          <small>{detail}</small>
          <span aria-hidden="true">›</span>
        </Link>
      ))}
    </nav>
  );
}
