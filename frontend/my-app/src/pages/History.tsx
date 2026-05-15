import { useState } from 'react';
import { useThoughts } from '../hooks/useThoughts';
import { ThoughtCard } from '../components/ThoughtCard';
import { Loader } from '../components/Loader';
import { api } from '../services/api';

export const History = () => {
  const { thoughts, loading, refresh } = useThoughts();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = (id: number) => {
    if (confirm('Delete this thought?')) {
      setDeletingId(id);
      api.deleteThought(id);
      refresh();
      setDeletingId(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>
        Your Thoughts ({thoughts.length})
      </h2>
      {thoughts.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          No thoughts logged yet. Start reflecting!
        </p>
      ) : (
        thoughts.map(thought => (
          <div key={thought.id} style={{ position: 'relative' }}>
            <ThoughtCard thought={thought} />
            <button
              onClick={() => handleDelete(thought.id)}
              disabled={deletingId === thought.id}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'rgba(255,68,68,0.15)',
                border: '1px solid rgba(255,68,68,0.3)',
                color: '#ff6b6b',
                borderRadius: '8px',
                padding: '5px 10px',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              🗑️ Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};
