# Enterprise Dashboards

A responsive React dashboard suite for monitoring enterprise energy cost, consumption, source mix, and operational KPIs. The project contains multiple dashboard views with interactive charts, filters, responsive layouts, and Tailwind CSS styling.

## Dashboard routes

| Route | Dashboard | What it includes |
| --- | --- | --- |
| `/` | Cost Management Overview | Cost KPIs, daily cost trends, monthly comparisons, daily summaries, and cost insights |
| `/cost-by-source` | Cost by Source | Source-level cost distribution, trend charts, tariff analysis, comparison tables, and insights |
| `/energy-kpi-dashboard` | Energy KPI Dashboard | Consumption versus target, cumulative energy, source and area breakdowns, achievement tracking, and energy KPIs |

## Features

- Interactive charts powered by the real [Recharts](https://recharts.org/) library.
- Tailwind CSS v4 utility-based styling through the Vite plugin.
- Responsive layouts for desktop and smaller screens.
- KPI cards for energy cost, consumption, demand, budget, efficiency, and emissions.
- Daily, weekly, monthly, MTD, and previous-period view selectors where applicable.
- Source and area breakdowns with tables, progress indicators, donut charts, bar charts, line charts, and area charts.
- Clean focus states for mouse and keyboard interactions.
- Desktop one-view layouts with overflow handling and mobile fallbacks.
- Export Report interaction feedback on the Energy KPI dashboard.

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) 7
- [Recharts](https://recharts.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- ESLint with React Hooks and React Refresh rules

## Getting started

### Prerequisites

- Node.js
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite, normally:

```text
http://localhost:5173
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
.
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── App.jsx                       # Cost Management Overview route
    ├── main.jsx                      # React entry point and route definitions
    ├── index.css                     # Tailwind CSS entry point and theme
    └── pages
        ├── CostBySource.jsx          # Cost by Source dashboard
        └── EnergyKpiDashboard.jsx    # Energy KPI dashboard
```

## Data and application notes

The dashboards currently use static reference data defined in the React components. Filters and selectors update the visualizations on the client side, while the Energy KPI Export Report control currently provides interaction feedback rather than generating a file.

To connect the dashboards to live enterprise data, replace the component-level datasets with an API or data service and keep the existing chart and presentation components as the visualization layer.

## Production build

Create and locally preview a production build with:

```bash
npm run build
npm run preview
```

When deploying a route-enabled build, configure the hosting provider to serve `index.html` as the fallback for client-side routes such as `/cost-by-source` and `/energy-kpi-dashboard`.
