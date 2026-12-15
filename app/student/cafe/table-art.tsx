import s from "./cafe.module.css";

// Match the original desk's pixel grid so the prizes still rest on the tabletop.
export function GildedDesk() {
  return (
    <svg className={s.gilded} aria-hidden="true" viewBox="0 0 80 48" shapeRendering="crispEdges">
      {[12, 59].map(x => (
        <g key={x} transform={`translate(${x} 25)`}>
          <path fill="#311a2b" d="M0 0h9v8H7v7h2v4H0v-4h2V8H0z" />
          <path fill="#ae502a" d="M1 1h7v6H6v9h2v2H1v-2h2V7H1z" />
          <path fill="#ffc04d" d="M1 4h7v3H1zM3 8h2v7H3zM1 16h7v1H1z" />
          <path fill="#fff1a0" d="M2 4h3v2H2zM3 8h1v4H3z" />
        </g>
      ))}
      <path fill="#32192b" d="M25 0h30v1h9v2h6v2h5v2h3v3h2v13h-2v3h-4v2h-6v2h-9v2H21v-2h-9v-2H6v-2H2v-3H0V10h2V7h3V5h5V3h6V1h9z" />
      <path fill="#9e4326" d="M2 13h76v9h-2v2h-4v2h-6v2h-9v2H23v-2h-9v-2H8v-2H4v-2H2z" />
      <path fill="#ffbc40" d="M2 16h76v4h-3v2h-5v2h-7v2H17v-2h-7v-2H5v-2H2z" />
      <ellipse cx="40" cy="14" rx="38" ry="12" fill="#6a2b2c" />
      <ellipse cx="40" cy="13" rx="38" ry="12" fill="#ffdc6e" />
      <ellipse cx="40" cy="13" rx="35" ry="10" fill="var(--cloth)" />
      <ellipse cx="40" cy="13" rx="31" ry="8" fill="var(--silk)" />
      <path fill="var(--cloth)" d="M23 4h34v23h-3v4h-4v3h-5v3H35v-3h-5v-3h-4v-4h-3z" />
      <path fill="var(--silk)" d="M26 4h28v18H26z" />
      <path fill="var(--cloth)" opacity=".6" d="M38 5h4v3h3v3h3v3h-3v3h-3v3h-4v-3h-3v-3h-3v-3h3V8h3z" />
      <path fill="#ffda77" d="M39 8h2v3h3v2h-3v3h-2v-3h-3v-2h3z" />
      <path fill="#ffce54" d="M23 3h2v23h3v3h5v3h5v2h4v-2h5v-3h5v-3h3V3h2v24h-3v4h-5v3h-5v2h-8v-2h-5v-3h-5v-4h-3z" />
      <path fill="#fff4ae" d="M6 9h6v1H6zM12 7h4v1h-4zM63 18h6v1h-6zM69 16h4v1h-4zM25 21h30v1H25z" />
      {[12, 68].map(x => (
        <g key={x} transform={`translate(${x} 13)`}>
          <path fill="#ffe58b" d="M-1 -4h2v3h3v2H1v3h-2V1h-3v-2h3z" />
          <path fill="white" d="M-1 -1h2v2h-2z" />
        </g>
      ))}
      <path fill="#ffdc70" d="M38 19h4v2h2v2h2v4h-2v2h-2v2h-4v-2h-2v-2h-2v-4h2v-2h2z" />
      <path fill="var(--jewel)" d="M39 21h2v2h2v4h-2v2h-2v-2h-2v-4h2z" />
      <path fill="white" d="M38 23h2v2h-2z" />
    </svg>
  );
}

export function Laurels() {
  return (
    <svg className={s.laurels} aria-hidden="true" viewBox="0 0 140 72" shapeRendering="crispEdges">
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? "translate(140 0) scale(-1 1)" : undefined}>
          <path d="M34 65Q6 50 16 17" fill="none" stroke="#f5ae38" strokeWidth="2" />
          {[[15, 12, 28], [14, 23, 4], [14, 34, -12], [17, 44, -28], [23, 53, -43]].map(([x, y, angle]) => (
            <g key={y} transform={`translate(${x} ${y}) rotate(${angle})`}>
              <path fill="#bb5525" d="M0 5h-5V2h-3v-5h-2v-5h5v2h3v4h2zM1 6V0h3v-3h5v5H7v3H4v1z" />
              <path fill="#ffbf37" d="M0 3h-4V0h-3v-4h-2v-4h4v2h3v4h2zM1 4V0h2v-3h5v4H6v2H4v1z" />
              <path fill="#fff39a" d="M-8 -8h3v2h2v3h-2v-2h-3zM3 -3h5v1H5v2H3z" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
