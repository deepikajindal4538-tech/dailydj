# DayTrace API Reference

Base URL: `http://localhost:5000/api`

## Health

### `GET /health`
Returns server status and uptime.

## Activities

### `GET /activities`
List tracked activities.
- Query params: `date` (`YYYY-MM-DD`), `category`, `limit`

### `POST /activities`
Record a new activity entry (used by the client and browser extension).
```json
{
  "title": "Deep Work - API Design",
  "url": "https://example.com/docs",
  "category": "work",
  "durationSeconds": 1800,
  "startedAt": "2026-12-30T09:00:00.000Z"
}
```

### `DELETE /activities/:id`
Delete a tracked activity by ID.

## Routines

### `GET /routines`
List all user routines.

### `POST /routines`
Create a new routine.
```json
{
  "name": "Morning Focus",
  "schedule": "08:30",
  "days": ["mon", "tue", "wed", "thu", "fri"],
  "targetMinutes": 90
}
```

### `PATCH /routines/:id`
Update a routine or toggle completion.

### `DELETE /routines/:id`
Remove a routine.

## Analytics

### `GET /analytics/summary`
Returns daily/weekly totals, category breakdown, and focus score.
- Query params: `range` (`day` | `week` | `month`)

## Insights

### `GET /insights/daily`
Returns AI-generated observations and recommendations for the given date.
- Query params: `date` (`YYYY-MM-DD`)
