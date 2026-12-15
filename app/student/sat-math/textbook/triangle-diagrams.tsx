type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const triangleDiagrams = {
  matchingTriangles: {
    labels: ["Match sides", "Match corners"],
    captions: [
      "Both triangles have sides of lengths 3, 4 and 5. The second is a mirror image, so the three side pairs establish congruence.",
      "The sides of lengths 3 and 4 meet at B and E. Those corners correspond. A matches D, and C matches F.",
    ],
    Drawing: MatchingTriangles,
  },
  hingedSides: {
    labels: ["Base 5", "Base 7"],
    captions: [
      "The sticks of lengths 3 and 4 meet above a base of length 5. The triangle encloses an area.",
      "With a base of length 7, the two sticks stretch out in one straight line. There is no triangle with positive area.",
    ],
    Drawing: HingedSides,
  },
  sideSquares: {
    labels: ["Side lengths", "Square areas"],
    captions: [
      "The sides that meet at the right angle have lengths 3 and 4. The side across from that angle has length 5.",
      "The smaller squares have areas 9 and 16. Together they equal the area of the large square, 25 square units.",
    ],
    Drawing: SideSquares,
  },
  polygonFan: {
    labels: ["Pentagon", "Hexagon"],
    captions: [
      "Two diagonals from the gold vertex make three triangles. Their angles add up to 540°.",
      "Three diagonals from one vertex make four triangles. The extra triangle brings the sum to 720°.",
    ],
    Drawing: PolygonFan,
  },
  proofMarks: {
    labels: ["Givens", "Conclusion"],
    captions: [
      "Matching marks show that AM equals MB. CM is shared, and the two square corners show right angles at M.",
      "The two triangles match by side-angle-side. The gold edges CA and CB now have matching double marks because they are corresponding sides.",
    ],
    Drawing: ProofMarks,
  },
  specialHalves: {
    labels: ["Square", "Equilateral"],
    captions: [
      "A diagonal splits the square into two right triangles. Each has equal legs of length s and a hypotenuse of s√2.",
      "An altitude halves the equilateral triangle. Each half has short leg s, long leg s√3 and hypotenuse 2s.",
    ],
    Drawing: SpecialHalves,
  },
};

function MatchingTriangles({ alternate }: View) {
  return <svg viewBox="0 0 400 223" aria-hidden="true">
    {[false, true].map(flip => {
      const x = (n: number) => flip ? 400 - n : n;
      return <g key={String(flip)}>
        <path d={`M${x(30)} 150H${x(158)}V54Z`} fill={mint} stroke={green} strokeWidth="3" />
        <path d={`M${x(134)} 150V126H${x(158)}V150Z`} fill={alternate ? gold : "white"}
          stroke={green} strokeWidth="2" />
        <text x={x(26)} y="175">{flip ? "D" : "A"}</text>
        <text x={x(158)} y="175">{flip ? "E" : "B"}</text>
        <text x={x(158)} y="40">{flip ? "F" : "C"}</text>
        <text x={x(94)} y="175">4</text>
        <text x={x(177)} y="108">3</text>
        <text x={x(82)} y="90">5</text>
        {alternate && <circle cx={x(158)} cy="150" r="7" fill={gold} stroke={green} strokeWidth="2" />}
      </g>;
    })}
    <text x="200" y="212" fontSize="22">{alternate ? "∠B = ∠E" : "AB = DE, BC = EF, AC = DF"}</text>
  </svg>;
}

function HingedSides({ alternate }: View) {
  const a = alternate ? 60 : 100;
  const b = alternate ? 340 : 300;
  const x = alternate ? 180 : 172;
  const y = alternate ? 154 : 58;
  return <svg viewBox="0 0 400 228" aria-hidden="true">
    {!alternate && <path d="M100 154L172 58L300 154Z" fill="#e0efe3" />}
    <path d={`M${a} 154L${x} ${y}`} stroke={green} strokeWidth="9" />
    <path d={`M${b} 154L${x} ${y}`} stroke="#bd8418" strokeWidth="9" />
    <circle cx={x} cy={y} r="9" fill={gold} stroke={green} strokeWidth="3" />
    <text x={alternate ? 120 : 111} y={alternate ? 132 : 101} fontSize="23">3</text>
    <text x={alternate ? 260 : 251} y={alternate ? 132 : 95} fontSize="23">4</text>
    <path d={`M${a} 154H${b}`} stroke={green} strokeDasharray="5 4" strokeWidth="2" />
    {[a, b].map(v => <circle key={v} cx={v} cy="154" r="6" />)}
    <path d={`M${a} 169v10H${b}v-10`} stroke={green} fill="none" strokeWidth="2" />
    <text x="200" y="211" fontSize="22">{alternate ? "Base = 7" : "Base = 5"}</text>
    <text x="200" y="24">{alternate ? "3 + 4 = 7" : "3 + 4 > 5"}</text>
  </svg>;
}

