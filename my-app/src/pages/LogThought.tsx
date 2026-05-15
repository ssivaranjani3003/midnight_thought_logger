import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoodSelector } from '../components/MoodSelector';
import { api } from '../services/api';
import './LogThought.css';

export const LogThought = () => {
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!content || !mood) {
      alert('Please enter a thought and select a mood');
      return;
    }
    await api.createThought(content, mood);
    setContent('');
    setMood('');
    navigate('/history');
  };

  return (
    <div className="container">
      <div className="card">
        <h2>What's on your mind tonight?</h2>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your thoughts here..."
        />
        <MoodSelector selected={mood} onSelect={setMood} />
        <button className="btn-primary" onClick={handleSubmit}>
          Log Thought
        </button>
      </div>
    </div>
  );
};
