import type { Position } from "./atlas";

/** Dashboard totals. Flat positions are history, not open risk, and shorts add to gross exposure. */
export function summarize(positions: Position[]) {
  const open = positions.filter((position) => Number(position.quantity) !== 0);
  return {
    open,
    grossExposure: open.reduce(
      (total, position) => total + Math.abs(Number(position.quantity)) * Number(position.average_cost),
      0,
    ),
    realizedPnl: positions.reduce((total, position) => total + Number(position.realized_pnl), 0),
  };
}
