import './MoodSelector.css';

interface Props {
  selected: string;
  onSelect: (mood: string) => void;
}

const moods = ['😊 Happy', '😔 Sad', '😰 Anxious', '😌 Calm', '🤔 Thoughtful', '😤 Frustrated'];

export const MoodSelector = ({ selected, onSelect }: Props) => (
  <div className="mood-selector">
    {moods.map(mood => (
      <button
        key={mood}
        className={`mood-btn ${selected === mood ? 'active' : ''}`}
        onClick={() => onSelect(mood)}
      >
        {mood}
      </button>
    ))}
  </div>
);
