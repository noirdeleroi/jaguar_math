const ink = "#144c3d", blue = "#225ca4", rust = "#a34418";
const angle = { fill: "#ffd277", stroke: "#94611b", strokeWidth: 2 };

export const triangleTests = {
  labels: ["AA", "SAS", "SSA"],
  captions: [
    "The marked angles agree. A smaller copy fits them too. AA fixes the shape but leaves the size free.",
    "Fix AC and CB and lock the angle at C, where they meet. The base must connect A to B. A mirror image has exactly the same lengths.",
    "Keep AC and a side of length 5, but lock the angle at A. Both B₁ and B₂ lie 5 units from C. The base can measure 3 or 9.",
  ],
  Drawing: TriangleTests,
};

// At 35 pixels per unit, A is (0,0), C is (6,4), and B is (9,0) or (3,0).
function TriangleTests({ index }: { index: number }) {
  const aa = index === 0, sas = index === 1;
  return <svg viewBox="0 0 400 289" aria-hidden="true">
    <text x="200" y="25">{["Same angles, two sizes", "One size and shape", "Two possible bases"][index]}</text>
    <path d="M40 212L250 72L355 212Z" fill="#d8e9df" stroke={ink} strokeWidth="4" strokeLinejoin="round" />
    {!sas && <path d="M40 212L80 212A40 40 0 0 0 73.28 189.81Z" {...angle} />}
    {aa ? <>
      <path d="M355 212H321A34 34 0 0 1 334.6 184.8Z" {...angle} />
      <path d="M40 212L166 128L229 212Z" stroke={blue} strokeWidth="4" fill="none" strokeDasharray="9 5" />
      <path d="M229 212H195A34 34 0 0 1 208.6 184.8Z" {...angle} />
      <text x="161" y="111" fill={blue}>C′</text>
      <text x="229" y="238" fill={blue}>B′</text>
    </> : <>
      <path d="M40 212L250 72L355 212" fill="none" stroke={blue} strokeWidth="5" />
      <text x="326" y="129" fill={blue}>5</text>
      {sas ? <path d="M250 72L220.05 91.97A36 36 0 0 0 271.6 100.8Z" {...angle} /> : <>
        <path d="M145 212L250 72" stroke={rust} strokeWidth="4" strokeDasharray="8 4" />
        <path d="M250 72V212 M238 212V200H250" stroke="#536e62" fill="none" strokeDasharray="4 3" strokeWidth="2" />
        <text x="220" y="153" fill={rust}>5</text>
        <text x="267" y="153">4</text>
        <text x="145" y="238" fill={rust}>B₁</text>
      </>}
    </>}
    {[[40,212],[250,72],[355,212]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="5" fill={ink} />)}
    <text x="40" y="238">A</text>
    <text x="250" y="57">C</text>
    <text x="355" y="238">{index === 2 ? "B₂" : "B"}</text>
    <text x="200" y="276" fill={rust}>{["AB′ is 60% of AB", "The included angle is C", "AB₁ = 3   and   AB₂ = 9"][index]}</text>
  </svg>;
}
