export type Position = {
  account_id: string;
  symbol: string;
  quantity: string;
  average_cost: string;
  realized_pnl: string;
  updated_at: string;
};

export type Order = {
  order_id: string;
  symbol: string;
  side: "buy" | "sell";
  quantity: string;
  status: string;
  average_fill_price: string | null;
  created_at: string;
};

export type MarketEvent = {
  event_id: string;
  symbol: string;
  event_type: "trade" | "quote";
  price: string | null;
  bid_price: string | null;
  ask_price: string | null;
  occurred_at: string;
};

export type Strategy = {
  strategy_id: string;
  name: string;
  symbol: string;
  short_window: number;
  long_window: number;
  enabled: boolean;
};

type ServiceResult<T> = { data: T; available: boolean };

async function fromService<T>(url: string, fallback: T): Promise<ServiceResult<T>> {
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(2500) });
    if (!response.ok) return { data: fallback, available: false };
    return { data: (await response.json()) as T, available: true };
  } catch {
    return { data: fallback, available: false };
  }
}

export async function loadDashboard() {
  const marketUrl = process.env.MARKET_DATA_URL ?? "http://localhost:8011";
  const executionUrl = process.env.EXECUTION_URL ?? "http://localhost:8002";
  const portfolioUrl = process.env.PORTFOLIO_URL ?? "http://localhost:8003";
  const strategyUrl = process.env.STRATEGY_URL ?? "http://localhost:8004";

  const [market, orders, positions, strategies] = await Promise.all([
    fromService<MarketEvent[]>(`${marketUrl}/v1/market-data/events?limit=8`, []),
    fromService<Order[]>(`${executionUrl}/v1/accounts/paper-default/orders?limit=8`, []),
    fromService<Position[]>(`${portfolioUrl}/v1/accounts/paper-default/positions`, []),
    fromService<Strategy[]>(`${strategyUrl}/v1/strategies`, []),
  ]);

  return { market, orders, positions, strategies };
}
