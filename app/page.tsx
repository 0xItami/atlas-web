import Link from "next/link";

import { loadDashboard } from "@/lib/atlas";

export const dynamic = "force-dynamic";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 });

function ServiceState({ available }: { available: boolean }) {
  return <span className={available ? "state online" : "state offline"}>{available ? "Live" : "Offline"}</span>;
}

function Empty({ children }: { children: React.ReactNode }) {
  return <div className="empty">{children}</div>;
}

export default async function Dashboard() {
  const { market, orders, positions, strategies } = await loadDashboard();
  const exposure = positions.data.reduce(
    (total, position) => total + Number(position.quantity) * Number(position.average_cost),
    0,
  );
  const realizedPnl = positions.data.reduce((total, position) => total + Number(position.realized_pnl), 0);

  return (
    <main>
      <header className="topbar">
        <div className="brand"><span className="mark">A</span><span>ATLAS</span><small>CONTROL PLANE</small></div>
        <nav aria-label="Primary"><a className="active" href="#overview">Overview</a><a href="#positions">Positions</a><a href="#activity">Activity</a></nav>
        <Link className="refresh" href="/">Refresh data</Link>
      </header>

      <section className="hero" id="overview">
        <div><p className="eyebrow">PAPER ENVIRONMENT · DEFAULT ACCOUNT</p><h1>Trading operations,<br /><em>without the noise.</em></h1></div>
        <div className="clock"><span>System snapshot</span><strong>{new Date().toISOString().slice(11, 19)} UTC</strong></div>
      </section>

      <section className="metrics" aria-label="Portfolio summary">
        <article><span>Gross exposure</span><strong>{money.format(exposure)}</strong><small>at average cost</small></article>
        <article><span>Realized P&amp;L</span><strong className={realizedPnl >= 0 ? "positive" : "negative"}>{money.format(realizedPnl)}</strong><small>after commissions</small></article>
        <article><span>Open positions</span><strong>{positions.data.length}</strong><small>paper-default</small></article>
        <article><span>Strategies</span><strong>{strategies.data.filter((strategy) => strategy.enabled).length}</strong><small>{strategies.data.length} configured</small></article>
      </section>

      <section className="service-strip" aria-label="Service health">
        <div><span>Market data</span><ServiceState available={market.available} /></div>
        <div><span>Execution</span><ServiceState available={orders.available} /></div>
        <div><span>Portfolio</span><ServiceState available={positions.available} /></div>
        <div><span>Strategy</span><ServiceState available={strategies.available} /></div>
      </section>

      <section className="grid">
        <article className="panel positions" id="positions">
          <div className="panel-title"><div><p className="eyebrow">BOOK</p><h2>Positions</h2></div><span>{positions.data.length} instruments</span></div>
          {positions.data.length === 0 ? <Empty>No fills yet. Submit an order to open the book.</Empty> : (
            <div className="table-wrap"><table><thead><tr><th>Symbol</th><th>Quantity</th><th>Average cost</th><th>Realized P&amp;L</th></tr></thead><tbody>
              {positions.data.map((position) => <tr key={position.symbol}><td><b>{position.symbol}</b></td><td>{number.format(Number(position.quantity))}</td><td>{money.format(Number(position.average_cost))}</td><td className={Number(position.realized_pnl) >= 0 ? "positive" : "negative"}>{money.format(Number(position.realized_pnl))}</td></tr>)}
            </tbody></table></div>
          )}
        </article>

        <article className="panel" id="activity">
          <div className="panel-title"><div><p className="eyebrow">EXECUTION</p><h2>Recent orders</h2></div><span>{orders.data.length} shown</span></div>
          {orders.data.length === 0 ? <Empty>The execution tape is quiet.</Empty> : <ul className="tape">
            {orders.data.map((order) => <li key={order.order_id}><div><b>{order.symbol}</b><span className={`side ${order.side}`}>{order.side}</span></div><div><strong>{number.format(Number(order.quantity))}</strong><span>{order.status.replaceAll("_", " ")}</span></div></li>)}
          </ul>}
        </article>

        <article className="panel market">
          <div className="panel-title"><div><p className="eyebrow">MARKET</p><h2>Latest prints</h2></div><ServiceState available={market.available} /></div>
          {market.data.length === 0 ? <Empty>Waiting for normalized market events.</Empty> : <ul className="prints">
            {market.data.map((event) => <li key={event.event_id}><b>{event.symbol}</b><span>{event.event_type}</span><strong>{event.price ? money.format(Number(event.price)) : `${event.bid_price} / ${event.ask_price}`}</strong><time>{new Date(event.occurred_at).toLocaleTimeString("en-US", { hour12: false, timeZone: "UTC" })}</time></li>)}
          </ul>}
        </article>

        <article className="panel strategies">
          <div className="panel-title"><div><p className="eyebrow">AUTOMATION</p><h2>Strategies</h2></div><span>crossover v1</span></div>
          {strategies.data.length === 0 ? <Empty>No strategies configured.</Empty> : <ul className="strategy-list">
            {strategies.data.map((strategy) => <li key={strategy.strategy_id}><div><b>{strategy.name}</b><span>{strategy.symbol} · {strategy.short_window}/{strategy.long_window} MA</span></div><span className={strategy.enabled ? "state online" : "state offline"}>{strategy.enabled ? "Enabled" : "Paused"}</span></li>)}
          </ul>}
        </article>
      </section>

      <footer><span>ATLAS / PAPER TRADING ONLY</span><span>EVENT-DRIVEN · REPLAY-SAFE · OBSERVABLE</span></footer>
    </main>
  );
}
