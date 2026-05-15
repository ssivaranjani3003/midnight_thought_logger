import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartCard } from '../components/ChartCard';
import { api, Insights } from '../services/api';
import { Loader } from '../components/Loader';
import './Dashboard.css';

export const Dashboard = () => {
  const [insights, setInsights] = useState<Insights | null>(null);

  useEffect(() => {
    api.getInsights().then(setInsights);
  }, []);

  if (!insights) return <Loader />;

  const moodData = Object.entries(insights.mood_trends).map(([mood, count]) => ({
    mood, count
  }));

  const hourData = Object.entries(insights.peak_hours).map(([hour, count]) => ({
    hour: `${hour}:00`, count
  }));

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Insights Dashboard</h2>
      <div className="insights-grid">
        <ChartCard title="Mood Trends">
          {moodData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={moodData}>
                <XAxis dataKey="mood" stroke="#e0e0e0" />
                <YAxis stroke="#e0e0e0" />
                <Tooltip />
                <Bar dataKey="count" fill="#00d4ff" />
              </BarChart>
            </ResponsiveContainer>
          ) : <p style={{ color: 'var(--text-muted)' }}>No data yet</p>}
        </ChartCard>

        <ChartCard title="Peak Thinking Hours">
          {hourData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={hourData}>
                <XAxis dataKey="hour" stroke="#e0e0e0" />
                <YAxis stroke="#e0e0e0" />
                <Tooltip />
                <Bar dataKey="count" fill="#00d4ff" />
              </BarChart>
            </ResponsiveContainer>
          ) : <p style={{ color: 'var(--text-muted)' }}>No data yet</p>}
        </ChartCard>

        <ChartCard title="Recurring Themes">
          {insights.themes.length > 0 ? (
            <div className="themes">
              {insights.themes.map(theme => (
                <span key={theme} className="theme-tag">{theme}</span>
              ))}
            </div>
          ) : <p style={{ color: 'var(--text-muted)' }}>No themes detected yet</p>}
        </ChartCard>
      </div>
    </div>
  );
};
