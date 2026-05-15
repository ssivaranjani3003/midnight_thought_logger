import { useThoughts } from '../hooks/useThoughts';
import { ThoughtCard } from '../components/ThoughtCard';
import { Loader } from '../components/Loader';

export const History = () => {
  const { thoughts, loading } = useThoughts();

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Your Thoughts</h2>
      {thoughts.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          No thoughts logged yet. Start reflecting!
        </p>
      ) : (
        thoughts.map(thought => <ThoughtCard key={thought.id} thought={thought} />)
      )}
    </div>
  );
};
