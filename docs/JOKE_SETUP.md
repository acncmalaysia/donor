# Joke Generator Setup Guide

## Prerequisites
- Node.js 16+
- npm or yarn

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

#### Start Backend
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

#### Test Backend
```bash
curl http://localhost:5000/api/jokes/random
curl http://localhost:5000/api/jokes/programming
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

#### Start Frontend
```bash
npm start
```

Frontend will open at `http://localhost:3000`

## API Endpoints

### Get Random Joke
```
GET http://localhost:5000/api/jokes/random
```

### Get Joke by Category
```
GET http://localhost:5000/api/jokes/general
GET http://localhost:5000/api/jokes/programming
GET http://localhost:5000/api/jokes/knock-knock
GET http://localhost:5000/api/jokes/spooky
GET http://localhost:5000/api/jokes/dark
```

## Features

✅ Random joke generation  
✅ Multiple categories  
✅ One-click refresh  
✅ Beautiful UI with Tailwind CSS  
✅ TypeScript for type safety  
✅ Error handling  
✅ Responsive design  

## Troubleshooting

### Backend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Port already in use
```bash
# Change port in .env
PORT=5001
```

### CORS errors
- Make sure backend is running on port 5000
- Frontend is configured to use `http://localhost:5000/api`

## Files Structure

```
feature/joke-generator/
├── frontend/
│   └── src/
│       ├── pages/
│       │   └── JokeGenerator.tsx
│       ├── components/
│       │   ├── JokeCard.tsx
│       │   └── CategoryFilter.tsx
│       ├── App.tsx
│       └── index.tsx
├── backend/
│   └── src/
│       └── jokeApi.ts
└── docs/
    ├── JOKE_API.md
    └── JOKE_SETUP.md
```

## Next Steps

1. Start the backend: `cd backend && npm run dev`
2. Start the frontend: `cd frontend && npm start`
3. Open `http://localhost:3000` in your browser
4. Click "Get Another Joke" to see it in action!

## Enjoy! 😂
