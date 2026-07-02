import React from 'react';

interface CategoryFilterProps {
  category: string;
  setCategory: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ category, setCategory }) => {
  const categories = [
    { id: 'random', label: '🎲 Random' },
    { id: 'general', label: '😊 General' },
    { id: 'programming', label: '💻 Programming' },
    { id: 'knock-knock', label: '🚪 Knock Knock' },
    { id: 'spooky', label: '👻 Spooky' },
    { id: 'dark', label: '🌑 Dark' },
  ];

  return (
    <div className="mb-8">
      <label className="text-white font-semibold mb-3 block">Select Category:</label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`py-2 px-3 rounded-lg font-semibold transition ${
              category === cat.id
                ? 'bg-white text-purple-600 shadow-lg'
                : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
