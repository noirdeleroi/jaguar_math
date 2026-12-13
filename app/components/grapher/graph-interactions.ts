import type { PlotPath, PlotPoint } from "./plot.worker";

export type CanvasPoint = { x: number; y: number };

function projection(point: CanvasPoint, start: CanvasPoint, end: CanvasPoint) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return start;
  const amount = Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared));
  return { x: start.x + amount * dx, y: start.y + amount * dy };
}

export function nearestOnGraph(paths: PlotPath[], point: CanvasPoint, maximumDistance = 12) {
  let nearest: { rowId: string; distance: number; screen: CanvasPoint } | null = null;
  for (const path of paths) {
    for (let index = 2; index < path.points.length; index += 2) {
      const screen = projection(
        point,
        { x: path.points[index - 2]!, y: path.points[index - 1]! },
        { x: path.points[index]!, y: path.points[index + 1]! },
      );
      const distance = Math.hypot(point.x - screen.x, point.y - screen.y);
      if (distance <= maximumDistance && (!nearest || distance < nearest.distance)) nearest = { rowId: path.rowId, distance, screen };
    }
  }
  return nearest;
}

export function nearestGraphRow(paths: PlotPath[], point: CanvasPoint, maximumDistance = 12) {
  return nearestOnGraph(paths, point, maximumDistance)?.rowId ?? null;
}

export function inspectionPointsForRow(points: PlotPoint[], rowId: string | null) {
  if (!rowId) return [];
  return points.filter((point) => point.kind !== "point" && point.rowIds.includes(rowId));
}
