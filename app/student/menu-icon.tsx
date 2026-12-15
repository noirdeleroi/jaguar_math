// 32px sprites for the four café destinations.
const sprites = {
  records: <>
    <path fill="#392139" d="M5 4h22v23h-2v2H5v-1H3V6h2z"/>
    <path fill="#b84835" d="M5 6h20v16H5zM5 24h20v3H5z"/>
    <path fill="#e45445" d="M9 6h15v14H9z"/>
    <path fill="#ff9a64" d="M5 6h2v14H5zM9 6h15v1H9z"/>
    <path fill="#762c3a" d="M7 6h2v16H7zM5 21h20v1H5z"/>
    <path fill="#fff1c2" d="M6 23h19v3H6zM12 10h10v5H12z"/>
    <path fill="#e4b57a" d="M6 25h19v1H6zM14 12h6v1h-6z"/>
    <path fill="#42203a" d="M16 24h7v7h-2v-1h-3v1h-2z"/>
    <path fill="#49cba1" d="M17 24h5v5h-1v-1h-3v1h-1z"/>
  </>,
  assessments: <>
    <path fill="#38263e" d="M5 5h6V3h3V1h5v2h3v2h5v23h-2v2H5z"/>
    <path fill="#42719b" d="M7 7h18v21H7z"/>
    <path fill="#8dd4ef" d="M7 7h18v2H7zM7 9h2v17H7z"/>
    <path fill="#fffbd9" d="M9 9h14v17H9z"/>
    <path fill="#41273f" d="M11 5h11v5H11z"/>
    <path fill="#f1a533" d="M13 5h7v3h-7zM15 3h3v2h-3z"/>
    <path fill="#408079" d="M11 13h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2zm4-8h6v2h-6zm0 4h5v2h-5zm0 4h3v2h-3z"/>
    <path fill="#482239" d="M18 25h1v-2h2v-2h2v-2h2v-2h2v-2h3v2h2v3h-2v2h-2v2h-2v2h-2v2h-2v1h-5v-2h1z"/>
    <path fill="#ffbc35" d="M20 25h2v-2h2v-2h2v-2h2v3h-2v2h-2v2h-2v1h-2z"/>
    <path fill="#ff7164" d="M28 17h2v3h-2z"/>
  </>,
  practice: <>
    <path fill="#41213a" d="M10 4h10v2h4v3h2v4h2v8h-2v4h-3v2h-3v2H10v-2H6v-2H4v-4H2v-9h2V9h2V6h4z"/>
    <path fill="#da3851" d="M10 6h10v2h3v3h2v3h1v6h-2v4h-4v2H10v-2H7v-3H5v-9h2V9h3z"/>
    <path fill="#ff7660" d="M10 6h10v2H10v2H7V8h3zM5 12h2v8H5z"/>
    <path fill="#fff1d4" d="M12 9h6v2h3v3h2v6h-2v2h-3v2h-6v-2H9v-3H8v-5h2v-3h2z"/>
    <path fill="#e94152" d="M13 13h5v2h2v4h-2v2h-5v-2h-2v-4h2z"/>
    <path fill="#fff3c9" d="M14 16h3v3h-3z"/>
    <path fill="#35233c" d="M15 15h2v-2h2v-2h2V9h2V5h2V3h2V1h2v4h3v2h-2v2h-2v2h-4v2h-2v2h-2v2h-2v1h-3z"/>
    <path fill="#21ab8a" d="M25 6h2V4h1v3h2v1h-3v1h-2z"/>
    <path fill="#ffd152" d="M17 15h2v-2h2v-2h2V9h1v2h-1v2h-2v2h-2v1h-2z"/>
  </>,
  learn: <>
    <path fill="#34223b" d="M1 9h3V7h7v1h3v1h4V8h3V7h7v2h3v18H19v2h-6v-2H1z"/>
    <path fill="#148677" d="M3 11h26v14H18v2h-4v-2H3z"/>
    <path fill="#52cc91" d="M3 11h2v12H3zm24 0h2v12h-2z"/>
    <path fill="#764030" d="M4 9h7v1h3v1h4v-1h3V9h7v15h-9v1h-6v-1H4z"/>
    <path fill="#ffedac" d="M5 9h6v1h3v1h1v13h-2v-1h-3v-1H5zm12 2h1v-1h3V9h6v13h-6v1h-3v1h-1z"/>
    <path fill="#fffce3" d="M6 9h5v1h2v10h-3v-1H6zm13 1h2V9h5v10h-4v1h-3z"/>
    <path fill="#d99c64" d="M7 13h5v1H7zm0 3h5v1H7zm13-3h5v1h-5zm0 3h5v1h-5z"/>
    <path fill="#d0474e" d="M21 19h4v8h-1v-1h-2v1h-1z"/>
    <path fill="#ffac18" d="M15 0h2v3h3v2h-3v3h-2V5h-3V3h3zM4 1h2v2h2v1H6v2H4V4H2V3h2z"/>
  </>,
};

export type Destination = keyof typeof sprites;

export function MenuIcon({ name }: { name: Destination }) {
  return <svg viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">{sprites[name]}</svg>;
}
