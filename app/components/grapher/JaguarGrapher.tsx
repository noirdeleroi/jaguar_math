"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import katex from "katex";
import GraphCanvas from "./GraphCanvas";
import DataTable, { MAX_PAIRS } from "./DataTable";
import MathKeypad from "./MathKeypad";
import { GRAPH_LIMITS, parseGraphExpression, type GraphViewport } from "./engine";
import { MODELS, type Pair, type DataPoint } from "./regression";
import { buildSheet, displayValue, fraction, type ExpressionRow, type SavedWorkspace, type Sheet } from "./workspace";
import styles from "./grapher.module.css";

type Props = { storageKey?: string; initialExpressions?: string[]; onRequestClose: () => void };

const COLORS = ["#2368e8", "#db3f59", "#15966f", "#8b4bd8", "#e18418", "#0d91a5", "#d34d9b", "#475569"];
const DEFAULT_VIEWPORT: GraphViewport = { xMin: -10, xMax: 10, yMin: -10, yMax: 10 };
const EXAMPLES = [
  { label: "Sliders", value: "y=mx+b" },
  { label: "Function", value: "f(x)=x^2+1" },
  { label: "Parabola", value: "y=x^2-4" },
  { label: "Circle", value: "x^2+y^2=25" },
  { label: "Inequality", value: "y<=2x+3" },
  { label: "Point", value: "(3,-2)" },
  { label: "Restricted", value: "y=sqrt(x){x>=0}" },
];

