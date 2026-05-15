import { useState, useEffect } from 'react';
import { api, Insights } from '../services/api';
import './Dashboard.css';

export const Dashboard = () => {
  const [insights, setInsights] = useState<Insights | null>(null);

  useEffect(() => {
    setInsights(api.getInsights());
  }, []);

  if (!insights) return null;

  const moodEntries = Object.entries(insights.mood_trends);
  const hourEntries = Object.entries(insights.peak_hours).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxMood = Math.max(...Object.values(insights.mood_trends), 1);
  const maxHour = Math.max(...hourEntries.map(([, count]) => count), 1);
  
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeklyData = days.map(day => {
    const dayMoods = insights.weekly_moods.filter(m => m.day === day);
    const total = dayMoods.reduce((sum, m) => sum + m.count, 0);
    return { day, total, moods: dayMoods };
  });

  return (
    <div className="container">
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-value">{insights.thought_streak}</div>
          <div className="stat-label">🔥 Day Streak</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{insights.sentiment_score}%</div>
          <div className="stat-label">😊 Sentiment</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{Object.values(insights.mood_trends).reduce((a, b) => a + b, 0)}</div>
          <div className="stat-label">📝 Total Thoughts</div>
        </div>
      </div>
      
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Insights Dashboard</h2>
      
      <div className="card" style={{ marginBottom: '20px' }}>
        <h3>Weekly Mood Analysis</h3>
        {insights.weekly_moods.length > 0 ? (
          <div className="weekly-chart">
            {weeklyData.map(({ day, total, moods }) => (
              <div key={day} className="day-column">
                <div className="day-label">{day}</div>
                <div className="mood-stack">
                  {moods.map(({ mood, count }) => (
                    <div
                      key={mood}
                      className="mood-segment"
                      style={{ height: `${(count / Math.max(...weeklyData.map(d => d.total), 1)) * 150}px` }}
                      title={`${mood}: ${count}`}
                    >
                      {count > 0 && <span className="mood-emoji">{mood.split(' ')[0]}</span>}
                    </div>
                  ))}
                </div>
                <div className="day-count">{total}</div>
              </div>
            ))}
          </div>
        ) : <p style={{ color: 'var(--text-muted)' }}>No data for the past week</p>}
      </div>
      
      <div className="insights-grid">
        <div className="card">
          <h3>Mood Transitions</h3>
          {insights.mood_transitions.length > 0 ? (
            insights.mood_transitions.map(({ from, to, count }) => (
              <div key={`${from}-${to}`} style={{ marginBottom: '10px', padding: '10px', background: 'var(--bg-dark)', borderRadius: '5px' }}>
                <span>{from}</span> → <span>{to}</span>
                <span style={{ float: 'right', color: 'var(--primary)', fontWeight: 'bold' }}>{count}x</span>
              </div>
            ))
          ) : <p style={{ color: 'var(--text-muted)' }}>No transitions yet</p>}
        </div>

        <div className="card">
          <h3>Energy by Mood</h3>
          {insights.energy_correlation.length > 0 ? (
            insights.energy_correlation.map(({ mood, avg_energy }) => (
              <div key={mood} className="bar">
                <div className="bar-fill" style={{ width: `${(avg_energy / 5) * 100}%` }}>
                  {mood}: {avg_energy.toFixed(1)}/5
                </div>
              </div>
            ))
          ) : <p style={{ color: 'var(--text-muted)' }}>No energy data yet</p>}
        </div>
      </div>
      
      <div className="insights-grid">
        <div className="card">
          <h3>Mood Trends</h3>
          {moodEntries.length > 0 ? (
            moodEntries.map(([mood, count]) => (
              <div key={mood} className="bar">
                <div className="bar-fill" style={{ width: `${(count / maxMood) * 100}%` }}>
                  {mood}: {count}
                </div>
              </div>
            ))
          ) : <p style={{ color: 'var(--text-muted)' }}>No data yet</p>}
        </div>

        <div className="card">
          <h3>Peak Thinking Hours</h3>
          {hourEntries.length > 0 ? (
            hourEntries.map(([hour, count]) => (
              <div key={hour} className="bar">
                <div className="bar-fill" style={{ width: `${(count / maxHour) * 100}%` }}>
                  {hour}:00 - {count} thoughts
                </div>
              </div>
            ))
          ) : <p style={{ color: 'var(--text-muted)' }}>No data yet</p>}
        </div>

        <div className="card">
          <h3>Recurring Themes</h3>
          {insights.themes.length > 0 ? (
            <div className="themes">
              {insights.themes.map(theme => (
                <span key={theme} className="theme-tag">{theme}</span>
              ))}
            </div>
          ) : <p style={{ color: 'var(--text-muted)' }}>No themes detected yet</p>}
        </div>
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '12px', marginTop: '30px', fontStyle: 'italic' }}>
        This tool is for self-reflection only and does not provide medical or psychological advice.
      </p>
    </div>
  );
};
