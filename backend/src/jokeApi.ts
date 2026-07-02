import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// JokeAPI base URL
const JOKE_API_URL = 'https://v2.jokeapi.dev/joke';

// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Welcome to Joke Generator API' });
});

app.get('/api/jokes/random', async (req: Request, res: Response) => {
  try {
    const response = await axios.get(`${JOKE_API_URL}/Any`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch joke' });
  }
});

app.get('/api/jokes/:category', async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const validCategories = ['general', 'knock-knock', 'programming', 'spooky', 'dark', 'random'];
    
    const jokeCategory = category === 'random' ? 'Any' : category;
    
    if (!validCategories.includes(category) && category !== 'random') {
      return res.status(400).json({ error: 'Invalid category' });
    }

    const response = await axios.get(`${JOKE_API_URL}/${jokeCategory}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch joke' });
  }
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err: any, req: Request, res: Response) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🎭 Joke Generator API running on port ${PORT}`);
  console.log(`📝 API Documentation: http://localhost:${PORT}/api/jokes/random`);
});
