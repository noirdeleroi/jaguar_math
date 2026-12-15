type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const geometryDiagrams = {
  cubeLayers: {
    labels: ["One layer", "Two layers"],
    captions: [
      "Three cubes across and two deep make six unit cubes. The base covers six square centimeters.",
      "Each layer holds six cubes. A second layer brings the volume to 12 cubic centimeters on the same base.",
    ],
    Drawing: CubeLayers,
  },
  outsideAngle: {
    labels: ["Inside", "Extend base"],
    captions: [
      "The 30° and 60° corners together make 90°. The square marks the third angle, a right angle.",
      "The gold exterior angle fills the rest of a straight angle beside 60°. It measures 120°, the sum of 30° and 90°.",
    ],
    Drawing: OutsideAngle,
  },
  circleDistance: {
    labels: ["Move right", "Move up"],
    captions: [
      "From the center (2, 1), moving three units right reaches (5, 1). The horizontal radius is 3.",
      "Three units above the center is (2, 4). The vertical radius is also 3, so both points are on the circle.",
    ],
    Drawing: CircleDistance,
  },
  scaleTiles: {
    labels: ["Original", "Double sides"],
    captions: [
      "The original rectangle is two units wide and one unit tall. It covers two unit squares.",
      "Four copies of the original fit inside the larger rectangle. Its area is eight square units, four times the original.",
    ],
    Drawing: ScaleTiles,
  },
  circleSlice: {
    labels: ["Quarter", "Half"],
    captions: [
      "A quarter-turn is π/2 radians. On a disk of radius 4 cm the gold arc is 2π cm long and the shaded area is 4π cm².",
      "A half-turn is π radians. The gold arc now measures 4π cm and the shaded area is 8π cm².",
    ],
    Drawing: CircleSlice,
  },
  segmentMotion: {
    labels: ["Translate", "Dilate"],
    captions: [
      "The original segment runs from (1, 1) to (3, 1). Move right 1 and up 2. The new segment is still 2 units long.",
      "Double each coordinate from the origin. The new segment goes from (2, 2) to (6, 2) and measures 4 units.",
    ],
    Drawing: SegmentMotion,
  },
};

function CubeLayers({ alternate }: View) {
  const layers = alternate ? 2 : 1;
  // The two base directions project to (44, 23) and (−44, 23).
  return <svg viewBox="0 0 400 283" aria-hidden="true">
    <g transform="translate(178 119)" stroke={green} strokeWidth="2" strokeLinejoin="round">
      {Array.from({ length: layers }, (_, layer) =>
        <g key={layer} transform={`translate(0 ${-50 * (layer + 1)})`}>
          {[0, 1, 2].map(i =>
            <g key={i} transform={`translate(${44 * i} ${23 * i})`}>
              {[0, 1].map(j => <path key={j} transform={`translate(${-44 * j} ${23 * j})`}
                d="M0 0L44 23L0 46L-44 23Z" fill={layer ? "#ffe6a7" : "#e4f4eb"} />)}
              <path d="M-88 46l44 23v50l-44 -23Z" fill={layer ? gold : mint} />
            </g>)}
          {[0, 1].map(j => <path key={j} transform={`translate(${132 - 44 * j} ${69 + 23 * j})`}
            d="M0 0l-44 23v50l44 -23Z" fill={layer ? "#dda747" : "#90c5ae"} />)}
        </g>)}
    </g>
    <text x="200" y="272" fontSize="22">{alternate ? "6 × 2 = 12 cm³" : "3 × 2 × 1 = 6 cm³"}</text>
  </svg>;
}

function OutsideAngle({ alternate }: View) {
  return <svg viewBox="0 0 400 251" aria-hidden="true">
    <path d="M32 194L212 90.08L272 194Z" fill={mint} />
    {alternate && <>
      <path d="M272 194L249 154.16A46 46 0 0 1 318 194Z" fill={gold} />
      <path d="M272 194H376" stroke={green} strokeWidth="3" />
      <text x="326" y="146" fontSize="22">120°</text>
    </>}
    <path d="M32 194H272L212 90.08Z" stroke={green} strokeWidth="3" strokeLinejoin="round" fill="none" />
    <path d="M194.68 100.08L204.68 117.4L222 107.4" fill="white" stroke={green} strokeWidth="2.5" />
    <path d="M94 194A62 62 0 0 0 85.69 163M242 194A30 30 0 0 1 257 168.02" fill="none" stroke={green} strokeWidth="2" />
    <text x="130" y="178">30°</text>
    <text x="215" y="173">60°</text>
    <text x="212" y="73">90°</text>
    <text x="200" y="30" fontSize="22">{alternate ? "180° − 60° = 120°" : "30° + 90° + 60° = 180°"}</text>
    <text x="200" y="234">{alternate ? "Outside angle = 30° + 90°" : "Three interior angles"}</text>
  </svg>;
}

