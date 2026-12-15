type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const derivativeDiagrams = {
  secantZoom: {
    labels: ["1 second", "½ second"],
    captions: [
      "Between 1 and 2 seconds, the car travels 3 meters. The secant slope is 3 meters per second.",
      "Between 1 and 1.5 seconds, the car travels 1.25 meters. The slope drops to 2.5, closer to the tangent slope of 2.",
    ],
    Drawing: SecantZoom,
  },
  peakSearch: {
    labels: ["Peak", "Endpoints"],
    captions: [
      "The hill rises to (2, 4) and falls afterward. The tangent at the peak is horizontal.",
      "The endpoints (0, 0) and (4, 0) share the lowest value. Both need to be checked.",
    ],
    Drawing: PeakSearch,
  },
  chainSteps: {
    labels: ["Values", "Slopes"],
    captions: [
      "At x = 1, the inner rule gives 3. Squaring 3 gives the output 9.",
      "The inner slope is 2. The outer slope at 3 is 6. Multiply the slopes to get 12.",
    ],
    Drawing: ChainSteps,
  },
  commonSlopes: {
    labels: ["Origin", "Peak"],
    captions: [
      "At x = 0, the sine curve climbs through the origin. The gold tangent has slope 1.",
      "At x = π/2, the sine curve reaches height 1. The gold tangent has slope 0.",
    ],
    Drawing: CommonSlopes,
  },
  bendSigns: {
    labels: ["Left branch", "Right branch"],
    captions: [
      "From x = −2 to x = −1 the slopes increase from −4 to −2. The curve falls and bends upward.",
      "From x = 1 to x = 2 the slopes increase from 2 to 4. The curve rises and bends upward.",
    ],
    Drawing: BendSigns,
  },
};

function Dot({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="8" fill={gold} stroke={green} strokeWidth="3" />;
}

function SecantZoom({ alternate }: View) {
  const x = alternate ? 254 : 318;
  const y = alternate ? 122 : 38;
  return <svg viewBox="0 0 400 280" aria-hidden="true">
    <path d="M62 12V230H373" fill="none" stroke={green} strokeWidth="2" />
    <path d="M62 230Q190 230 318 38" stroke={green} strokeWidth="4" fill="none" />
    <path d={`M190 182H${x}V${y}Z`} fill={mint} fillOpacity=".75" stroke={green}
      strokeWidth="2" strokeDasharray="5 5" />
    <path d={`M190 182L${x} ${y}`} stroke={gold} strokeWidth="6" />
    <Dot x={190} y={182} /><Dot x={x} y={y} />
    <text x="134" y="46">Slope = {alternate ? "2.5" : "3"}</text>
    <text x="142" y="165">(1, 1)</text>
    <text x={x - 61} y={y - 10}>{alternate ? "(1.5, 2.25)" : "(2, 4)"}</text>
    <path d={`M190 190V230M${x} 182V230`} stroke={green} strokeDasharray="5 5" strokeWidth="2" />
    <text x="190" y="259">1 s</text><text x={x} y="259">{alternate ? "1.5 s" : "2 s"}</text>
  </svg>;
}

function PeakSearch({ alternate }: View) {
  return <svg viewBox="0 0 400 260" aria-hidden="true">
    <path d="M50 14V211H373" stroke={green} strokeWidth="2" fill="none" />
    <path d="M50 211Q200 -117 350 211" stroke={green} strokeWidth="4" fill={mint} />
    <path d="M50 47H200V211" fill="none" stroke={green} strokeDasharray="6 5" strokeWidth="2" />
    <text x="26" y="54">4</text>
    <text x="119" y="163">Rising</text><text x="279" y="163">Falling</text>
    {[0, 2, 4].map(n => <text key={n} x={50 + n * 75} y="242">{n}</text>)}
    {alternate ? <>
      <Dot x={50} y={211} /><Dot x={350} y={211} />
    </> : <>
      <path d="M125 47H275" stroke={gold} strokeWidth="6" />
      <Dot x={200} y={47} />
      <text x="200" y="25">(2, 4)</text>
    </>}
  </svg>;
}

function ChainSteps({ alternate }: View) {
  return <svg viewBox="0 0 400 242" aria-hidden="true">
    {["u = 2x + 1", "y = u²"].map((rule, i) => <g key={rule} transform={`translate(${112 + i * 176} 0)`}>
      <rect x="-71" y="22" width="142" height="52" rx="12" fill={mint} />
      <text y="55">{rule}</text>
      <path d="M-55 127H55l-13 -9m13 9 -13 9" stroke={green} strokeWidth="3" fill="none" />
      <text y="110">{alternate ? ["× 2", "× 6"][i] : ["Double, +1", "Square"][i]}</text>
    </g>)}
    {(alternate ? [1, 2, 12] : [1, 3, 9]).map((n, i) => <g key={i} transform={`translate(${30 + i * 170} 127)`}>
      <circle r="24" stroke={green} strokeWidth="2" fill={i === 2 ? gold : mint} />
      <text y="7">{n}</text>
    </g>)}
    <text x="200" y="201">{alternate ? "dy/dx = 6 × 2 = 12" : "y = (2 × 1 + 1)² = 9"}</text>
  </svg>;
}

function CommonSlopes({ alternate }: View) {
  return <svg viewBox="0 0 400 260" aria-hidden="true">
    <path d="M25 173H377M86 16V234" stroke={green} strokeWidth="2" />
    <path d="M86 63H218V173" fill="none" stroke={green} strokeDasharray="5 5" strokeWidth="2" />
    <polyline stroke={green} strokeWidth="4" fill="none"
      points={Array.from({ length: 141 }, (_, i) => {
        const t = (i - 20) * Math.PI / 120;
        return `${86 + 264 * t / Math.PI},${173 - 110 * Math.sin(t)}`;
      }).join(" ")} />
    <path d={alternate ? "M124 63H312" : "M44 228L170 63"} stroke={gold} strokeWidth="6" />
    <Dot x={alternate ? 218 : 86} y={alternate ? 63 : 173} />
    <text x="218" y="34">Slope = {alternate ? 0 : 1}</text>
    <text x="65" y="70">1</text><text x="102" y="201">0</text>
    <text x="218" y="201">π/2</text><text x="350" y="201">π</text>
  </svg>;
}

function BendSigns({ alternate }: View) {
  const sign = alternate ? 1 : -1;
  return <svg viewBox="0 0 400 284" aria-hidden="true">
    <path d="M25 229H375M200 18V238" stroke={green} strokeWidth="2" />
    <path d="M60 69Q200 389 340 69" stroke={green} fill="none" strokeWidth="4" />
    <text x={alternate ? 104 : 296} y="37">y = x²</text>
    {[1, 2].map(n => {
      const x = 200 + sign * 70 * n;
      const y = 229 - 40 * n * n;
      const slope = 2 * sign * n;
      return <g key={n}>
        <path d={`M${x} ${y}V229`} stroke={green} strokeDasharray="5 5" strokeWidth="2" />
        <path d={`M${x - 24} ${y + slope * 96 / 7}l48 ${-slope * 192 / 7}`} stroke={gold} strokeWidth="6" />
        <Dot x={x} y={y} />
        <text x={x - sign * (n === 1 ? 10 : 77)} y={n === 1 ? 132 : 51}>m = {slope}</text>
        <text x={x} y="259">{sign * n}</text>
      </g>;
    })}
    <text x={alternate ? 126 : 274} y="70">m = slope</text>
  </svg>;
}
