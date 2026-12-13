"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { clampViewport, niceStep, type NamedFunctions, type GraphViewport } from "./engine";
import { inspectionPointsForRow, nearestGraphRow, nearestOnGraph } from "./graph-interactions";
import type { PlotRequest, PlotResponse, PlotRowInput } from "./plot.worker";
import styles from "./grapher.module.css";

type Props = {
  rows: PlotRowInput[];
  functions: NamedFunctions;
  degrees: boolean;
  square: boolean;
  onSquareChange: (square: boolean) => void;
  constants: Record<string, number>;
  viewport: GraphViewport;
  selectedRowId: string | null;
  onRowSelect: (rowId: string | null) => void;
  onViewportChange: (viewport: GraphViewport) => void;
  onErrors: (errors: Record<string, string>) => void;
};

type ScreenPoint = { x: number; y: number };

function toMath(point: ScreenPoint, width: number, height: number, viewport: GraphViewport) {
  return {
    x: viewport.xMin + (point.x / width) * (viewport.xMax - viewport.xMin),
    y: viewport.yMax - (point.y / height) * (viewport.yMax - viewport.yMin),
  };
}

function toScreen(point: ScreenPoint, width: number, height: number, viewport: GraphViewport) {
  return {
    x: ((point.x - viewport.xMin) / (viewport.xMax - viewport.xMin)) * width,
    y: ((viewport.yMax - point.y) / (viewport.yMax - viewport.yMin)) * height,
  };
}

function format(value: number) {
  if (Math.abs(value) < 1e-10) return "0";
  if (Math.abs(value) >= 10_000 || Math.abs(value) < 0.001) return value.toExponential(2);
  return Number(value.toPrecision(5)).toString();
}

function drawGrid(context: CanvasRenderingContext2D, width: number, height: number, viewport: GraphViewport, grid: boolean, axes: boolean) {
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  const xStep = niceStep(viewport.xMax - viewport.xMin, width / 62);
  const yStep = niceStep(viewport.yMax - viewport.yMin, height / 62);
  const xStart = Math.ceil(viewport.xMin / xStep) * xStep;
  const yStart = Math.ceil(viewport.yMin / yStep) * yStep;
  if (grid) {
    context.lineWidth = 1;
    for (const divisions of [5, 1]) {
      context.strokeStyle = divisions === 1 ? "#c6cbd1" : "#edf0f3";
      context.beginPath();
      for (let x = xStart - xStep; x < viewport.xMax; x += xStep / divisions) {
        const pos = Math.round(toScreen({ x, y: 0 }, width, height, viewport).x) + 0.5;
        context.moveTo(pos, 0);
        context.lineTo(pos, height);
      }
      for (let y = yStart - yStep; y < viewport.yMax; y += yStep / divisions) {
        const pos = Math.round(toScreen({ x: 0, y }, width, height, viewport).y) + 0.5;
        context.moveTo(0, pos);
        context.lineTo(width, pos);
      }
      context.stroke();
    }
  }
  if (!axes) return;
  const origin = toScreen({ x: 0, y: 0 }, width, height, viewport);
  context.strokeStyle = "#303743";
  context.lineWidth = 1.25;
  context.beginPath();
  if (origin.x >= 0 && origin.x <= width) { context.moveTo(origin.x, 0); context.lineTo(origin.x, height); }
  if (origin.y >= 0 && origin.y <= height) { context.moveTo(0, origin.y); context.lineTo(width, origin.y); }
  context.stroke();

  context.fillStyle = "#303743";
  context.font = "13px ui-sans-serif, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "top";
  const xLabelY = Math.min(height - 16, Math.max(4, origin.y + 5));
  for (let x = xStart; x <= viewport.xMax + xStep / 2; x += xStep) {
    if (Math.abs(x) < xStep / 100) continue;
    const screen = toScreen({ x, y: 0 }, width, height, viewport);
    if (screen.x > 20 && screen.x < width - 20) context.fillText(format(x), screen.x, xLabelY);
  }
  context.textAlign = "right";
  context.textBaseline = "middle";
  const yLabelX = Math.min(width - 5, Math.max(38, origin.x - 7));
  for (let y = yStart; y <= viewport.yMax + yStep / 2; y += yStep) {
    if (Math.abs(y) < yStep / 100) continue;
    const screen = toScreen({ x: 0, y }, width, height, viewport);
    if (screen.y > 12 && screen.y < height - 12) context.fillText(format(y), yLabelX, screen.y);
  }
}

