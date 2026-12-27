"use client";

import { useEffect, useState } from "react";
import { AvatarSprite } from "../avatar/character";
import { isAvatar, starter } from "../avatar/catalog";
import { cafePeriod } from "../cafe/time";
import { House, Sprite } from "./art";
import { animals, canPlace, home, label, land, tileName, type Scene, type Tile } from "./model";
import s from "./island.module.css";

const cells = Array.from({ length: 256 }, (_, i) => i).filter(land);
const coast =
  "M50 19H77V17H112V19H150V29H161V39H171V49H181V80H184V113H181V151H171V161H161V171H151V182H119V184H74V181H49V171H39V161H29V151H19V121H16V92H19V49H29V39H39V29H50Z";
function Terrain() {
  return (
    <svg className={s.terrain} viewBox="0 0 200 200" shapeRendering="crispEdges" aria-hidden="true">
      <path d={coast} fill="#46dbcd" stroke="#42d8d3" strokeWidth="25" />
      <path className={s.surf} d={coast} fill="none" stroke="#e3fff2" strokeWidth="19" />
      <path d={coast} fill="#e9a45e" stroke="#eaa763" strokeWidth="15" transform="translate(0 2)" />
      <path d={coast} fill="#ffe59a" stroke="#ffe59a" strokeWidth="14" />
      <path d={coast} fill="#5caa52" stroke="#438e53" strokeWidth="2" transform="translate(0 2)" />
      <path d={coast} fill="#9ed966" stroke="#c4eb71" strokeWidth="1" />
      {Array.from({ length: 480 }, (_, n) => {
        const x = (n * 73 + Math.floor(n / 7) * 37) % 200,
          y = (n * 53 + Math.floor(n / 3) * 27) % 200;
        const grass = land(Math.floor(x / 10) - 2 + 16 * (Math.floor(y / 10) - 2)) && x > 21 && x < 178;
        return grass ? (
          <path
            key={n}
            transform={"translate(" + x + " " + y + ")"}
            fill={n % 3 ? "#8ace5b" : "#c5ec77"}
            d={n % 4 ? "M0 0h2v1H0z" : "M0 0h1v1h1v-2h1v3H0z"}
          />
        ) : x < 10 || y < 9 || x > 191 || y > 192 || ((x < 23 || x > 177) && (y < 24 || y > 176)) ? (
          <path key={n} fill="#b1fcfb" opacity=".65" d={"M" + x + " " + y + "h3v1h-3z"} />
        ) : null;
      })}
      <path fill="#cc944f" d="M100 89h10v102h-10z" />
      <path fill="#f6cd81" d="M101 89h8v96h-8z" />
      {Array.from({ length: 18 }, (_, n) => (
        <path
          key={n}
          fill={n < 11 ? "#e8ae65" : "#9f5438"}
          d={
            "M" +
            (n < 11 ? 102 + (n % 2) * 3 : 98) +
            " " +
            (92 + n * 6) +
            "h" +
            (n < 11 ? 3 : 14) +
            "v" +
            (n < 11 ? 1 : 5) +
            "h-" +
            (n < 11 ? 3 : 14) +
            "z"
          }
        />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <path key={n} fill="#db9050" d={"M99 " + (158 + n * 6) + "h12v3H99z"} />
      ))}
      {[
        [25, 47],
        [31, 40],
        [166, 37],
        [177, 147],
        [48, 173],
        [19, 134],
        [146, 177],
      ].map(([x, y], n) => (
        <g key={n} transform={"translate(" + x + " " + y + ") scale(" + (n % 2 ? 0.7 : 1) + ")"}>
          <path fill="#995235" d="M-1 0v-6l-3-6h3l3 6v6z" />
          <path fill="#14624a" d="M-3-12l-8 6v-5l5-3-7-1 4-3 6 2-1-6 4 2v5l5-3 5 3-8 2 4 3v5z" />
          <path fill="#59bc48" d="M-12-16l4-3 6 3-1-6 3 4-1 4 6-4 4 2-8 2 4 5-8-5-7 5 3-5z" />
          <path fill="#f4b346" d="M-5-13h2v2h-2zm3 1h2v2h-2z" />
        </g>
      ))}
    </svg>
  );
}

