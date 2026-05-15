import { useState } from 'react';
import { copingToolkit } from '../services/copingToolkit';
import './Dashboard.css';

export const Toolkit = () => {
  const [techniques, setTechniques] = useState(copingToolkit.getTechniques());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showFeedback, setShowFeedback] = useState<string | null>(null);

  const handleUsed = (id: string, wasHelpful: boolean) => {
    copingToolkit.markAsUsed(id, wasHelpful);
    setTechniques(copingToolkit.getTechniques());
    setShowFeedback(id);
    setTimeout(() => setShowFeedback(null), 2000);
  };

  const categories = ['all', 'breathing', 'grounding', 'movement', 'cognitive', 'social'];
  const filteredTechniques = selectedCategory === 'all' 
    ? techniques 
    : techniques.filter(t => t.category === selectedCategory);

  const categoryEmojis: Record<string, string> = {
    all: '🧰',
    breathing: '🫁',
    grounding: '🌍',
    movement: '🚶',
    cognitive: '🧠',
    social: '💬'
  };

  return (
    <div className="container">
      <h1>🧰 Your Coping Toolkit</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
        Techniques that work for you. Rate them to build your personalized toolkit.
      </p>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '10px 20px',
              background: selectedCategory === cat ? 'var(--primary)' : 'var(--bg-dark)',
              color: selectedCategory === cat ? 'white' : 'var(--text-light)',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '0.9em',
              transition: 'all 0.3s'
            }}
          >
            {categoryEmojis[cat]} {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
        {filteredTechniques.map(technique => (
          <div key={technique.id} className="card" style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: 'var(--primary)', marginBottom: '10px' }}>
                  {categoryEmojis[technique.category]} {technique.name}
                </h3>
                <p style={{ color: 'var(--text-light)', lineHeight: '1.6', marginBottom: '15px' }}>
                  {technique.description}
                </p>
                
                <div style={{ display: 'flex', gap: '15px', fontSize: '0.85em', color: 'var(--text-muted)' }}>
                  <span>Used: {technique.timesUsed} times</span>
                  <span>Effectiveness: {technique.effectiveness}/10</span>
                </div>

                {technique.effectiveness > 0 && (
                  <div style={{ 
                    width: '100%', 
                    height: '6px', 
                    background: 'var(--bg-dark)', 
                    borderRadius: '3px',
                    marginTop: '10px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${(technique.effectiveness / 10) * 100}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                      transition: 'width 0.3s'
                    }} />
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button
                onClick={() => handleUsed(technique.id, true)}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: 'linear-gradient(135deg, #4CAF50, #45a049)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '0.9em',
                  fontWeight: 'bold'
                }}
              >
                ✓ Helped
              </button>
              <button
                onClick={() => handleUsed(technique.id, false)}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: 'var(--bg-dark)',
                  color: 'var(--text-light)',
                  border: '1px solid var(--text-muted)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '0.9em'
                }}
              >
                Didn't Help
              </button>
            </div>

            {showFeedback === technique.id && (
              <div style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'var(--primary)',
                color: 'white',
                padding: '5px 10px',
                borderRadius: '5px',
                fontSize: '0.85em',
                animation: 'fadeIn 0.3s'
              }}>
                Thanks for feedback!
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredTechniques.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: 'var(--text-muted)' }}>No techniques in this category yet.</p>
        </div>
      )}

      <div className="card" style={{ 
        marginTop: '30px', 
        background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(0, 212, 255, 0.05))',
        borderLeft: '4px solid var(--primary)'
      }}>
        <h3 style={{ color: 'var(--primary)' }}>💡 How This Works</h3>
        <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
          Try different techniques and rate them. Over time, your toolkit learns what works best for YOU. 
          The most effective techniques will be recommended when you need them most.
        </p>
      </div>
    </div>
  );
};
