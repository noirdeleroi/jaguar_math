import type { TeacherPrize } from "./room";

const sprites = {
  ship: <>
    <path fill="#452341" d="M11 1h2v1h6v4h-6v1h4v2h2v3h1v3h3v3h-2v2h-2v2H5v-2H3v-2H1v-4h2v-4h2V8h2V6h4z" />
    <path fill="#ff5972" d="M13 3h5v2h-5z" />
    <path fill="#fff1b5" d="M8 7h4v8H4v-4h2V9h2zm6 1h2v2h2v4h-4z" />
    <path fill="#b0445f" d="M6 10h5v1h-1v3H9v-3H8v3H7v-3H6z" />
    <path fill="#e6763d" d="M3 16h18v1h-2v2H5v-2H3z" />
    <path fill="#ffe778" d="M6 17h2v2H6zm5 0h2v2h-2zm5 0h2v2h-2z" />
    <path fill="#44eff8" d="M1 20h4v1h5v-1h4v1h5v-1h4v2h-4v1h-5v-1h-4v1H5v-1H1z" />
  </>,
  compass: <>
    <path fill="#502441" d="M9 0h6v1h1v4h2v2h2v2h2v9h-2v2h-2v2H6v-2H4v-2H2V9h2V7h2V5h2V1h1z" />
    <path fill="#fd9c32" d="M9 2h6v4h2v2h2v2h2v7h-2v2h-2v2H7v-2H5v-2H3v-7h2V8h2V6h2z" />
    <path fill="#ffed7a" d="M9 2h6v3h-1V3h-4v2H9zM7 6h10v2h2v2h1v4H4v-4h1V8h2z" />
    <path fill="#195071" d="M9 8h6v1h2v2h1v5h-1v1h-2v2H9v-2H7v-1H6v-5h1V9h2z" />
    <path fill="#60f9de" d="M11 12h3v3h-2v1h-2v1H8v-2h1v-2h2z" />
    <path fill="#ff5874" d="M14 10h2v2h-1v2h-2v1h-1v-1h-1v-2h1v-1h2z" />
    <path fill="#fffed6" d="M11 12h2v2h-2zM4 3h1v2h2v1H5v2H4V6H2V5h2z" />
  </>,
  axolotl: <>
    <path fill="#553072" d="M4 4h3v3h2V6h6v1h2V4h3v4h3v4h-2v2h2v3h-5v2h-2v2H8v-2H6v-2H1v-3h2v-2H1V8h3z" />
    <path fill="#fb4689" d="M5 5h1v3h2v7H6v1H2v-1h3v-3H3V9h2zm14 0h-1v3h-2v7h2v1h4v-1h-3v-3h2V9h-2z" />
    <path fill="#ffa1c9" d="M9 7h6v1h2v2h2v6h-2v2h-2v2H9v-2H7v-2H5v-6h2V8h2z" />
    <path fill="#ffe2dd" d="M9 9h6v1h2v6H7v-6h2z" />
    <path fill="#452345" d="M7 11h2v3H7zm8 0h2v3h-2zm-5 2h1v1h2v-1h1v2h-4z" />
    <path fill="#50f8fa" d="M0 17h2v2h6v-1h7v-1h4v-1h3v-2h2v3h-2v1h-3v1h-4v1H8v1H2v-1H0z" />
    <path fill="#ffeb60" d="M12 0h1v2h2v1h-2v2h-1V3h-2V2h2zM3 18h3v3H3z" />
  </>,
  dragon: <>
    <path fill="#42243d" d="M4 1h3v2h2v2h5V3h2V1h3v6h-1v2h2v5h-2v2h-2v4h3v-2h1v-5h2v2h2v5h-2v2h-3v1H6v-2H4v-2H1v-9h2v1h2V8H4z" />
    <path fill="#f6444f" d="M7 6h9v3h2v5h-3v6h5v-2h2v3h-3v1H7v-2H6v-2H3v-6h2v2h2V9H6V7h1z" />
    <path fill="#ff9847" d="M9 7h6v2h2v2H9zm-5 7h1v1h2v2H4zm5 2h4v4h1v2H9z" />
    <path fill="#ffe776" d="M5 2h1v2h2v2H5zm13 0h-1v2h-2v2h3zm-6 10h6v2h-1v1h-5zm9 3h1v1h1v3h-3v-2h1z" />
    <path fill="#412442" d="M9 9h3v3h-2v-2H9zm6 0h2v2h-2zm0 4h1v1h-1z" />
    <path fill="#fff4c2" d="M10 9h1v1h-1zm3 6h1v2h-1z" />
  </>,
};

export function PrizeArt({ kind }: { kind: TeacherPrize }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" shapeRendering="crispEdges">{sprites[kind]}</svg>;
}
