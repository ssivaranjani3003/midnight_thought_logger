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
  </div>
);
