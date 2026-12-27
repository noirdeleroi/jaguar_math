import { animals } from "./model";

const ink = "#432c40",
  wood = "#aa6138",
  sun = "#ffcc55",
  leaf = "#32864e",
  mint = "#8cde5e",
  white = "#fff4d4";

function Pet({ kind }: { kind: string }) {
  if (kind === "turtle")
    return (
      <>
        <path fill="#447f55" d="M2 11h12v4h-3v-2H6v2H3z" />
        <path fill="#186752" d="M1 12V8h2V6h6v2h2v4z" />
        <path fill="#75c453" d="M3 8h3v3H3zm4 0h2v2H7z" />
        <path fill={mint} d="M9 12V7h2V6h4v6z" />
        <path d="M12 8h1v2h-1z" />
      </>
    );
  const fur = ({ puppy: "#e2994c", kitten: "#9992b7", bunny: "#fff1d6", fox: "#f47432" } as Record<string, string>)[
    kind
  ];
  return (
    <>
      <path fill={ink} d="M4 15V9H2V5h12v6h-2v4H9v-1H7v1z" />
      <path fill={fur} d="M5 14V9h6v5H9v-1H7v1zm-2-4V5h10v5h-2v2H5v-2z" />
      {kind === "puppy" ? (
        <path fill="#7b4030" d="M1 5h2V4h2v4H4v2H1zm10-1h2v1h2v5h-3V8h-1z" />
      ) : kind === "bunny" ? (
        <>
          <path fill={fur} d="M4 6V0h3v6zm5 0V0h3v6z" />
          <path fill="#ff9996" d="M5 4V1h1v3zm5 0V1h1v3z" />
        </>
      ) : (
        <>
          <path fill={fur} d="M3 6V1l5 5 5-5v5z" />
          <path fill="#ffae9f" d="M4 5V3l2 2zm8 0V3l-2 2z" />
        </>
      )}
      <path fill={white} d="M4 9h8v1h-2v2H6v-2H4z" />
      <path fill={ink} d="M5 7h1v2H5zm5 0h1v2h-1zM7 9h2v1H7z" />
      <path fill="#e75045" d="M5 12h6v1H5z" />
      <path fill={sun} d="M7 12h2v2H7z" />
    </>
  );
}
function Plant({ kind, stage }: { kind: string; stage: number }) {
  const tree = ["apple", "cherry", "coconut", "pine"].includes(kind);
  const color = kind === "cherry" ? "#ff9fb2" : mint;
  if (stage === 0)
    return (
      <>
        <path fill="#935131" d="M2 14v-3h3V9h6v2h3v3z" />
        <path fill={sun} d="M7 10h3v2H7z" />
      </>
    );
  if (tree && stage >= 2)
    return (
      <>
        <path fill={wood} d="M6 15V7h4v8z" />
        <path fill="#ecad5b" d="M7 8h1v6H7z" />
        <path
          fill={kind === "cherry" ? "#c95883" : "#176854"}
          d={kind === "pine" ? "M0 12l4-5H2l6-7 6 7h-2l4 5z" : "M1 10V5h2V3h2V1h6v2h2v2h2v5h-3v2H4v-2z"}
        />
        <path fill={kind === "cherry" ? "#f77d9a" : leaf} d="M2 9V6h2V3h2V1h4v2h2v2h2v4H9v1H5V9z" />
        <path fill={color} d="M3 7V5h2V3h2V1h3v3h2v2H8v1H6v1H3z" />
        {stage === 3 && kind !== "pine" && (
          <path
            fill={kind === "apple" ? "#ff4638" : kind === "coconut" ? "#844833" : white}
            d="M4 6h2v2H4zm5-3h2v2H9zm1 5h2v2h-2z"
          />
        )}
      </>
    );
  if (kind === "bamboo" && stage > 1)
    return (
      <>
        <path fill={leaf} d="M4 15V2h3v13zm5 0V5h3v10z" />
        <path fill={mint} d="M2 3h4v2H2zm4 4h3v2H6zm5 2h4v2h-4zM4 11h2v3H4z" />
      </>
    );
  return (
    <>
      <path fill="#95613d" d="M3 15v-2h10v2z" />
      <path fill={leaf} d="M7 14V8h2v6zM3 9h3l2 3H5zm6 2 2-3h3l-2 3z" />
      <path fill={mint} d="M3 9h3v1H3zm8-1h3v1h-3z" />
      {stage === 2 && <path fill={mint} d="M6 9V6h4v3z" />}
      {stage === 3 &&
        (kind === "sunflower" ? (
          <>
            <path fill="#ffb71a" d="M6 1h4v2h2v4h-2v2H6V7H4V3h2z" />
            <path fill="#8d4a24" d="M6 3h4v4H6z" />
          </>
        ) : kind === "carrot" ? (
          <path fill="#ff7724" d="M5 10h6l-3 6z" />
        ) : (
          <>
            <path fill="#f43e3d" d="M4 5h7v4l-3 2H6L4 9z" />
            <path fill={leaf} d="M5 3h2V2h2v2h2v2H5z" />
          </>
        ))}
    </>
  );
}

