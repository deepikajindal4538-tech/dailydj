# DayTrace

DayTrace is a personal activity tracking, routine management, and AI-assisted daily insights platform. It combines a browser extension for automatic activity capture, a Node.js/Express API with MongoDB persistence, and a React dashboard for visualizing timelines, routines, analytics, and insights.

## Project Structure

```text
daytrace/
├── client/      # React (Vite) web application
├── server/      # Express API, services, models, and scheduled jobs
├── extension/   # Browser extension (Manifest V3) for tab/activity tracking
├── docs/        # Architecture and API documentation
├── README.md
└── docker-compose.yml
```

## Quick Start

### With Docker Compose

```bash
docker compose up --build
```

- Client: `http://localhost:5173`
- Server: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017/daytrace`

### Local Development

**Server**

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

**Client**

```bash
cd client
npm install
npm run dev
```

**Browser Extension**

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `daytrace/extension` directory.

## Documentation

- [Architecture Overview](docs/architecture.md)
- [API Reference](docs/api.md)
