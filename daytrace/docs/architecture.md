# DayTrace Architecture

## Overview

DayTrace consists of three main components backed by MongoDB:

```text
[Browser Extension] ──POST /api/activities──▶ [Express Server] ──▶ [MongoDB]
                                                     ▲
[React Client (Vite)] ────REST /api/*────────────────┘
```

## Components

### 1. Client (`client/`)
- Built with React and Vite.
- Uses React Router for navigation across `Dashboard`, `Timeline`, `Routines`, `Analytics`, `Insights`, and `Settings`.
- Shares authentication state via `AuthContext` and fetches API data via `services/api.js` and custom hooks (`hooks/useActivities.js`).

### 2. Server (`server/`)
- **Config (`config/`)**: Environment loading and MongoDB connection setup.
- **Models (`models/`)**: Mongoose schemas for `User`, `Activity`, and `Routine`.
- **Routes & Controllers (`routes/`, `controllers/`)**: HTTP layer mapping REST endpoints to domain services.
- **Services (`services/`)**:
  - `activityService.js`: Activity ingestion, querying, and categorization.
  - `analyticsService.js`: Daily/weekly aggregations and focus metrics.
  - `aiService.js`: Generates actionable insights and daily summaries.
- **Middleware (`middleware/`)**: JWT authentication and centralized error handling.
- **Jobs (`jobs/`)**: Scheduled background tasks (e.g., `dailySummaryJob.js`).

### 3. Extension (`extension/`)
- Manifest V3 browser extension.
- `background.js`: Service worker coordinating active tab changes and batch syncing to the API.
- `tracker.js`: Content script measuring page focus and idle heartbeats.
- `popup/`: Quick UI to toggle tracking and view current session status.