export default function GraphCanvas({ rows, constants, functions, degrees, square, onSquareChange, viewport, selectedRowId, onRowSelect, onViewportChange, onErrors }: Props) {
  const shellRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const requestRef = useRef(0);
  const pending = useRef<PlotRequest | null>(null);
  const busy = useRef(false);
  const dragRef = useRef<{ start: ScreenPoint; viewport: GraphViewport; moved: boolean } | null>(null);
  const pointers = useRef(new Map<number, ScreenPoint>());
  const [grid, setGrid] = useState(true);
  const [axes, setAxes] = useState(true);
  const [settings, setSettings] = useState(false);
  const [boundsError, setBoundsError] = useState("");
  const [pinned, setPinned] = useState<PlotResponse["points"][number] | null>(null);
  const [size, setSize] = useState({ width: 640, height: 480 });
  const [result, setResult] = useState<PlotResponse>({ requestId: 0, paths: [], fills: [], points: [], errors: {} });
  const [cursor, setCursor] = useState<ScreenPoint | null>(null);

  useEffect(() => {
    const node = shellRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width && height) setSize({ width: Math.round(width), height: Math.round(height) });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!square || size.width <= 0 || size.height <= 0) return;
    const xRange = viewport.xMax - viewport.xMin;
    const yRange = viewport.yMax - viewport.yMin;
    const squareScaleYRange = xRange * (size.height / size.width);
    if (Math.abs(squareScaleYRange - yRange) / Math.max(yRange, 0.0001) < 0.01) return;
    const center = (viewport.yMin + viewport.yMax) / 2;
    onViewportChange({ ...viewport, yMin: center - squareScaleYRange / 2, yMax: center + squareScaleYRange / 2 });
  }, [square, onViewportChange, size.height, size.width, viewport]);

  useEffect(() => {
    const worker = new Worker(new URL("./plot.worker.ts", import.meta.url));
    workerRef.current = worker;
    busy.current = false;
    pending.current = null;
    worker.onmessage = (event: MessageEvent<PlotResponse>) => {
      // While a plot is in flight, keep only the newest pan, zoom or edit.
      if (pending.current) {
        worker.postMessage(pending.current);
        pending.current = null;
        return;
      }
      busy.current = false;
      if (event.data.requestId !== requestRef.current) return;
      setResult(event.data);
      onErrors(event.data.errors);
    };
    return () => { worker.terminate(); workerRef.current = null; };
  }, [onErrors]);

  useEffect(() => {
    if (!workerRef.current || size.width < 1 || size.height < 1) return;
    requestRef.current += 1;
    const request: PlotRequest = { requestId: requestRef.current, width: size.width, height: size.height, viewport, rows, constants, functions, degrees };
    if (busy.current) pending.current = request;
    else {
      busy.current = true;
      workerRef.current.postMessage(request);
    }
  }, [constants, rows, size, viewport, functions, degrees]);

  const inspectionPoints = useMemo(() => inspectionPointsForRow(result.points, selectedRowId), [result.points, selectedRowId]);
  const visiblePoints = useMemo(() => [...result.points.filter((point) => point.kind === "point"), ...inspectionPoints], [inspectionPoints, result.points]);

  const pin = pinned && visiblePoints.find(p => p.rowId === pinned.rowId && p.kind === pinned.kind && Math.hypot(p.x-pinned.x,p.y-pinned.y) < 1e-5);
  const nearestPoint = useMemo(() => {
    if (!cursor) return null;
    let nearest: { point: PlotResponse["points"][number]; distance: number; screen: ScreenPoint } | null = null;
    for (const point of visiblePoints) {
      const screen = toScreen(point, size.width, size.height, viewport);
      const distance = Math.hypot(screen.x - cursor.x, screen.y - cursor.y);
      if (distance <= 18 && (!nearest || distance < nearest.distance)) nearest = { point, distance, screen };
    }
    return nearest;
  }, [cursor, size, viewport, visiblePoints]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(size.width * ratio);
    canvas.height = Math.round(size.height * ratio);
    canvas.style.width = `${size.width}px`;
    canvas.style.height = `${size.height}px`;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawGrid(context, size.width, size.height, viewport, grid, axes);

    for (const fill of result.fills) {
      context.save();
      context.globalAlpha = 0.12;
      context.fillStyle = fill.color;
      for (let index = 0; index < fill.rectangles.length; index += 4) {
        context.fillRect(fill.rectangles[index]!, fill.rectangles[index + 1]!, fill.rectangles[index + 2]!, fill.rectangles[index + 3]!);
      }
      context.restore();
    }
    for (const path of result.paths) {
      context.setLineDash(path.dashed ? [8, 6] : []);
      if (path.rowId === selectedRowId) {
        context.beginPath();
        for (let index = 0; index < path.points.length; index += 2) {
          const x = path.points[index]!;
          const y = path.points[index + 1]!;
          if (index === 0) context.moveTo(x, y); else context.lineTo(x, y);
        }
        context.globalAlpha = 0.2;
        context.strokeStyle = path.color;
        context.lineWidth = 8;
        context.lineJoin = "round";
        context.lineCap = "round";
        context.stroke();
        context.globalAlpha = 1;
      }
      context.beginPath();
      for (let index = 0; index < path.points.length; index += 2) {
        const x = path.points[index]!;
        const y = path.points[index + 1]!;
        if (index === 0) context.moveTo(x, y); else context.lineTo(x, y);
      }
      context.strokeStyle = path.color;
      context.lineWidth = 2.4;
      context.lineJoin = "round";
      context.lineCap = "round";
      context.stroke();
    }
    context.setLineDash([]);
    for (const point of visiblePoints) {
      const screen = toScreen(point, size.width, size.height, viewport);
      if (screen.x < -8 || screen.x > size.width + 8 || screen.y < -8 || screen.y > size.height + 8) continue;
      context.beginPath();
      context.arc(screen.x, screen.y, point.kind === "point" ? 5.5 : 4, 0, Math.PI * 2);
      context.fillStyle = point.color;
      context.fill();
      context.strokeStyle = "white";
      context.lineWidth = 1.8;
      context.stroke();
    }
  }, [axes, grid, result, selectedRowId, size, viewport, visiblePoints]);

  const zoom = useCallback((factor: number, center = { x: size.width / 2, y: size.height / 2 }) => {
    const math = toMath(center, size.width, size.height, viewport);
    onViewportChange(clampViewport({
      xMin: math.x + (viewport.xMin - math.x) * factor,
      xMax: math.x + (viewport.xMax - math.x) * factor,
      yMin: math.y + (viewport.yMin - math.y) * factor,
      yMax: math.y + (viewport.yMax - math.y) * factor,
    }));
  }, [onViewportChange, size, viewport]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const bounds = canvas.getBoundingClientRect();
      zoom(event.deltaY > 0 ? 1.14 : 0.88, { x: event.clientX - bounds.left, y: event.clientY - bounds.top });
    };
    canvas.addEventListener("wheel", wheel, { passive: false });
    return () => canvas.removeEventListener("wheel", wheel);
  }, [zoom]);

  const cursorMath = cursor ? toMath(cursor, size.width, size.height, viewport) : null;
  const trace = cursor && selectedRowId && !nearestPoint && !pin && nearestOnGraph(result.paths, cursor);
  const target = nearestPoint?.point ?? pin ?? (trace && trace.rowId === selectedRowId
    ? { ...toMath(trace.screen, size.width, size.height, viewport), kind: "trace" as const } : null);
  const screen = target && toScreen(target, size.width, size.height, viewport);
  const reset = () => {
    onSquareChange(true);
    onViewportChange({ xMin: -10, xMax: 10, yMin: -10, yMax: 10 });
  };

  return <div className={styles.canvasShell} ref={shellRef}>
    <canvas
      aria-label="Interactive coordinate plane. Click a graph to show its intersections and intercepts. Drag to pan and use the controls to zoom."
      className={styles.canvas}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        setSettings(false);
        setPinned(null);
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        dragRef.current = { start: { x: event.clientX, y: event.clientY }, viewport, moved: false };
      }}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setCursor({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
        const drag = dragRef.current;
        const previous = pointers.current.get(event.pointerId);
        if (!drag || !previous) return;
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
        if (other) {
          drag.moved = true;
          const before = Math.hypot(previous.x - other.x, previous.y - other.y);
          const after = Math.hypot(event.clientX - other.x, event.clientY - other.y);
          if (before > 5 && after > 5) zoom(before / after, {
            x: (other.x + event.clientX) / 2 - bounds.left, y: (other.y + event.clientY) / 2 - bounds.top,
          });
          return;
        }
        const dx = event.clientX - drag.start.x;
        const dy = event.clientY - drag.start.y;
        if (!drag.moved && Math.hypot(dx, dy) <= 4) return;
        drag.moved = true;
        const xShift = -(dx / size.width) * (drag.viewport.xMax - drag.viewport.xMin);
        const yShift = (dy / size.height) * (drag.viewport.yMax - drag.viewport.yMin);
        onViewportChange({ xMin: drag.viewport.xMin + xShift, xMax: drag.viewport.xMax + xShift, yMin: drag.viewport.yMin + yShift, yMax: drag.viewport.yMax + yShift });
      }}
      onPointerLeave={() => { if (!dragRef.current) setCursor(null); }}
      onPointerCancel={() => { pointers.current.clear(); dragRef.current = null; }}
      onPointerUp={(event) => {
        pointers.current.delete(event.pointerId);
        event.currentTarget.releasePointerCapture(event.pointerId);
        const drag = dragRef.current;
        dragRef.current = null;
        if (!drag || drag.moved) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
        setCursor(point);
        const hit = result.points.find(p => {
          const pos = toScreen(p, size.width, size.height, viewport);
          return Math.hypot(pos.x - point.x, pos.y - point.y) < 12;
        });
        setPinned(hit ?? null);
        onRowSelect(hit?.rowIds[0] ?? nearestGraphRow(result.paths, point));
      }}
      ref={canvasRef}
      role="img"
    />
    <div aria-label="Graph view controls" className={styles.graphControls}>
      <button aria-label="Graph settings" aria-expanded={settings} onClick={() => { setSettings(!settings); setBoundsError(""); }} type="button">
        <svg viewBox="0 0 24 24" width="21" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h5m5 0h8M3 17h9m5 0h4"/><circle cx="10" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/></svg>
      </button>
      <button aria-label="Zoom in" onClick={() => zoom(0.75)} type="button">+</button>
      <button aria-label="Zoom out" onClick={() => zoom(4/3)} type="button">−</button>
      <button aria-label="Reset graph view" onClick={reset} type="button">
        <svg viewBox="0 0 24 24" width="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="m2 11 10-9 10 9M5 9v12h5v-7h4v7h5V9"/></svg>
      </button>
    </div>
    {settings && <div className={styles.settings} onKeyDown={e => {
      if (e.key === "Escape") { e.stopPropagation(); setSettings(false); }
      if (e.key === "Enter") { e.preventDefault(); e.currentTarget.querySelector("button")?.click(); }
    }}>
      <strong>Graph settings</strong>
      <div><label><input type="checkbox" checked={grid} onChange={() => setGrid(!grid)} /> Grid</label>
      <label><input type="checkbox" checked={axes} onChange={() => setAxes(!axes)} /> Axes</label></div>
      {(["x", "y"] as const).map(axis => <div key={axis}>
        <input aria-label={axis+" minimum"} defaultValue={Number(viewport[`${axis}Min`].toPrecision(8))} type="number" step="any" />
        ≤ {axis} ≤
        <input aria-label={axis+" maximum"} defaultValue={Number(viewport[`${axis}Max`].toPrecision(8))} type="number" step="any" />
      </div>)}
      {boundsError && <span role="alert">{boundsError}</span>}
      <button type="button" onClick={e => {
        const [xMin, xMax, yMin, yMax] = Array.from(e.currentTarget.parentElement!.querySelectorAll("input[type=number]"), n => (n as HTMLInputElement).valueAsNumber);
        const valid = (a: number, b: number) => b-a >= 0.0001 && b-a <= 1e6 && Math.max(Math.abs(a), Math.abs(b)) <= 1e9;
        if (!valid(xMin, xMax) || !valid(yMin, yMax)) return setBoundsError("Check the bounds. Use a range of 0.0001 to 1,000,000.");
        onSquareChange(false);
        onViewportChange({ xMin, xMax, yMin, yMax });
        setSettings(false);
      }}>Apply bounds</button>
      <button type="button" onClick={() => { onSquareChange(true); setSettings(false); }}>Square axes</button>
    </div>}
    {target && screen && screen.x >= 0 && screen.x <= size.width && screen.y >= 0 && screen.y <= size.height &&
      <output className={styles.bubble} style={{ left: Math.max(83, Math.min(size.width - 83, screen.x)), top: screen.y < 58 ? screen.y + 36 : screen.y - 36 }}>
        <small>{{ root: "x-intercept", intercept: "y-intercept", minimum: "Minimum", maximum: "Maximum", intersection: "Intersection", point: "Point", trace: "Trace" }[target.kind]}</small>
        ({format(target.x)}, {format(target.y)})
      </output>}
    {cursorMath && <output className={styles.coordinates}>x {format(cursorMath.x)}   y {format(cursorMath.y)}</output>}
    {!selectedRowId && !cursor && <div className={styles.canvasHint}>Select a curve, then a point to see its coordinates</div>}
  </div>;
}