function CircleDistance({ alternate }: View) {
  return <svg viewBox="0 0 400 269" aria-hidden="true">
    <path d="M28 174H364M128 15V254" stroke="#6a9381" strokeWidth="2" />
    <text x="380" y="180">x</text><text x="111" y="23">y</text>
    <circle cx="192" cy="142" r="96" fill="none" stroke={green} strokeWidth="3" />
    <path d={alternate ? "M192 142V46" : "M192 142H288"} stroke="#c18820" strokeWidth="6" />
    {[1, 2].map(n => <circle key={n} cx={alternate ? 192 : 192 + 32 * n} cy={alternate ? 142 - 32 * n : 142} r="4" />)}
    <circle cx="192" cy="142" r="7" fill={green} />
    <circle cx={alternate ? 192 : 288} cy={alternate ? 46 : 142} r="8" fill={gold} stroke={green} strokeWidth="2" />
    <text x="192" y="166">(2, 1)</text>
    <text x={alternate ? 192 : 338} y={alternate ? 25 : 149}>{alternate ? "(2, 4)" : "(5, 1)"}</text>
    <text x={alternate ? 218 : 240} y={alternate ? 101 : 128}>3</text>
  </svg>;
}

function ScaleTiles({ alternate }: View) {
  const k = alternate ? 2 : 1;
  return <svg viewBox="0 0 400 255" aria-hidden="true">
    <g transform={`translate(${208 - 72 * k} ${122 - 36 * k})`}>
      {Array.from({ length: k * k }, (_, i) =>
        <g key={i} transform={`translate(${(i % k) * 144} ${Math.floor(i / k) * 72})`}>
          <rect width="144" height="72" fill={i === 0 ? gold : mint} stroke={green} strokeWidth="3" />
          <path d="M72 0V72" stroke={green} strokeDasharray="5 5" strokeWidth="2" />
        </g>)}
      <text x={72 * k} y="-15">{2 * k} units</text>
      <text x="-23" y={36 * k + 7}>{k}</text>
    </g>
    <text x="200" y="239" fontSize="22">{alternate ? "4 × 2 = 8 square units" : "2 × 1 = 2 square units"}</text>
  </svg>;
}

function CircleSlice({ alternate }: View) {
  const arc = alternate ? "M296 118A96 96 0 0 0 104 118" : "M296 118A96 96 0 0 0 200 22";
  return <svg viewBox="0 0 400 266" aria-hidden="true">
    <circle cx="200" cy="118" r="96" fill="white" stroke={green} strokeWidth="3" />
    <path d={arc + "L200 118Z"} fill={mint} stroke={green} strokeWidth="3" />
    <path d={arc} fill="none" stroke="#c58914" strokeWidth="8" strokeLinecap="round" />
    <circle cx="200" cy="118" r="5" fill={green} />
    <text x={alternate ? 200 : 241} y="85">{alternate ? "180°" : "90°"}</text>
    <text x="244" y="146">4 cm</text>
    <text x="200" y="252" fontSize="22">{alternate ? "½ turn = π radians" : "¼ turn = π/2 radians"}</text>
  </svg>;
}

function SegmentMotion({ alternate }: View) {
  const endX = alternate ? 336 : 244;
  const y = alternate ? 116 : 68;
  return <svg viewBox="0 0 400 267" aria-hidden="true">
    {[1, 2, 3, 4, 5, 6].map(v => <g key={v}>
      <path d={`M${60 + 46 * v} 28V212`} stroke="#bed6ca" />
      <text x={60 + 46 * v} y="237">{v}</text>
    </g>)}
    {[1, 2, 3].map(v => <g key={v}>
      <path d={`M60 ${212 - v * 48}H358`} stroke="#bed6ca" />
      <text x="40" y={219 - 48 * v}>{v}</text>
    </g>)}
    <path d="M60 20V212H364" stroke={green} strokeWidth="2" fill="none" />
    <text x="41" y="232">0</text>
    <path d={`M106 164L152 ${y}M198 164L${endX} ${y}`} stroke={green} fill="none" strokeDasharray="5 4" strokeWidth="2" />
    <path d="M106 164H198" stroke={green} strokeWidth="6" />
    <path d={`M152 ${y}H${endX}`} stroke="#c08719" strokeWidth="6" />
    {[106, 198].map(x => <circle key={x} cx={x} cy="164" r="7" fill={green} />)}
    {[152, endX].map(x => <circle key={x} cx={x} cy={y} r="7" fill={gold} stroke={green} strokeWidth="2" />)}
    <text x="152" y="194">2 units</text>
    <text x={(endX + 152) / 2} y={y - 15}>{alternate ? "4 units" : "2 units"}</text>
  </svg>;
}
