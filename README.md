# Metal Market Dashboard

A production-ready MERN stack application for tracking precious and industrial metal prices with a premium, minimal dashboard UI.

## Features

- **8 Metal Prices** — Gold, Silver, Platinum, Copper, Nickel, Lead, Aluminium, Zinc
- **Smart Caching** — External API called only once every 8 hours via node-cron
- **MongoDB Storage** — Latest prices + full price history
- **Premium UI** — Clean, spacious design inspired by Stripe, Linear, and Vercel
- **Dark Mode** — Toggle between light and dark themes
- **Interactive Charts** — Recharts line charts with animated period transitions
- **Search & Filter** — Search metals, filter by category, sort by price/gain
- **CSV Export** — Export price history as CSV
- **Responsive** — Desktop, tablet, and mobile layouts

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 19, Vite, TailwindCSS, React Router, TanStack Query, Recharts, Framer Motion |
| Backend | Node.js, Express, MongoDB, Mongoose, node-cron, Axios |

## Project Structure

```
metal rate/
├── backend/
│   ├── config/          # Database & env config
│   ├── controllers/     # Route controllers
│   ├── cron/            # Scheduled price sync
│   ├── middlewares/     # Error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Helpers & constants
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route pages
│   │   ├── layouts/     # App layouts
│   │   ├── hooks/       # Custom React hooks
│   │   ├── services/    # Axios API client
│   │   ├── utils/       # Formatters & helpers
│   │   └── context/     # Theme context
│   └── ...
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally (or MongoDB Atlas connection string)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The server starts on `http://localhost:5050`. On first launch, it automatically fetches metal prices if the database is empty.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/dashboard` | Latest prices, summary, update times |
| GET | `/api/metals/:symbol` | Single metal details with stats |
| GET | `/api/history/:symbol?period=7d` | Historical data (7d, 30d, 90d, 1y) |
| GET | `/api/health` | Health check |

## Environment Variables

### Backend (`.env`)

```
PORT=5050
MONGODB_URI=mongodb://localhost:27017/metal-market
METALS_API_KEY=your_api_key
METALS_API_URL=https://api.metals.dev/v1/latest
CURRENCY=AUD
UNIT=g
CRON_SCHEDULE=0 */8 * * *
```

## Architecture

```
User Browser → React Frontend → Express Backend → MongoDB
                                      ↓ (every 8 hours)
                                 Metals.dev API
```

The frontend **never** calls the external API directly. All data is served from MongoDB, which is updated by a cron job every 8 hours. This ensures the ~100 requests/month API limit is never exceeded regardless of traffic.

## License

ISC
