const green = "#116047";
const amber = "#a05415";

export const lineDirections = {
  labels: ["Parallel", "Perpendicular", "Vertical"],
  captions: [
    "Both lines rise 1 for every 2 steps right. The green line passes through (1, 2) and stays above the dashed line.",
    "The green line goes 1 right and 2 down. It meets the dashed line at (2, 0) at a right angle.",
    "The dashed line is horizontal at y = −1. Its perpendicular through (1, 2) is the vertical line x = 1.",
  ],
  Drawing: LineDirections,
};

function LineDirections({ index }: { index: number }) {
  const vertical = index === 2;
  // Origin (160, 230). Equal scales keep a quarter-turn perpendicular on screen.
  const line = ["M16 248L376 68", "M124 14L286 338", "M196 14V338"][index];
  return <svg viewBox="0 0 400 400" aria-hidden="true">
    <rect x="16" y="14" width="360" height="324" fill="#f3f8f4" />
    {Array.from({ length: 11 }, (_, i) =>
      <path key={i} stroke="#c9ded6" strokeWidth="1.4"
        d={`M${16 + i * 36} 14V338` + (i < 10 ? `M16 ${14 + i * 36}H376` : "")} />)}
    <path d="M16 230H376M160 14V338" stroke="#65877e" strokeWidth="2" />
    <text x="388" y="236">x</text><text x="141" y="25">y</text>
    <text x="143" y="253">0</text><text x={vertical ? 181 : 196} y="218">1</text>
    <text x="141" y="164">2</text>
    <path d={vertical ? "M16 266H376" : "M16 338L376 158"} stroke={amber} strokeWidth="3" strokeDasharray="8 5" />
    <path d={line} stroke={green} strokeWidth="5" />
    {index !== 0 && <path d={vertical ? "M196 248h18v18" : "M216 238L208 222L224 214"}
      fill="none" stroke="#173f33" strokeWidth="2.5" />}
    <circle cx="196" cy="158" r="9" fill="#f1bd54" stroke="#123f34" strokeWidth="3" />
    <text x="244" y={index === 0 ? 185 : 137}>(1, 2)</text>
    <path d="M23 370h36" stroke={amber} strokeWidth="3" strokeDasharray="8 5" />
    <text x="116" y="377">Given line</text>
    <path d="M213 370h36" stroke={green} strokeWidth="5" />
    <text x="313" y="377">New line</text>
  </svg>;
}
