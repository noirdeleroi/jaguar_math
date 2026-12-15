import { useId, useState, type PointerEvent } from "react";
import styles from "./textbook.module.css";

const green = "#126549", blue = "#215797", rust = "#a23e14";
const center = 200, radius = 120;
const sloped = Math.atan2(4,3)*180/Math.PI;
const presets = [sloped, 0, 90];
const round = (n: number) => Number(n.toFixed(2));

export function TangentDiagram() {
  const clipId = useId();
  const [angle, setAngle] = useState(sloped);
  const radians = angle*Math.PI/180;
  const u = Math.cos(radians), v = Math.sin(radians);
  const x = center+radius*u, y = center-radius*v;
  const a = round(5*u), b = round(5*v);
  const vertical = angle % 180 === 0;
  const horizontal = angle % 180 === 90;
  const equation = vertical ? "x = " + a : horizontal ? "y = " + b
    : a + "x " + (b < 0 ? "− " : "+ ") + Math.abs(b) + "y " + (angle === sloped ? "=" : "≈") + " 25";

  function movePoint(event: PointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX-bounds.left)*400/bounds.width-center;
    const dy = center-(event.clientY-bounds.top)*446/bounds.height;
    if (Math.hypot(dx,dy)<10) return;
    const degrees = Math.round(Math.atan2(dy,dx)*180/Math.PI);
    setAngle((degrees+360)%360);
  }

  return <figure className={styles.diagram}>
    <div className={styles.switcher}>
      {["Sloped","Vertical","Horizontal"].map((label,i) => <button type="button" key={label}
        aria-pressed={i === 0 ? angle === sloped : i === 1 ? vertical : horizontal}
        onClick={() => setAngle(presets[i])}>{label}</button>)}
    </div>
    <svg viewBox="0 0 400 446" aria-hidden="true" style={{ touchAction: "none", userSelect: "none", cursor: "crosshair" }}
      onPointerDown={event => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        movePoint(event);
      }}
      onPointerMove={event => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) movePoint(event);
      }}>
      <defs><clipPath id={clipId}><rect x="32" y="32" width="336" height="336" /></clipPath></defs>
      <rect x="32" y="32" width="336" height="336" fill="#fffef9" />
      {Array.from({ length: 15 }, (_, i) => 32+i*24).map(t =>
        <path key={t} d={`M32 ${t}H368 M${t} 32V368`} stroke={t === center ? "#597367" : "#d9e3db"} strokeWidth={t === center ? 2 : 1} />)}
      {[-5,0,5].map(n => <g key={n}>
        <text x={center+24*n} y="391">{n}</text>
        <text x="14" y={center-24*n+6}>{n}</text>
      </g>)}
      <text x="386" y="206">x</text><text x="200" y="23">y</text>
      <circle cx={center} cy={center} r={radius} stroke={green} fill="none" strokeWidth="4"/>
      <g clipPath={`url(#${clipId})`}>
        <line x1={x-350*v} y1={y-350*u} x2={x+350*v} y2={y+350*u} stroke={rust} strokeWidth="4"/>
      </g>
      <line x1={center} y1={center} x2={x} y2={y} stroke={blue} strokeWidth="4"/>
      <g transform={`translate(${x} ${y}) rotate(${-angle})`}>
        <path d="M-20 0V-20H0" fill="none" stroke={green} strokeWidth="3" />
        <circle r="9" stroke="#183d35" strokeWidth="3" fill="#ffc862"/>
      </g>
      <circle cx={center} cy={center} r="5" fill={blue} />
      <text x="200" y="429" fill={rust}>{equation}</text>
    </svg>
    <label className={styles.slope}>Turn
      <input type="range" min="0" max="360" step="any" value={angle}
        aria-label="Rotate the radius" aria-valuetext={round(angle) + " degrees"}
        onChange={event => setAngle(event.target.valueAsNumber)} />
    </label>
    <figcaption aria-live="polite">
      {vertical ? "The blue radius is horizontal, so the tangent is vertical."
        : horizontal ? "The blue radius is vertical, so the tangent is horizontal."
        : angle === sloped ? "The radius has slope 4/3. The tangent has slope −3/4."
        : "The tangent stays perpendicular to the radius. Values are rounded to two decimals."}
      {" "}At P = ({a}, {b}), the orange tangent has equation {equation}.
    </figcaption>
  </figure>;
}
