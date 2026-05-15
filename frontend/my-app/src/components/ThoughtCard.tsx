import { Thought } from '../services/api';
import { formatDate } from '../utils/dateUtils';
import './ThoughtCard.css';

interface Props {
  thought: Thought;
}

export const ThoughtCard = ({ thought }: Props) => (
  <div className="thought-card">
    <div className="thought-header">
      <span>{thought.mood}</span>
      <span>{formatDate(thought.timestamp)}</span>
    </div>
    <div className="thought-content">{thought.content}</div>
    {thought.energy_level && (
      <div style={{ marginTop: '10px', fontSize: '14px', color: 'var(--text-muted)' }}>
        Energy: {'⚡'.repeat(thought.energy_level)}
      </div>
    )}
    {thought.tags && thought.tags.length > 0 && (
      <div style={{ marginTop: '10px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
        {thought.tags.map(tag => (
          <span key={tag} style={{
            background: 'var(--bg-dark)',
            padding: '4px 10px',
            borderRadius: '15px',
            fontSize: '12px',
            color: 'var(--primary)'
          }}>
            #{tag}
          </span>
        ))}
      </div>
    )}
  </div>
);
