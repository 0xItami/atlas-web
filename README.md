# Atlas Web

Operational control plane for the Atlas paper-trading platform. The dashboard composes read models from market data, execution, portfolio, and strategy APIs without sharing their databases.

```bash
npm install
npm run dev
```

The app is server-rendered and degrades per service: one unavailable backend does not hide data from the others. Configure `MARKET_DATA_URL`, `EXECUTION_URL`, `PORTFOLIO_URL`, and `STRATEGY_URL` for non-local environments.
