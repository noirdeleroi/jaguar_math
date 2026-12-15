type View = { alternate: boolean };

export const modelDiagrams = {
  functionMachine: {
    labels: ["Input 3", "Input 5"],
    captions: [
      "Double 3 to get 6, then add 1. The machine returns 7.",
      "The same instructions turn 5 into 10 and then 11. Only the input changed.",
    ],
    Drawing: FunctionMachine,
  },
  reverseFormula: {
    labels: ["Find cost", "Find hours"],
    captions: [
      "Start with 5 hours. Multiply by 3 and add the fixed fee of 2 dollars to get 17 dollars.",
      "Start with 17 dollars. Subtract the fee of 2 and divide by 3 to recover 5 hours.",
    ],
    Drawing: ReverseFormula,
  },
  domainRange: {
    labels: ["Domain", "Range"],
    captions: [
      "The domain has three inputs. Both −2 and 2 point to 4. Zero points to zero.",
      "The range has just two outputs, 4 and 0. Two arrows reaching 4 still give one distinct value.",
    ],
    Drawing: DomainRange,
  },
  planCosts: {
    labels: ["1 hour", "3 hours"],
    captions: [
      "After one hour, A costs 5 dollars and B costs 7. A costs 2 dollars less.",
      "After three hours, A costs 11 dollars and B costs 9. The lower hourly rate has made B cheaper.",
    ],
    Drawing: PlanCosts,
  },
  savings: {
    labels: ["2 weeks", "4 weeks"],
    captions: [
      "Start with 5 dollars. Two deposits of 2 dollars bring your savings to 9 dollars.",
      "Four deposits add 8 dollars to the original 5. You have reached 13 dollars.",
    ],
    Drawing: Savings,
  },
};

const green = "#176451", gold = "#ffcd72", rust = "#8b4313";

function Steps({ rule, values, actions }: { rule: string; values: number[]; actions: string[] }) {
  return <svg viewBox="0 0 400 157" aria-hidden="true">
    <text x="200" y="32" fontSize="24">{rule}</text>
    {values.map((n, i) => <g key={i} transform={`translate(${47 + 153 * i} 106)`}>
      <rect x="-39" y="-29" width="78" height="58" rx="10" fill={i === 2 ? green : "white"} />
      <text y="9" fontSize="27" fill={i === 2 ? "white" : green}>{n}</text>
    </g>)}
    {actions.map((action, i) => <g key={action} transform={`translate(${124 + i * 153} 106)`}>
      <text y="-22" fill={rust} fontSize="22">{action}</text>
      <path d="M-27 0H27l-10 -9m10 9 -10 9" stroke={rust} fill="none" strokeWidth="3" />
    </g>)}
  </svg>;
}

function FunctionMachine({ alternate }: View) {
  const x = alternate ? 5 : 3;
  return <Steps rule="f(x) = 2x + 1" values={[x, 2 * x, 2 * x + 1]} actions={["× 2", "+ 1"]} />;
}

function ReverseFormula({ alternate }: View) {
  return alternate
    ? <Steps rule="h = (C − 2) / 3" values={[17, 15, 5]} actions={["− 2", "÷ 3"]} />
    : <Steps rule="C = 3h + 2" values={[5, 15, 17]} actions={["× 3", "+ 2"]} />;
}

function DomainRange({ alternate }: View) {
  return <svg viewBox="0 0 400 232" aria-hidden="true">
    <text x="67" y="29">Inputs</text>
    <text x="200" y="29">f(x) = x²</text>
    <text x="333" y="29">Outputs</text>
    <g fill="none" stroke={green} strokeWidth="3">
      <path d="M93 70H300l-10 -8m10 8 -10 8" />
      <path d="M93 130L300 183l-8 -11m8 11 -12 5" />
      <path d="M93 190L300 81l-13 -2m13 2 -6 12" />
    </g>
    {["−2", "0", "2"].map((n, i) => <g key={n} transform={`translate(67 ${70 + i * 60})`}>
      <circle r="24" fill={alternate ? "white" : gold} />
      <text y="7" fontSize="22">{n}</text>
    </g>)}
    {[4, 0].map((n, i) => <g key={n} transform={`translate(333 ${75 + i * 110})`}>
      <circle r="26" fill={alternate ? gold : "white"} />
      <text y="7" fontSize="22">{n}</text>
    </g>)}
  </svg>;
}

function PlanCosts({ alternate }: View) {
  const hours = alternate ? 3 : 1;
  return <svg viewBox="0 0 400 202" aria-hidden="true">
    <rect x="71" y="13" width="20" height="20" fill={green} rx="4" />
    <text x="130" y="30">Fixed</text>
    <rect x="213" y="13" width="20" height="20" fill={gold} rx="4" />
    <text x="280" y="30">Hourly</text>
    {[[2, 3], [6, 1]].map(([fee, rate], i) => {
      const amount = hours * rate, total = fee + amount;
      return <g key={fee} transform={`translate(41 ${56 + 70 * i})`}>
        <text x="-22" y="32">{i ? "B" : "A"}</text>
        <rect width={26 * fee} height="48" fill={green} />
        <text x={13 * fee} y="31" fill="white">{fee}</text>
        <rect x={26 * fee} width={26 * amount} height="48" fill={gold} />
        <text x={26 * fee + 13 * amount} y="31">{amount}</text>
        <text x={26 * total + 34} y="32" fontSize="21">${total}</text>
      </g>;
    })}
  </svg>;
}

function Savings({ alternate }: View) {
  const weeks = alternate ? 4 : 2;
  return <svg viewBox="0 0 400 162" aria-hidden="true">
    <text x="200" y="32" fontSize="24">5 + 2 × {weeks} = {5 + 2 * weeks}</text>
    <rect x="18" y="57" width="140" height="51" rx="5" fill={green} />
    <text x="88" y="90" fontSize="22" fill="white">$5</text>
    <text x="88" y="140">Start</text>
    {[1, 2, 3, 4].map(i => <g key={i} transform={`translate(${130 + i * 56} 57)`}>
      <rect x="-26" width="52" height="51" rx="5" fill={i <= weeks ? gold : "none"}
        stroke={i <= weeks ? "none" : "#78968b"} strokeDasharray="5 4" />
      {i <= weeks && <text y="33">$2</text>}
      <text y="83" fontSize="16">Wk {i}</text>
    </g>)}
  </svg>;
}
