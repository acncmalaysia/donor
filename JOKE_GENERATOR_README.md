# Joke Generator

A fun web application that generates random jokes using an external API.

## Features

- 🎭 Random joke generation
- 😂 Multiple joke categories
- 🔄 One-click refresh
- 📱 Responsive design
- ⚡ Fast loading
- 🎨 Beautiful UI

## Tech Stack

### Frontend
- React 18+
- TypeScript
- Tailwind CSS
- Axios for API calls

### Backend
- Node.js with Express
- TypeScript
- Joke API integration (JokeAPI)

## Project Structure

```
joker-generator/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── index.ts
│   └── package.json
└── docs/
    └── API.md
```

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/acncmalaysia/donor.git
cd donor
git checkout feature/joke-generator
```

2. Backend Setup
```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`

3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

## API Endpoints

### Get Random Joke
- **GET** `/api/jokes/random`
- Response:
  ```json
  {
    "type": "single",
    "setup": "Why did the developer...",
    "punchline": "Because...",
    "id": 123
  }
  ```

### Get Joke by Category
- **GET** `/api/jokes/category/:category`
- Categories: `general`, `knock-knock`, `programming`, `spooky`, `dark`

## How It Works

1. **Frontend** - Users click the "Get Joke" button
2. **Backend** - Receives request and fetches from JokeAPI
3. **JokeAPI** - External service provides random jokes
4. **Response** - Joke is displayed with animations

## External API Used

[JokeAPI](https://jokeapi.dev/) - Free joke API with multiple categories

## Contributing

Feel free to fork and submit pull requests!

## License

MIT License
