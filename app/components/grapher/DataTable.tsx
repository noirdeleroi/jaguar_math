import { MODELS, type Pair, type Model, type fitRegression } from "./regression";
import styles from "./grapher.module.css";

export type Table = { cells: Pair[]; model: Model };
export const MAX_PAIRS = 60;

export default function DataTable({ table, fit, update, zoom, index }: {
  index: number; table: Table; fit: ReturnType<typeof fitRegression>; update: (next: Table) => void; zoom: () => void;
}) {
  const { cells, model } = table;
  const change = (r: number, c: number, text: string) => {
    const next = cells.slice();
    text.trimEnd().split(/\r?\n/).slice(0, MAX_PAIRS-r).forEach((line, i) => {
      const pair: Pair = [...(next[r+i] ?? ["", ""])];
      line.split(/\t|,|;| +/).slice(0, 2-c).forEach((value, j) => { pair[c+j] = value.slice(0, 24); });
      next[r+i] = pair;
    });
    if (next.length < MAX_PAIRS && next.at(-1)?.some(Boolean)) next.push(["", ""]);
    update({ ...table, cells: next });
  };
  return <div className={styles.table}>
    <div className={styles.dataGrid}>
      <b>x<sub>{index}</sub></b><b>y<sub>{index}</sub></b><span />
      {cells.map((pair, r) => <div key={r}>
        {pair.map((value, c) => <input key={c} type="text" inputMode="decimal"
          aria-label={`Table ${c ? "y" : "x"} row ${r+1}`} value={value}
          aria-invalid={Boolean(value && !Number.isFinite(+value))} maxLength={24}
          onChange={e => change(r,c,e.target.value)}
          onPaste={e => { e.preventDefault(); change(r,c,e.clipboardData.getData("text").trim()); }}
          onKeyDown={e => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            e.currentTarget.parentElement?.nextElementSibling?.querySelectorAll("input")[c]?.focus();
          }} />)}
        <button type="button" disabled={cells.length === 1 && !pair.some(Boolean)} aria-label={`Remove table row ${r+1}`} onClick={() =>
          update({ ...table, cells: cells.length === 1 ? [["",""]] : cells.filter((_, i) => i !== r) })}>×</button>
      </div>)}
    </div>
    <div className={styles.tableTools}>
      <select aria-label="Regression model" value={model} onChange={e => update({ ...table, model: e.target.value as Model })}>
        {MODELS.map(name => <option value={name} key={name}>{name === "None" ? "Add regression" : name}</option>)}
      </select>
      <button type="button" onClick={zoom}>Fit view</button>
    </div>
    {fit.error && <span className={styles.rowError}>{fit.error}</span>}
    {fit.expression && <output>{fit.expression.replaceAll("^2","²").replaceAll("+"," + ").replaceAll("-", "−")}
      {fit.r !== undefined && <small>r = {Number(fit.r.toFixed(6))}</small>}
      {fit.r2 !== undefined && <small>R² = {Number(fit.r2.toFixed(6))}{["Power","Exponential","Logarithmic"].includes(model) ? " · Log mode" : ""}</small>}
    </output>}
    {model === "None" && <small>Paste two columns or type values. Try y{index}~mx{index}+b in a new expression.</small>}
  </div>;
}
