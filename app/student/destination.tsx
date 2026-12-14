import Link from "next/link";
import { arcade } from "./arcade";
import { CafeHeader } from "./cafe-header";
import { MenuIcon, type Destination } from "./menu-icon";
import s from "./destination.module.css";

export function DestinationPage({ name, title, children }: {
  name: Destination;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className={`${s.page} ${arcade.variable}`}>
      <CafeHeader />
      <div className={s.banner}>
        <h1><MenuIcon name={name} />{title}</h1>
      </div>
      <div className={s.content}>{children}</div>
    </main>
  );
}

type Option = readonly [href: string, title: string, detail: string];

export function Options({ label, options }: { label: string; options: readonly Option[] }) {
  return (
    <nav className={s.options} aria-label={label}>
      {options.map(([href, title, detail]) => (
        <Link key={href} href={href} prefetch={false}>
          <strong>{title}</strong>
          <small>{detail}</small>
          <span aria-hidden="true">›</span>
        </Link>
      ))}
    </nav>
  );
}
