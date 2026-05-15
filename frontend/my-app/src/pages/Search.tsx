import { useState } from 'react';
import { api } from '../services/api';
import { ThoughtCard } from '../components/ThoughtCard';

export const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(api.getThoughts());

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      setResults(api.searchThoughts(value));
    } else {
      setResults(api.getThoughts());
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search thoughts by content, mood, or tags..."
          style={{
            width: '100%',
            padding: '15px',
            borderRadius: '10px',
            border: 'none',
            background: 'var(--bg-dark)',
            color: 'var(--text-light)',
            fontSize: '16px'
          }}
        />
      </div>
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>
        {query ? `Results (${results.length})` : 'All Thoughts'}
      </h2>
      {results.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          No thoughts found
        </p>
      ) : (
        results.map(thought => <ThoughtCard key={thought.id} thought={thought} />)
      )}
    </div>
  );
};
