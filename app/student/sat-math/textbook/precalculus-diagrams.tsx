type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const precalculusDiagrams = {
  signedTurns: {
    labels: ["Positive", "Negative"],
    captions: [
      "A counterclockwise turn of 60° ends in quadrant I. One sixth of a full turn is π/3 radians.",
      "The same turn clockwise ends in quadrant IV. The sign changes in both units, giving −60° or −π/3 radians.",
    ],
    Drawing: SignedTurns,
  },
  undoFunction: {
    labels: ["Forward", "Inverse"],
    captions: [
      "Start at 4. Multiply by 3 to reach 12, then add 2 to reach 14.",
      "Start at the output 14. Subtract 2 to recover 12, then divide by 3 to recover the input 4.",
    ],
    Drawing: UndoFunction,
  },
  logSteps: {
    labels: ["Find value", "Find power"],
    captions: [
      "Start at 1 and double three times. The final value is 8, so 2³ equals 8.",
      "The target is 8. Counting the three doublings gives the missing exponent, so log base 2 of 8 equals 3.",
    ],
    Drawing: LogSteps,
  },
};

function SignedTurns({ alternate }: View) {
  const sign = alternate ? 1 : -1;
  return <svg viewBox="0 0 400 294" aria-hidden="true">
    <circle cx="186" cy="123" r="98" stroke="#9fbcae" strokeWidth="2" fill="white" />
    <path d="M67 123H311M186 7V239" stroke="#759d88" strokeWidth="2" />
    <path d={`M186 123h98A98 98 0 0 ${alternate ? 1 : 0} 235 ${123 + sign * 84.87}Z`} fill={mint} />
    <g transform={`translate(186 123) scale(1 ${sign})`}>
      <path d="M98 0H0L49 84.87" stroke={green} fill="none" strokeWidth="4" />
      <path d="M63 0A63 63 0 0 1 31.5 54.56" fill="none" stroke="#b9790c" strokeWidth="4" />
      <path d="M28 57L37 43L44 55Z" fill="#b9790c" />
      <circle cx="49" cy="84.87" r="7" fill={gold} stroke={green} strokeWidth="2" />
    </g>
    <text x="342" y="130">Start</text>
    <text x="303" y={alternate ? 210 : 47}>{alternate ? "IV" : "I"}</text>
    <text x="200" y="278" fontSize="24">{alternate ? "−60° = −π/3" : "60° = π/3"}</text>
  </svg>;
}

function UndoFunction({ alternate }: View) {
  const values = alternate ? [14, 12, 4] : [4, 12, 14];
  return <svg viewBox="0 0 400 178" aria-hidden="true">
    <text x="200" y="27" fontSize="22">{alternate ? "Recover the input" : "Find the output"}</text>
    {values.map((value, i) => <g key={i} transform={`translate(${40 + i * 160} 115)`}>
      <circle r="32" fill={i === 1 ? "white" : value === 4 ? mint : gold} stroke={green} strokeWidth="2.5" />
      <text y="9" fontSize="26">{value}</text>
      {i < 2 && <>
        <path d="M40 0H117M107 -9L117 0L107 9" fill="none" stroke={green} strokeWidth="3.5" />
        <text x="80" y="-19" fontSize="23">{(alternate ? ["− 2", "÷ 3"] : ["× 3", "+ 2"])[i]}</text>
      </>}
    </g>)}
  </svg>;
}

function LogSteps({ alternate }: View) {
  return <svg viewBox="0 0 400 218" aria-hidden="true">
    {[1, 2, 4, 8].map((count, i) => <g key={count} transform={`translate(${54 + i * 97} 0)`}>
      <circle cx="0" cy="28" r="19" fill={alternate && i === 3 ? gold : mint} />
      <text y="35">{i}</text>
      {i > 0 && <path d="M-72 28H-26M-34 20L-26 28L-34 36" fill="none" stroke={green} strokeWidth="2.5" />}
      {Array.from({ length: count }, (_, n) => <circle key={n} cx={(n % 2) * 20 - (i ? 10 : 0)}
        cy={130 - Math.floor(n / 2) * 20} r="8" fill={!alternate && i === 3 ? gold : mint} stroke={green} strokeWidth="1.5" />)}
      <text y="165" fontSize="22">{count}</text>
    </g>)}
    <text x="200" y="208" fontSize="22">{alternate ? "log₂ 8 = 3" : "2³ = 8"}</text>
  </svg>;
}
