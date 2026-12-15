import { MenuIcon } from "./menu-icon";
import s from "./sat-sections.module.css";

export function ReadingSoon({ variant = "strip" }: { variant?: "strip" | "section" | "board" | "login" }) {
  return (
    <button type="button" disabled title="Coming soon" className={`${s.soon} ${s[variant]}`}>
      <MenuIcon name="learn" />
      <span>SAT Reading and Writing</span>
      <span className={s.badge}>
        <svg viewBox="0 0 12 14" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <path fillRule="evenodd" d="M3 0h6v2h2v4h1v8H0V6h1V2h2zm0 6h6V2H3zm2 3v3h2V9z"/>
        </svg>
        Coming soon
      </span>
    </button>
  );
}

export function SatSections() {
  return (
    <div className={s.sections} role="group" aria-label="SAT sections">
      <span className={s.math} aria-current="true">
        <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <path d="M2 0h2v2h2v2H4v2H2V4H0V2h2zm8 2h6v2h-6zM0 10h2v2H0zm4 0h2v2H4zm-2 2h2v2H2zm-2 2h2v2H0zm4 0h2v2H4zm6-4h6v2h-6zm0 4h6v2h-6z"/>
        </svg>
        SAT Math
      </span>
      <ReadingSoon variant="section" />
    </div>
  );
}
