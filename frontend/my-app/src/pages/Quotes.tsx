import { useState, useEffect } from 'react';
import { api } from '../services/api';

const quotes: Record<string, string[]> = {
  happy: [
    "Happiness is not by chance, but by choice. - Jim Rohn",
    "The purpose of our lives is to be happy. - Dalai Lama",
    "Happiness is when what you think, what you say, and what you do are in harmony. - Mahatma Gandhi"
  ],
  sad: [
    "Every storm runs out of rain. - Maya Angelou",
    "The sun will rise and we will try again. - Twenty One Pilots",
    "Tough times never last, but tough people do. - Robert H. Schuller"
  ],
  anxious: [
    "You are braver than you believe, stronger than you seem. - A.A. Milne",
    "Anxiety does not empty tomorrow of its sorrows, but only empties today of its strength. - Charles Spurgeon",
    "Nothing can bring you peace but yourself. - Ralph Waldo Emerson"
  ],
  calm: [
    "Peace comes from within. Do not seek it without. - Buddha",
    "In the midst of movement and chaos, keep stillness inside of you. - Deepak Chopra",
    "Calmness is the cradle of power. - Josiah Gilbert Holland"
  ],
  thoughtful: [
    "The unexamined life is not worth living. - Socrates",
    "We cannot solve our problems with the same thinking we used when we created them. - Albert Einstein",
    "Knowing yourself is the beginning of all wisdom. - Aristotle"
  ],
  frustrated: [
    "Frustration is the first step towards improvement. - Tony Robbins",
    "The gem cannot be polished without friction. - Chinese Proverb",
    "Every adversity carries with it the seed of an equal or greater benefit. - Napoleon Hill"
  ]
};

export const Quotes = () => {
  const [quote, setQuote] = useState('');
  const [category, setCategory] = useState('thoughtful');

  useEffect(() => {
    const thoughts = api.getThoughts();
    if (thoughts.length > 0) {
      const lastMood = thoughts[0].mood.toLowerCase();
      const moodKey = Object.keys(quotes).find(k => lastMood.includes(k)) || 'thoughtful';
      setCategory(moodKey);
      setRandomQuote(moodKey);
    } else {
      setRandomQuote('thoughtful');
    }
  }, []);

  const setRandomQuote = (cat: string) => {
    const categoryQuotes = quotes[cat] || quotes.thoughtful;
    const randomQuote = categoryQuotes[Math.floor(Math.random() * categoryQuotes.length)];
    setQuote(randomQuote);
  };

  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '30px' }}>Daily Inspiration</h2>
        <p style={{ fontSize: '1.5em', lineHeight: '1.8', marginBottom: '30px', fontStyle: 'italic' }}>
          "{quote}"
        </p>
        <button 
          className="btn-primary" 
          onClick={() => setRandomQuote(category)}
        >
          Get Another Quote
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginTop: '20px' }}>
        {Object.keys(quotes).map(cat => (
          <button
            key={cat}
            className="btn-primary"
            onClick={() => {
              setCategory(cat);
              setRandomQuote(cat);
            }}
            style={{ opacity: category === cat ? 1 : 0.5 }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
};
