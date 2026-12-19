import assert from "node:assert/strict";
import { test } from "node:test";

import { summarize } from "../lib/portfolio.ts";

const position = (symbol: string, quantity: string, averageCost: string, realizedPnl = "0") => ({
  account_id: "paper-default",
  symbol,
  quantity,
  average_cost: averageCost,
  realized_pnl: realizedPnl,
  updated_at: "2026-09-13T12:00:00Z",
});

test("long and short positions both add to gross exposure", () => {
  const { grossExposure } = summarize([position("AAPL", "2", "100"), position("MSFT", "-3", "50")]);
  assert.equal(grossExposure, 350);
});

test("a closed position keeps its realized P&L but is not open", () => {
  const { open, realizedPnl } = summarize([
    position("AAPL", "0E-8", "0E-8", "12.5"),
    position("MSFT", "1", "50", "-2.5"),
  ]);
  assert.deepEqual(open.map(({ symbol }) => symbol), ["MSFT"]);
  assert.equal(realizedPnl, 10);
});