const at = (pos: number) => ({ left: ((pos % 16) + 2) * 5 + "%", top: (Math.floor(pos / 16) + 2) * 5 + "%" });
type Props = {
  scene: Scene;
  build?: boolean;
  selected?: string;
  avatar?: unknown;
  onTile?: (pos: number, tile?: Tile) => void;
  onBoat?: () => void;
};
export function Board({ scene, build, selected, avatar, onTile, onBoat }: Props) {
  const [walker, walk] = useState(200);
  const [period, light] = useState("day");
  useEffect(() => {
    const update = () => light(cafePeriod(new Date()));
    const timer = setInterval(update, 60000),
      start = setTimeout(update, 0);
    return () => {
      clearInterval(timer);
      clearTimeout(start);
    };
  }, []);
  const look = avatar ?? scene.avatar;
  const byPos = new Map(scene.items.map((t) => [t.pos, t]));
  function choose(pos: number) {
    const tile = byPos.get(pos);
    if (!build && !home(pos) && (!tile || tile.kind === "path")) walk(pos);
    onTile?.(pos, tile);
  }
  const companion = scene.items.find((t) => animals.includes(t.kind) && t.pos !== null && t.stage > 0);
  return (
    <div
      className={s.sea}
      data-light={period}
      data-build={!!build}
      aria-label="Island map"
      onKeyDown={(e) => {
        const offset = ({ ArrowUp: -16, ArrowDown: 16, ArrowLeft: -1, ArrowRight: 1 } as Record<string, number>)[
          e.key
        ];
        if (!offset) return;
        e.preventDefault();
        const current = Number((e.target as HTMLElement).dataset.pos ?? walker),
          next = current + offset;
        if (!land(next) || Math.abs((next % 16) - (current % 16)) > 1) return;
        e.currentTarget.querySelector<HTMLButtonElement>('[data-pos="' + next + '"]')?.focus({ preventScroll: true });
        if (!build) choose(next);
      }}
    >
      <Terrain />
      <div className={s.house}>
        <House level={scene.house} />
      </div>
      {scene.items.map((t) => {
        if (t.pos === null) return null;
        const pet = animals.includes(t.kind);
        const follow = !build && t === companion;
        const big = ["pine", "apple", "coconut", "cherry", "greenhouse", "windmill", "pond"].includes(t.kind);
        return (
          <div
            key={t.id}
            className={s.object}
            style={{ ...at(follow ? walker : t.pos), zIndex: follow ? 19 : Math.floor(t.pos / 16) + 2 }}
            data-pet={pet && !build}
            data-follow={follow}
            data-big={big && !build}
            data-kind={t.kind}
            data-flipped={t.flipped}
            data-baby={pet && t.stage === 0}
            data-trick={pet && t.stage >= 2 && !build}
          >
            <Sprite kind={t.kind} stage={t.stage} />
            {!build && t.kind === "sunflower" && t.stage === 3 && <b className={s.butterfly}>🦋</b>}
            {!build && t.kind === "pond" && <b className={s.frog}>🐸</b>}
          </div>
        );
      })}
      {!build && (
        <div className={s.walker} style={at(walker)}>
          <AvatarSprite avatar={isAvatar(look) ? look : starter} crowned={false} />
        </div>
      )}
      {onTile &&
        cells.map((pos) => {
          const t = byPos.get(pos);
          return (
            <button
              key={pos}
              type="button"
              data-pos={pos}
              className={s.cell}
              style={at(pos)}
              tabIndex={pos === walker ? 0 : -1}
              data-active={!!t && selected === t.id}
              data-valid={build && !!selected && canPlace(pos, scene.items, selected)}
              aria-label={tileName(pos) + (t ? " · " + label(t.kind) : home(pos) ? " · Home" : "")}
              onClick={() => choose(pos)}
            />
          );
        })}
      {onBoat && (
        <button className={s.boat} aria-label="Open boat" onClick={onBoat}>
          ⛵
        </button>
      )}
    </div>
  );
}
