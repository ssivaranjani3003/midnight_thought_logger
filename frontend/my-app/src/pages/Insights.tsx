import { api } from '../services/api';
import { patternAnalysis } from '../services/patternAnalysis';
import './Dashboard.css';

export const Insights = () => {
  const thoughts = api.getThoughts();
  const patterns = patternAnalysis.analyzePatterns(thoughts);

  if (!patterns) {
    return (
      <div className="container">
        <div className="card">
          <h2>📊 Pattern Insights</h2>
          <p>Log at least 3 thoughts to see your emotional patterns and insights.</p>
        </div>
      </div>
    );
  }

  const moodEmojis: Record<string, string> = {
    happy: '😊',
    sad: '😢',
    anxious: '😰',
    calm: '😌',
    frustrated: '😤',
    thoughtful: '🤔'
  };

  return (
    <div className="container">
      <h1>📊 Your Emotional Patterns</h1>
      
      <div className="card">
        <h3>Dominant Mood</h3>
        <div style={{ fontSize: '3em', textAlign: 'center', margin: '20px 0' }}>
          {moodEmojis[patterns.dominantMood] || '🤔'}
        </div>
        <p style={{ textAlign: 'center', fontSize: '1.2em', color: 'var(--primary)' }}>
          {patterns.dominantMood.charAt(0).toUpperCase() + patterns.dominantMood.slice(1)}
        </p>
      </div>

      <div className="card">
        <h3>Average Energy Level</h3>
        <div style={{ fontSize: '2.5em', textAlign: 'center', margin: '20px 0', color: 'var(--accent)' }}>
          {patterns.avgEnergy}/5
        </div>
        <div style={{ 
          width: '100%', 
          height: '20px', 
          background: 'var(--bg-dark)', 
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${(parseFloat(patterns.avgEnergy) / 5) * 100}%`,
            height: '100%',
            background: 'linear-gradient(90deg, var(--primary), var(--accent))',
            transition: 'width 0.3s'
          }} />
        </div>
      </div>

      {patterns.topTriggers.length > 0 && (
        <div className="card">
          <h3>Common Triggers</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '15px' }}>
            {patterns.topTriggers.map(trigger => (
              <span key={trigger} style={{
                padding: '8px 16px',
                background: 'var(--bg-dark)',
                borderRadius: '20px',
                color: 'var(--accent)',
                fontSize: '0.9em'
              }}>
                {trigger}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <h3>Peak Journaling Time</h3>
        <p style={{ fontSize: '1.5em', textAlign: 'center', margin: '15px 0', color: 'var(--primary)' }}>
          {patterns.peakTime.charAt(0).toUpperCase() + patterns.peakTime.slice(1).replace('-', ' ')}
        </p>
      </div>

      <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}>
        <h3 style={{ color: 'white' }}>💡 Personalized Insight</h3>
        <p style={{ color: 'white', fontSize: '1.1em', lineHeight: '1.6' }}>
          {patterns.insight}
        </p>
      </div>

      <div className="card">
        <h3>Total Thoughts Logged</h3>
        <p style={{ fontSize: '2em', textAlign: 'center', margin: '15px 0', color: 'var(--accent)' }}>
          {thoughts.length}
        </p>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          Keep going! Every thought matters.
        </p>
      </div>
    </div>
  );
};
