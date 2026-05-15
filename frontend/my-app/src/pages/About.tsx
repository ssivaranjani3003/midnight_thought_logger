export const About = () => (
  <div className="container">
    <div className="card">
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>🌙 About Midnight Thought Logger</h2>
      <p style={{ lineHeight: '1.8', marginBottom: '15px' }}>
        A compassionate mental health journaling app designed for late-night reflection,
        emotional wellness, and self-discovery.
      </p>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
      {[
        { icon: '🎤', title: 'Voice Journaling', desc: 'Speak your thoughts when typing feels too hard. Auto-detects your mood.' },
        { icon: '🚨', title: 'Crisis Detection', desc: 'Real-time support with immediate crisis resources when you need them most.' },
        { icon: '📊', title: 'Pattern Analysis', desc: 'Discover your emotional triggers and cycles through AI-powered insights.' },
        { icon: '🧰', title: 'Coping Toolkit', desc: 'Evidence-based techniques that learn what works best for you personally.' },
        { icon: '💙', title: 'AI Companion', desc: 'Context-aware responses that adapt to your mood and situation.' },
        { icon: '🔒', title: 'Privacy First', desc: 'All your data stays on your device. Nothing is sent to any server.' },
      ].map(({ icon, title, desc }) => (
        <div key={title} className="card" style={{ marginBottom: 0 }}>
          <div style={{ fontSize: '2em', marginBottom: '10px' }}>{icon}</div>
          <h3 style={{ color: 'var(--primary)', marginBottom: '8px' }}>{title}</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95em' }}>{desc}</p>
        </div>
      ))}
    </div>

    <div className="card" style={{ marginTop: '20px', borderLeft: '4px solid #ff4444' }}>
      <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9em' }}>
        ⚠️ This tool is for self-reflection only and does not replace professional mental health care.
        If you are in crisis, call <strong style={{ color: 'var(--primary)' }}>988</strong> or text HOME to <strong style={{ color: 'var(--primary)' }}>741741</strong>.
      </p>
    </div>
  </div>
);