function createId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `graph-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function newRow(index: number, expression = ""): ExpressionRow {
  return { id: createId(), expression, color: COLORS[index % COLORS.length]!, visible: true };
}

function validWorkspace(value: unknown): value is SavedWorkspace {
  if (!value || typeof value !== "object") return false;
  const workspace = value as Partial<SavedWorkspace>;
  return workspace.version === 1 && Array.isArray(workspace.rows) && workspace.rows.length <= GRAPH_LIMITS.maxRows
    && workspace.rows.every((row) => row && typeof row.id === "string" && typeof row.expression === "string" && row.expression.length <= GRAPH_LIMITS.maxExpressionLength && typeof row.color === "string" && typeof row.visible === "boolean"
      && (!row.table || (MODELS.includes(row.table.model) && Array.isArray(row.table.cells) && row.table.cells.length <= MAX_PAIRS
        && row.table.cells.every(pair => Array.isArray(pair) && pair.length === 2 && pair.every(s => typeof s === "string" && s.length <= 24)))))
    && Boolean(workspace.viewport && ["x", "y"].every(axis => {
      const lo = workspace.viewport![axis === "x" ? "xMin" : "yMin"], hi = workspace.viewport![axis === "x" ? "xMax" : "yMax"];
      return Number.isFinite(lo) && Number.isFinite(hi) && hi > lo && hi-lo > 1e-7 && Math.max(Math.abs(lo),Math.abs(hi)) <= 1e9;
    }))
    && Boolean(workspace.sliders && typeof workspace.sliders === "object" && Object.values(workspace.sliders).every(Number.isFinite));
}

function initialWorkspace(storageKey?: string, expressions = [""]): SavedWorkspace {
  if (storageKey && typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (validWorkspace(parsed)) return parsed.rows.length ? parsed : { ...parsed, rows: [newRow(0)] };
      }
    } catch { /* Browser storage is an enhancement, never a requirement. */ }
  }
  return { version: 1, rows: expressions.map((expression, index) => newRow(index, expression)), sliders: {}, viewport: DEFAULT_VIEWPORT };
}


const Formula = memo(function Formula({ text }: { text: string }) {
  if (/[\\$%&#_~]/.test(text)) return null;
  const latex = text.replace(/[{}]/g, s => "\\" + s)
    .replace(/<=|≤/g, "\\le ").replace(/>=|≥/g, "\\ge ").replace(/\*\*/g, "^").replace(/[×*]/g, "\\cdot ")
    .replace(/pi|π/g, "\\pi ").replace(/sqrt\(([^()]+)\)/g, "\\sqrt{$1}").replace(/abs\(([^()]+)\)/g, "|$1|")
    .replace(/\^(-?\d+(?:\.\d+)?)/g, "^{$1}").replace(/\^\(([^()]+)\)/g, "^{$1}")
    .replace(/(sin|cos|tan|ln|log|exp|min|max)\(/g, "\\$1(");
  let html: string;
  try { html = katex.renderToString(latex, { output: "html", trust: false, strict: "ignore" }); }
  catch { return null; }
  return <span aria-hidden="true" className={styles.formula} dangerouslySetInnerHTML={{ __html: html }} />;
});

function Answer({ value }: { value: number }) {
  const [asFraction, setFraction] = useState(false);
  const ratio = fraction(value);
  return <div className={styles.answer}>
    <output>= {asFraction && ratio ? ratio : displayValue(value)}</output>
    {ratio && <button title="Toggle fraction and decimal" type="button" onClick={() => setFraction(!asFraction)}>{asFraction ? "0.1" : "a/b"}</button>}
  </div>;
}

function useSheet(initial: Sheet) {
  const [state, set] = useState<{ past: Sheet[]; present: Sheet; future: Sheet[] }>({ past: [], present: initial, future: [] });
  const { past, present, future } = state;
  return {
    sheet: present,
    edit: (next: Sheet) => set({ past: [...past.slice(-79), present], present: next, future: [] }),
    undo: past.length ? () => set({ past: past.slice(0,-1), present: past.at(-1)!, future: [present, ...future] }) : undefined,
    redo: future.length ? () => set({ past: [...past, present], present: future[0], future: future.slice(1) }) : undefined,
  };
}

export default function JaguarGrapher({ storageKey, initialExpressions, onRequestClose }: Props) {
  const [science, setScience] = useState(false);
  const [initial] = useState(() => initialWorkspace(storageKey, initialExpressions ??
    (storageKey?.includes(":standalone:") ? ["y=x^2-4", "y=x+2"] : [""])));
  const [degrees, setDegrees] = useState(initial.degrees ?? false);
  return <section aria-label="Jaguar graphing calculator" aria-modal="false" className={styles.grapher} role="dialog"
    onKeyDown={e => { if (e.key === "Escape") onRequestClose(); }}>
    <header className={styles.header}>
      <div className={styles.brand}>
        <svg viewBox="0 0 32 32" width="30" fill="none" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#2864d9"/>
          <path stroke="#b9d9ff" d="M6 21h20M12 6v20"/>
          <path stroke="white" d="M5 9Q15 38 27 6"/>
        </svg>
        <strong>Jaguar Grapher</strong>
      </div>
      <div className={styles.modes}>
        <button type="button" aria-pressed={!science} onClick={() => setScience(false)}>Graphing</button>
        <button type="button" aria-pressed={science} onClick={() => setScience(true)}>Scientific</button>
      </div>
      <div className={styles.actions}>
        <button type="button" title={degrees ? "Switch to radians" : "Switch to degrees"} onClick={() => setDegrees(!degrees)}>{degrees ? "DEG" : "RAD"}</button>
        <button aria-label="Close graphing calculator" onClick={onRequestClose} type="button">×</button>
      </div>
    </header>
    <Panel initial={initial} storageKey={storageKey} degrees={degrees} hidden={science} />
    <Panel key="scientific" degrees={degrees} hidden={!science} science storageKey={storageKey && storageKey + ":scientific"} />
  </section>;
}

function Panel({ initial, degrees, science = false, hidden, storageKey }: {
  initial?: SavedWorkspace; degrees: boolean; hidden: boolean; science?: boolean; storageKey?: string;
}) {
  const [start] = useState(() => initial ?? initialWorkspace(storageKey));
  const { sheet, edit, undo, redo } = useSheet({ rows: start.rows, sliders: start.sliders });
  const { rows, sliders } = sheet;
  const [viewport, setViewport] = useState(start.viewport);
  const [square, setSquare] = useState(start.square ?? true);
  const [active, select] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [collapsed, collapse] = useState(false);
  const [plotErrors, setErrors] = useState<Record<string, string>>({});
  const inputs = useRef(new Map<string, HTMLInputElement>());
  const built = useMemo(() => buildSheet(sheet, degrees, science), [sheet, degrees, science]);

  useEffect(() => {
    if (!storageKey) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ version: 1, rows, sliders, viewport, degrees, square } satisfies SavedWorkspace)); }
    catch { /* Storage may be disabled. */ }
  }, [rows, sliders, viewport, degrees, storageKey, square]);

  function focus(id: string, cursor?: number) {
    select(id);
    requestAnimationFrame(() => {
      const field = inputs.current.get(id);
      field?.focus({ preventScroll: true });
      field?.scrollIntoView({ block: "nearest" });
      if (cursor !== undefined) field?.setSelectionRange(cursor, cursor);
    });
  }

  function update(id: string, patch: Partial<ExpressionRow>) {
    edit({ ...sheet, rows: rows.map(r => r.id === id ? { ...r, ...patch } : r) });
  }

  function add(expression = "", table = false, after = rows.length-1) {
    const replace = (expression || table) && !rows[after].expression && !rows[after].table;
    if (!replace && rows.length >= GRAPH_LIMITS.maxRows) return;
    const next = rows.slice();
    const index = replace ? after : after+1;
    const row = newRow(index, expression);
    if (table) row.table = { cells: [["",""],["",""],["",""]], model: "None" };
    next.splice(index, replace ? 1 : 0, row);
    edit({ ...sheet, rows: next });
    focus(row.id);
    setMenu(false);
  }

  function remove(index: number) {
    const next = rows.filter((_, i) => i !== index);
    if (!next.length) next.push(newRow(0));
    edit({ ...sheet, rows: next });
    focus(next[Math.max(0, index-1)].id);
  }

  function press(token: string) {
    const row = rows.find(r => r.id === active && !r.table) ?? rows.findLast(r => !r.table);
    if (!row) { add(token === "↵" || token === "⌫" || token === "←" || token === "→" ? "" : token); return; }
    if (token === "↵") return add("", false, rows.indexOf(row));
    const input = inputs.current.get(row.id);
    const text = row.expression;
    const start = input?.selectionStart ?? text.length, end = input?.selectionEnd ?? start;
    if (token === "←" || token === "→") return focus(row.id, Math.max(0, token === "←" ? start-1 : end+1));
    if (token === ")" && text[start] === ")") return focus(row.id, start+1);
    const erase = token === "⌫";
    const left = erase && start === end ? Math.max(0,start-1) : start;
    const insert = erase ? "" : token;
    const expression = text.slice(0,left) + insert + text.slice(end);
    if (expression.length > GRAPH_LIMITS.maxExpressionLength) return;
    update(row.id, { expression });
    focus(row.id, left + insert.length - (insert.endsWith("()") ? 1 : 0));
  }

  function adjust(name: string, value: number) {
    const definition = rows.find(row => {
      const parsed = parseGraphExpression(row.expression);
      return parsed.kind === "definition" && parsed.name === name;
    });
    if (definition) update(definition.id, { expression: name+"="+value });
    else edit({ rows, sliders: { ...sliders, [name]: value } });
  }

  function fitView(points: DataPoint[]) {
    if (!points.length || points.some(p => Math.max(Math.abs(p.x),Math.abs(p.y)) > 1e9)) return;
    const range = (values: number[]) => {
      const min = Math.min(...values), max = Math.max(...values);
      const margin = Math.max((max-min)*0.18, 1);
      return [min-margin, max+margin];
    };
    const [xMin, xMax] = range(points.map(p => p.x)), [yMin,yMax] = range(points.map(p => p.y));
    setSquare(false);
    setViewport({ xMin, xMax, yMin, yMax });
  }

  const full = rows.length >= GRAPH_LIMITS.maxRows;
  return <div hidden={hidden} className={[styles.workspace, science && styles.science, collapsed && styles.collapsed].filter(Boolean).join(" ")}
    onKeyDown={e => {
      if (e.key === "Escape" && menu) { e.stopPropagation(); setMenu(false); }
      if ((e.ctrlKey || e.metaKey) && ["z","y"].includes(e.key.toLowerCase())) {
        e.preventDefault();
        if (e.shiftKey || e.key.toLowerCase() === "y") redo?.(); else undo?.();
      }
      if (e.key === "Enter" && e.target instanceof HTMLInputElement) e.preventDefault();
    }}>
    {collapsed && <button type="button" className={styles.expand} onClick={() => collapse(false)}>» Expressions</button>}
    <aside className={styles.expressionPanel} hidden={collapsed}>
      <div className={styles.toolbar}>
        <button type="button" disabled={full} aria-label="Add expression" onClick={() => add()}>＋</button>
        {!science && <button type="button" disabled={full} onClick={() => add("", true)}>
          <svg width="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="16" height="16" rx="2"/><path d="M2 7h16M2 12h16M10 7v11"/></svg>Table</button>}
        <button type="button" title="Undo" aria-label="Undo" disabled={!undo} onClick={undo}>↶</button>
        <button type="button" title="Redo" aria-label="Redo" disabled={!redo} onClick={redo}>↷</button>
        <button type="button" onClick={() => {
          const row = newRow(0);
          edit({ rows: [row], sliders: {} });
          setMenu(false);
          focus(row.id);
        }}>Clear</button>
        {!science && <>
          <button type="button" aria-label="Examples" title="Examples" disabled={full} aria-expanded={menu} onClick={() => setMenu(!menu)}>?</button>
          <button type="button" aria-label="Hide expressions" onClick={() => collapse(true)}>«</button>
          {menu && <div className={styles.exampleMenu}>
            {EXAMPLES.map(({ label, value }) => <button key={label} type="button" onClick={() => add(value)}>{label}<code>{value}</code></button>)}
          </div>}
        </>}
      </div>
      <div className={styles.rowList} onClick={() => setMenu(false)}>
        {built.results.map(({ row, fit, plot, value, error }, index) => {
          const issue = error ?? plotErrors[row.id];
          return <article className={styles.row} data-active={active === row.id} key={row.id}>
            <div className={styles.gutter}>
              <span>{index+1}</span>
              {!science && <button type="button" aria-label={(row.visible ? "Hide" : "Show")+" expression "+(index+1)}
                style={{ color: row.color, background: row.visible && (row.expression || row.table) ? row.color : "transparent" }}
                onClick={() => update(row.id,{ visible: !row.visible })}>
                <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke={row.visible ? "white" : "currentColor"} strokeWidth="2"><path d="M2 11Q6 1 10 10T18 9"/></svg>
              </button>}
            </div>
            <div className={styles.content}>
              {row.table ? <DataTable index={rows.slice(0,index+1).filter(r => r.table).length} table={row.table} fit={fit} update={table => update(row.id, { table })} zoom={() => fitView(plot.data)} /> :
                <div className={styles.field}>
                  <input aria-label={(science ? "Scientific expression " : "Graph expression ")+(index+1)}
                    autoCapitalize="off" autoComplete="off" maxLength={GRAPH_LIMITS.maxExpressionLength}
                    ref={node => { if (node) inputs.current.set(row.id, node); else inputs.current.delete(row.id); }}
                    value={row.expression} autoCorrect="off" spellCheck={false} aria-invalid={Boolean(issue)}
                    onFocus={() => { select(row.id); setMenu(false); }}
                    onChange={e => update(row.id, { expression: e.target.value })}
                    onPaste={e => {
                      if (science || row.expression) return;
                      const lines = e.clipboardData.getData("text").trim().split(/\r?\n/);
                      if (lines.length < 2 || lines.length >= MAX_PAIRS) return;
                      const cells = lines.map(line => line.split(/\t|,/).map(cell => cell.trim()));
                      if (!cells.every(pair => pair.length === 2 && pair.every(n => n && n.length <= 24 && Number.isFinite(+n)))) return;
                      e.preventDefault();
                      update(row.id, { table: { cells: [...cells as Pair[], ["", ""]], model: "None" } });
                    }}
                    onKeyDown={e => {
                      if (e.key === "Enter") { e.preventDefault(); add("",false,index); }
                      if (e.key === "Backspace" && !row.expression && rows.length > 1) { e.preventDefault(); remove(index); }
                      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                        const target = rows[index + (e.key === "ArrowDown" ? 1 : -1)];
                        if (target) { e.preventDefault(); focus(target.id); }
                      }
                    }}
                  />
                  {row.expression && !issue && <Formula text={row.expression} />}
                </div>}
              {!row.table && fit.parameters && <div className={styles.parameters}>
                {Object.entries(fit.parameters).map(([name, n]) => <span key={name}>{name} = {displayValue(n)}</span>)}
                {fit.r2 !== undefined && <span>R² = {Number(fit.r2.toFixed(6))}</span>}
              </div>}
              {issue && <span className={styles.rowError}>{issue}</span>}
              {value !== undefined && <Answer value={value} />}
            </div>
            <button type="button" aria-label={"Delete expression "+(index+1)} className={styles.delete} onClick={() => remove(index)}>×</button>
          </article>;
        })}
        {!science && built.sliders.map(name => <label className={styles.slider} key={name}>
          <b>{name}</b>
          <input type="range" min="-10" max="10" step="0.1" value={built.constants[name]} onChange={e => adjust(name, Number(e.target.value))} />
          <output>{built.constants[name]}</output>
        </label>)}
        {!full && <button className={styles.next} type="button" onClick={() => add()}><span>{rows.length+1}</span><span>＋</span></button>}
      </div>
      <MathKeypad science={science} press={press} />
    </aside>
    {!science && <GraphCanvas rows={built.plotRows} constants={built.constants} functions={built.functions} degrees={degrees}
      viewport={viewport} onViewportChange={setViewport} square={square} onSquareChange={setSquare}
      selectedRowId={active} onRowSelect={select} onErrors={setErrors} />}
  </div>;
}
