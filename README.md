# Atlas Web

[![CI](https://github.com/0xItami/atlas-web/actions/workflows/ci.yml/badge.svg)](https://github.com/0xItami/atlas-web/actions/workflows/ci.yml)

The dashboard of [Atlas](https://github.com/0xItami/atlas), an event-driven paper-trading platform. It shows positions, gross exposure, realized P&L, recent orders, live prices, strategies, and the health of each service. It reads the four service APIs and never touches their databases.

The dashboard is read-only. Orders and strategies are created through the service APIs.

```bash
npm install
npm run dev
```

The app is server-rendered and degrades per service: one unavailable backend does not hide data from the others. Configure `MARKET_DATA_URL`, `EXECUTION_URL`, `PORTFOLIO_URL`, and `STRATEGY_URL` for non-local environments.