const shapes: Record<string, [string, string, string, string?]> = {
  path: ["#da9e5d", "M0 0h16v16H0z", "#f5ca83", "M1 1h14v6H1zm0 7h7v7H1zm8 0h6v7H9z"],
  fence: [wood, "M1 15V4h3v2h8V4h3v11h-3v-3H4v3z", sun, "M1 4h3v2H1zm11 0h3v2h-3zM4 7h8v2H4z"],
  bench: [wood, "M1 12V9h1V5h12v4h1v3h-2v3h-2v-3H5v3H3v-3z", sun, "M3 6h10v2H3zm-1 3h12v2H2z"],
  lantern: [ink, "M5 15v-2h2V9H4V4h1V2h6v2h1v5H9v4h2v2z", sun, "M5 4h6v4H5z"],
  pond: ["#16849f", "M0 11V6h2V4h4V3h6v2h3v3h1v4h-3v2H4v-1H2v-2z", "#62e6dd", "M2 7h3V5h7v1h2v4h-3v2H4v-1H2z"],
  rock: ["#5a5575", "M1 14V9h2V7h2V5h6v2h2v2h2v5z", "#acb4c1", "M2 11V9h2V7h2V5h5v3H9v3z"],
  campfire: [wood, "M1 11l13 2v2L2 13zm0 2 13-2v2L2 15z", "#ff612f", "M4 12V6l2 2 2-7 5 8-2 3z"],
  mushroom: [white, "M6 14V7h4v7z", "#ff5647", "M2 10V6h2V4h2V3h4v1h2v2h2v4z"],
  well: ["#82564d", "M2 14V9h1V4h2v5h6V4h2v5h1v5z", "#ee7950", "M1 5l7-5 7 5zM3 10h10v2H3z"],
  windmill: [white, "M4 15l2-12h4l2 12z", wood, "M1 3l2-2 11 9-2 2zm0 7 11-9 2 2-11 9z"],
  shell: ["#ef8071", "M2 9V5h2V3h8v2h2v4l-4 5H6z", "#ffe8bf", "M3 6l4 6-2-7h2l1 6 1-7h2l-1 8 3-6-3 7H6z"],
  umbrella: [wood, "M7 15V5h2v10z", "#ef5540", "M0 8l4-5 4-2 4 2 4 5z"],
  flag: [wood, "M3 15V1h2v14z", "#e14646", "M5 2h9l-3 3 3 3H5z"],
  log: [wood, "M1 13V7h13v6z", "#ffd293", "M2 8h3v4H2zm5 0h6v1H7z"],
  cactus: [leaf, "M6 15V3h4v6h1V6h3v6h-4v3zM2 5h2v3h3v3H2z", mint, "M7 3h1v11H7zM2 5h1v4H2z"],
  birdhouse: [wood, "M7 15V8H4V4h8v5H9v6z", "#e44d43", "M2 5l6-5 6 5z"],
  pot: ["#bc5134", "M3 8h10l-2 7H5z", mint, "M4 8V4h3V2h2v3h4v3z"],
  sign: [wood, "M7 15V9H2V3h10l3 3-3 3H9v6z", sun, "M3 4h8v3H3z"],
  crystal: ["#7252bb", "M3 7l5-6 5 6-3 7H6z", "#d8abff", "M3 7l5-6-1 6 1 7z"],
  barrel: ["#824329", "M3 5h10v10H3z", "#db9c47", "M4 6h8v2H4zm0 4h8v3H4z"],
  fountain: ["#7788a5", "M1 14v-4h5V6H4V4h8v2h-2v4h5v4z", "#82eeff", "M2 10h12v2H2zM7 8V1h2v7z"],
  bush: [leaf, "M1 13V8h3V6h8v2h3v5z", mint, "M2 10V8h2V6h6v2h2v2z"],
  torch: [wood, "M6 15V7h4v8z", "#ff9d29", "M5 8V4l3-4 3 5v3z"],
  bridge: [wood, "M0 13V6h2v2h12V6h2v7z", sun, "M2 9h3v3H2zm5 0h2v3H7zm4 0h3v3h-3z"],
  greenhouse: ["#186859", "M1 14V6l7-5 7 5v8z", "#aff8db", "M2 7l6-5 6 5zM3 8h3v5H3zm7 0h3v5h-3z"],
};

export function Sprite({ kind, stage = 3 }: { kind: string; stage?: number }) {
  const shape = shapes[kind];
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
      {animals.includes(kind) ? (
        <Pet kind={kind} />
      ) : shape ? (
        <>
          <path fill={shape[0]} d={shape[1]} />
          <path fill={shape[2]} d={shape[3]} />
        </>
      ) : (
        <Plant kind={kind} stage={stage} />
      )}
    </svg>
  );
}

export function House({ level }: { level: number }) {
  return (
    <svg viewBox="0 0 40 36" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#39774d" d="M1 34v-4h38v4z" />
      {!level ? (
        <>
          <path fill={ink} d="M1 32 18 4h5l16 28z" />
          <path fill="#ffa634" d="M3 30 19 5h3l14 25z" />
          <path fill="#ffe498" d="M4 29 19 5l-6 24zM19 5l15 24H22z" />
          <path fill="#713c36" d="M13 31 20 15l7 16z" />
          <path fill="#ef7043" d="M19 5V0h12l-3 2 3 3z" />
        </>
      ) : (
        <>
          <path fill={ink} d="M4 32V14H1V9h4V6h4V3h19V0h5v7l6 6v3h-3v16z" />
          <path fill="#ffd793" d="M6 31V15h28v16z" />
          <path fill={wood} d="M6 18h28v2H6zm0 10h28v2H6z" />
          <path fill={level === 1 ? "#cc4940" : "#5855ab"} d="M2 14 11 4h18l9 10z" />
          <path fill={level === 1 ? "#ff8755" : "#ad91ff"} d="M8 9l4-5h16l4 5z" />
          <path fill={ink} d="M8 26v-6h6v6zm9 6V19h7v13zm10-6v-6h5v6z" />
          <path fill={sun} d="M9 25v-4h4v4zm19 0v-4h3v4zm-6 0h1v2h-1z" />
          {level === 2 && <path fill={white} d="M14 12l6-8 6 8z" />}
        </>
      )}
    </svg>
  );
}
