import { useThoughts } from '../hooks/useThoughts';
import { Loader } from '../components/Loader';

export const Reflection = () => {
  const { thoughts, loading } = useThoughts();

  if (loading) return <Loader />;

  const totalThoughts = thoughts.length;
  const avgLength = thoughts.length > 0 
    ? Math.round(thoughts.reduce((sum, t) => sum + t.content.length, 0) / thoughts.length)
    : 0;

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Reflection Summary</h2>
        <p style={{ fontSize: '1.2em', marginBottom: '15px' }}>
          You've logged <strong style={{ color: 'var(--primary)' }}>{totalThoughts}</strong> thoughts
        </p>
        <p style={{ fontSize: '1.2em', marginBottom: '15px' }}>
          Average thought length: <strong style={{ color: 'var(--primary)' }}>{avgLength}</strong> characters
        </p>
        <p style={{ color: 'var(--text-muted)', marginTop: '30px', fontStyle: 'italic' }}>
          Keep logging your thoughts to discover deeper patterns and insights about yourself.
        </p>
      </div>
    </div>
  );
};