function SideSquares({ alternate }: View) {
  return <svg viewBox="0 0 400 348" aria-hidden="true">
    <g stroke={green} strokeWidth="2.5" fill={mint}>
      <rect x="69" y="120" width="78" height="78" />
      <rect x="147" y="198" width="104" height="104" />
      <path d="M147 120L225 16L329 94L251 198Z" fill={gold} />
      <path d="M147 120V198H251Z" fill="white" />
      <path d="M147 184H161V198" fill="none" />
    </g>
    {alternate ? <g fontSize="25">
      <text x="108" y="168">9</text><text x="199" y="259">16</text><text x="238" y="116">25</text>
    </g> : <g fontSize="24">
      <text x="128" y="167">3</text><text x="199" y="226">4</text><text x="213" y="151">5</text>
    </g>}
    <text x="200" y="337" fontSize="23">{alternate ? "9 + 16 = 25" : "3² + 4² = 5²"}</text>
  </svg>;
}

function PolygonFan({ alternate }: View) {
  const n = alternate ? 6 : 5;
  const points = Array.from({ length: n }, (_, i) => {
    const angle = i * 2 * Math.PI / n;
    return [200 + 111 * Math.sin(angle), 124 - 111 * Math.cos(angle)];
  });
  return <svg viewBox="0 0 400 288" aria-hidden="true">
    {points.slice(1, -1).map((p, i) => {
      const triangle = [points[0], p, points[i + 2]];
      const center = (axis: number) => triangle.reduce((sum, point) => sum + point[axis], 0) / 3;
      return <g key={i}>
        <polygon points={triangle.map(pair => pair.join(",")).join(" ")} fill={i % 2 ? "#ffebbe" : mint}
          stroke={green} strokeWidth="2.5" />
        <text x={center(0)} y={center(1) + 7}>{i + 1}</text>
      </g>;
    })}
    <circle cx="200" cy="13" r="8" stroke={green} strokeWidth="2" fill={gold} />
    <text x="200" y="275" fontSize="23">{alternate ? "4 × 180° = 720°" : "3 × 180° = 540°"}</text>
  </svg>;
}

function ProofMarks({ alternate }: View) {
  return <svg viewBox="0 0 400 246" aria-hidden="true">
    <path d="M55 175L200 42L345 175Z" fill={mint} stroke={green} strokeWidth="3" />
    <path d="M181 175V156H219V175" fill="white" stroke={green} strokeWidth="2" />
    <path d="M200 42V175M128 165V185M272 165V185" stroke={green} strokeWidth="3" />
    {alternate && <>
      <path d="M55 175L200 42L345 175" stroke={gold} strokeWidth="7" fill="none" />
      <path d="M115 104l14 16M122 97l14 16M285 104l-14 16M278 97l-14 16" stroke={green} strokeWidth="3" />
    </>}
    <text x="200" y="27">C</text><text x="44" y="197">A</text>
    <text x="200" y="201">M</text><text x="356" y="197">B</text>
    <text x="200" y="235" fontSize="22">{alternate ? "CA = CB" : "AM = MB"}</text>
  </svg>;
}

function SpecialHalves({ alternate }: View) {
  return <svg viewBox="0 0 400 274" aria-hidden="true">
    {alternate ? <>
      <path d="M84 221L200 20L316 221Z" fill={mint} stroke={green} strokeWidth="3" />
      <path d="M84 221L200 20V221Z" fill={gold} stroke={green} strokeWidth="2" />
      <path d="M184 221V205H200" fill="white" stroke={green} strokeWidth="2" />
      <text x="174" y="119">30°</text><text x="126" y="206">60°</text>
      <text x="142" y="248">s</text><text x="226" y="151">s√3</text><text x="112" y="120">2s</text>
    </> : <>
      <rect x="100" y="21" width="200" height="200" fill={mint} stroke={green} strokeWidth="3" />
      <path d="M100 21V221H300Z" fill={gold} stroke={green} strokeWidth="2" />
      <path d="M100 205H116V221" fill="white" stroke={green} strokeWidth="2" />
      <text x="127" y="101">45°</text><text x="237" y="205">45°</text>
      <text x="80" y="130">s</text><text x="200" y="248">s</text><text x="225" y="113">s√2</text>
    </>}
  </svg>;
}
