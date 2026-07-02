import React, { useState } from 'react';
import JokeCard from '../components/JokeCard';
import CategoryFilter from '../components/CategoryFilter';
import axios from 'axios';

interface Joke {
  id: number;
  type: string;
  setup?: string;
  delivery?: string;
  joke?: string;
  category: string;
}

const JokeGenerator: React.FC = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('random');
  const [error, setError] = useState('');

  const fetchJoke = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`http://localhost:5000/api/jokes/${category}`);
      setJoke(response.data);
    } catch (err) {
      setError('Failed to fetch joke. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-5xl font-bold text-white mb-2">😂 Joke Generator</h1>
          <p className="text-white text-lg opacity-90">Get a random laugh with one click!</p>
        </div>

        {/* Category Filter */}
        <CategoryFilter category={category} setCategory={setCategory} />

        {/* Joke Card */}
        {joke && <JokeCard joke={joke} />}

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Get Joke Button */}
        <div className="text-center">
          <button
            onClick={fetchJoke}
            disabled={loading}
            className="bg-white text-purple-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {loading ? '⏳ Loading...' : '🎲 Get Another Joke'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JokeGenerator;
