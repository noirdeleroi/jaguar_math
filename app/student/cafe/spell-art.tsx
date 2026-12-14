import type { Spell } from "./room";
import s from "./spells.module.css";

function Face({ frown = false }: { frown?: boolean }) {
  return <>
    <path fill="#352345" d="M10 11h2v3h-2zm10 0h2v3h-2z" />
    <path fill="#ff8598" d="M8 14h4v2H8zm12 0h4v2h-4z" />
    <path fill="#482749" d={frown ? "M14 15h1v-1h2v1h1v1h-1v-1h-2v1h-1z" : "M14 14h1v1h2v-1h1v2h-4z"} />
  </>;
}

function Bubble({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x},${y})`}>
    <path fill="#61417f" d="M2 0h5v1h1v1h1v5H8v1H7v1H2V8H1V7H0V2h1V1h1z" />
    <path fill="#65ecff" d="M2 1h5v1h1v5H7v1H2V7H1V2h1z" />
    <path fill="#fc8cd9" d="M2 5h5v2H6v1H3V7H2z" />
    <path fill="white" d="M2 3h1V2h2v1H4v1H3v1H2zM6 6h1v1H6z" />
  </g>;
}

function Heart() {
  return <>
    <path fill="#681b46" d="M2 0h4v1h2V0h4v1h1v1h1v5h-1v1h-1v1h-1v1h-1v1H9v1H8v1H6v-1H5v-1H4v-1H3V9H2V8H1V7H0V2h1V1h1z" />
    <path fill="#d51c55" d="M2 1h4v1h2V1h4v1h1v5h-1v1h-1v1h-1v1H9v1H8v1H6v-1H5v-1H4V9H3V8H2V7H1V2h1z" />
    <path fill="currentColor" d="M2 1h4v1h2V1h4v5h-1v1h-1v1H8v1H5V8H3V7H2V6H1V2h1z" />
    <path fill="#fff1e0" d="M3 2h2v1H3v2H2V3h1z" />
  </>;
}

export function FlowingHearts() {
  return (
    <svg className={s.hearts} aria-hidden="true" viewBox="0 0 100 100" shapeRendering="crispEdges">
      {[0, 1].map(side => (
        <g key={side} transform={side ? "translate(100 0) scale(-1 1)" : undefined}>
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i} className={s.heart} style={{ animationDelay: `-${(i * 2 + side) * 0.36}s` }}>
              <Heart />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

const sprites = {
  love: <>
    <g className={s.pulse}>
      <g transform="translate(4 4) scale(1.7)" color="#ff557a"><Heart /></g>
      <g transform="translate(21 1) scale(.75)" color="#ff96ce"><Heart /></g>
    </g>
    <path fill="#ffbb38" d="M3 0h2v2h2v2H5v2H3V4H1V2h2zm23 18h2v2h2v2h-2v2h-2v-2h-2v-2h2z" />
  </>,
  cloud: <>
    <path fill="#382447" d="M11 2h9v2h3v3h4v2h2v2h2v7h-2v2H3v-2H1v-7h2V9h2V7h4V4h2z" />
    <path fill="#aec4ff" d="M12 4h7v2h2v3h5v2h2v2h1v4h-2v1H5v-1H3v-5h2v-2h5V7h2z" />
    <path fill="#edf6ff" d="M12 4h7v2h2v3h4v2h2v4h-3v2H8v-1H4v-4h1v-2h5V7h2z" />
    <Face frown />
    <g className={s.drops}>
      <path fill="#3874bc" d="M6 21h2v4H5v-2h1zm10 2h2v4h-3v-2h1zm9-2h2v4h-3v-2h1z" />
      <path fill="#84faff" d="M6 21h1v3H5v-1h1zm10 2h1v3h-2v-1h1zm9-2h1v3h-2v-1h1z" />
    </g>
  </>,
  sun: <>
    <path className={s.rays} fill="#ffb429" d="M15 0h3v4h-3zM5 3h3v2h2v3H7V6H5zm20 0h3v3h-2v2h-3V5h2zM1 12h5v3H1zm25 0h5v3h-5zM5 21h2v-2h3v3H8v2H5zm18-2h3v2h2v3h-3v-2h-2zm-8 4h3v4h-3z" />
    <path fill="#9b352d" d="M12 4h8v2h3v3h2v9h-2v2h-3v2h-8v-2H9v-2H7V9h2V6h3z" />
    <path fill="#ff9738" d="M12 6h8v2h2v2h2v7h-2v2h-3v1h-6v-1h-3v-2H8v-7h2V8h2z" />
    <path fill="#ffe550" d="M12 6h8v2h2v2h1v6h-3v2h-8v-2H9v-6h1V8h2z" />
    <path fill="#fff8bc" d="M11 9h2V7h4v2h-3v1h-3z" />
    <Face />
  </>,
  bubbles: <>
    <g className={s.soap}><Bubble x={1} y={14} /><Bubble x={20} y={2} /></g>
    <path fill="#492d73" d="M12 6h7v2h3v2h2v8h-2v2h-3v2h-7v-2H9v-2H7v-8h2V8h3z" />
    <path fill="#7de9ff" d="M12 7h7v2h2v2h2v6h-2v2h-2v2h-7v-2h-2v-2H8v-6h2V9h2z" />
    <path fill="#ffb2f5" d="M10 16h11v3h-3v2h-5v-2h-3z" />
    <path fill="white" d="M11 10h2V8h4v2h-4v1h-2zm6 8h3v1h-3z" />
    <Face /><Bubble x={23} y={17} />
  </>,
  ghost: <>
    <path fill="#392444" d="M12 2h8v2h3v3h2v7h4v5h-4v6h-5v-2h-3v3h-4v-3h-3v2H6v-6H3v-5h4V7h2V4h3z" />
    <path fill="#c4a4ff" d="M12 4h8v2h2v2h1v8h4v2h-4v5h-2v-2h-5v3h-2v-3H9v2H8v-6H5v-2h4V8h1V6h2z" />
    <path fill="#fff0ff" d="M12 4h7v2h2v3h1v10H9V8h1V6h2z" />
    <Face />
    <path fill="#fa709b" d="M15 16h2v2h-2z" />
  </>,
  wand: <>
    <path fill="#321f45" d="M2 23h2v-2h2v-2h2v-2h2v-2h2v-2h2v-2h2V9h3v4h-2v3h-2v2h-2v2h-2v2H9v2H7v2H2z" />
    <path fill="#e79aff" d="M4 23h2v-2h2v-2h2v-2h2v-2h2v2h-2v2h-2v2H8v2H6v1H4z" />
    <path fill="#ffad36" d="M19 1h4v4h6v4h-2v2h-2v6h-4v-2h-3v2h-3v-6h-2V9h-2V5h6V3h2z" />
    <path fill="#fff588" d="M20 2h2v5h5v1h-2v2h-2v4h-2v-2h-3v2h-1v-4h-2V8h-2V7h6V5h1z" />
    <path fill="#fffad4" d="M4 4h2v2h2v2H6v2H4V8H2V6h2zm18 16h2v2h2v2h-2v2h-2v-2h-2v-2h2z" />
  </>,
};

export function SpellArt({ kind }: { kind: Spell | "wand" }) {
  return <svg aria-hidden="true" viewBox="0 0 32 28" shapeRendering="crispEdges">{sprites[kind]}</svg>;
}
