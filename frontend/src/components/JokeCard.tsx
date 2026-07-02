import React from 'react';

interface Joke {
  id: number;
  type: string;
  setup?: string;
  delivery?: string;
  joke?: string;
  category: string;
}

interface JokeCardProps {
  joke: Joke;
}

const JokeCard: React.FC<JokeCardProps> = ({ joke }) => {
  const [showPunchline, setShowPunchline] = React.useState(false);

  const handleReveal = () => {
    setShowPunchline(true);
  };

  return (
    <div className="bg-white rounded-lg shadow-2xl p-8 mb-8 animate-fadeIn">
      {/* Category Badge */}
      <div className="mb-4">
        <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full">
          {joke.category}
        </span>
      </div>

      {/* Joke Content */}
      {joke.type === 'twopart' ? (
        <div>
          <p className="text-2xl font-bold text-gray-800 mb-4">{joke.setup}</p>
          {showPunchline ? (
            <p className="text-xl text-gray-600 font-semibold text-purple-600 animate-slideIn">
              {joke.delivery}
            </p>
          ) : (
            <button
              onClick={handleReveal}
              className="bg-purple-600 text-white font-bold py-2 px-4 rounded hover:bg-purple-700 transition"
            >
              Reveal Punchline 😄
            </button>
          )}
        </div>
      ) : (
        <p className="text-2xl font-bold text-gray-800">{joke.joke}</p>
      )}

      {/* Joke ID */}
      <p className="text-xs text-gray-400 mt-6">ID: {joke.id}</p>
    </div>
  );
};

export default JokeCard;
