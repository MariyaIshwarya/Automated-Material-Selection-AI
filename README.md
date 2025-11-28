# Automated Material Selection

Automated Material Selection system for industrial engineering applications with AI-powered material property prediction.

## 🏗️ Project Structure

```
industrial-materials-database/
├── frontend/                    # React + TypeScript frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── lib/               # Utilities and API clients
│   │   ├── routes/            # TanStack Router routes
│   │   └── types/             # TypeScript type definitions
│   ├── package.json
│   └── ... (frontend config files)
├── backend/                     # Node.js + Express backend
│   ├── src/
│   │   ├── db/                # Database connection
│   │   ├── models/            # AI models and data models
│   │   ├── routes/            # API routes
│   │   └── server.js          # Express server
│   ├── package.json
│   └── README.md
└── package.json                # Root monorepo configuration
```

## 🚀 Quick Start

### Option 1: Run Everything (Recommended)
```bash
# Install all dependencies
npm run install:all

# Start both frontend and backend
npm run dev
```

### Option 2: Run Individually
```bash
# Frontend only (http://localhost:3000)
npm run dev:frontend

# Backend only (http://localhost:5000)
npm run dev:backend
```

## 🛠️ Development

### Frontend (React + TypeScript)
- **Framework**: React 19 + TypeScript
- **Routing**: TanStack Router
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: TanStack Query
- **Build**: Vite

### Backend (Node.js + Express)
- **Runtime**: Node.js + Express
- **AI**: TensorFlow.js for material property prediction
- **Database**: SQLite (development)
- **API**: RESTful endpoints

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both frontend and backend |
| `npm run dev:frontend` | Start frontend only |
| `npm run dev:backend` | Start backend only |
| `npm run build` | Build both applications |
| `npm run install:all` | Install all dependencies |

## 🔧 Configuration

### Environment Variables
Create `.env` files in both frontend and backend directories:

**Frontend (.env):**
```
VITE_API_URL=http://localhost:5000
```

**Backend (.env):**
```
PORT=5000
NODE_ENV=development
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy
- **Frontend**: Deploy `frontend/dist` to static hosting (Vercel, Netlify)
- **Backend**: Deploy to Node.js hosting (Railway, Render, AWS)

## 📚 Features

- **Material Database**: Full CRUD operations
- **AI Predictions**: Material property prediction using neural networks
- **Sample Data**: Pre-configured engineering materials
- **Responsive UI**: Modern React interface
- **Type Safety**: Full TypeScript implementation
- **Real-time**: Live updates between frontend and backend

---

**Note**: This is a demonstration application. Validate material data for actual engineering use.
