export const About = () => (
  <div className="container">
    <div className="card">
      <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>About</h2>
      <p style={{ lineHeight: '1.8', marginBottom: '15px' }}>
        Midnight Thought Logger is a reflection-based web application designed to help you 
        capture and analyze your late-night thoughts.
      </p>
      <p style={{ lineHeight: '1.8', marginBottom: '15px' }}>
        Features include automatic timestamp capture, mood tagging, and pattern analysis 
        to identify emotional trends, peak thinking hours, and recurring themes.
      </p>
      <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '30px' }}>
        This tool is for self-reflection only and does not provide medical or psychological advice.
      </p>
    </div>
  </div>
);
