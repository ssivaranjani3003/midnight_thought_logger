import { useState, useEffect } from 'react';
import './Goals.css';

interface Goal {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

export const Goals = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoal, setNewGoal] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('midnight_goals');
    if (saved) setGoals(JSON.parse(saved));
  }, []);

  const saveGoals = (updatedGoals: Goal[]) => {
    setGoals(updatedGoals);
    localStorage.setItem('midnight_goals', JSON.stringify(updatedGoals));
  };

  const addGoal = () => {
    if (!newGoal.trim()) return;
    const goal: Goal = {
      id: Date.now(),
      title: newGoal,
      completed: false,
      createdAt: new Date().toISOString()
    };
    saveGoals([goal, ...goals]);
    setNewGoal('');
  };

  const toggleGoal = (id: number) => {
    saveGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const deleteGoal = (id: number) => {
    saveGoals(goals.filter(g => g.id !== id));
  };

  const completedCount = goals.filter(g => g.completed).length;
  const progress = goals.length > 0 ? Math.round((completedCount / goals.length) * 100) : 0;

  return (
    <div className="container">
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Personal Goals</h2>

      <div className="card" style={{ marginBottom: '20px' }}>
        <div className="progress-section">
          <div className="progress-text">
            <span style={{ fontSize: '2em', color: 'var(--primary)', fontWeight: 'bold' }}>{progress}%</span>
            <span style={{ color: 'var(--text-muted)' }}>{completedCount} of {goals.length} completed</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addGoal()}
            placeholder="Add a new goal..."
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '10px',
              border: 'none',
              background: 'var(--bg-dark)',
              color: 'var(--text-light)'
            }}
          />
          <button className="btn-primary" onClick={addGoal}>Add Goal</button>
        </div>
      </div>

      <div className="goals-list">
        {goals.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            No goals yet. Start by adding one!
          </p>
        ) : (
          goals.map(goal => (
            <div key={goal.id} className={`goal-item ${goal.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={goal.completed}
                onChange={() => toggleGoal(goal.id)}
                className="goal-checkbox"
              />
              <span className="goal-title">{goal.title}</span>
              <button
                onClick={() => deleteGoal(goal.id)}
                className="delete-btn"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
