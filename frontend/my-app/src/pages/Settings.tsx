import { useState } from 'react';
import { api } from '../services/api';

export const Settings = () => {
  const [message, setMessage] = useState('');

  const handleExport = () => {
    const data = api.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `midnight-thoughts-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    setMessage('Data exported successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        api.importData(event.target?.result as string);
        setMessage('Data imported successfully!');
        setTimeout(() => {
          setMessage('');
          window.location.reload();
        }, 2000);
      } catch (error) {
        setMessage('Error importing data. Please check the file format.');
        setTimeout(() => setMessage(''), 3000);
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to delete all thoughts? This cannot be undone.')) {
      localStorage.clear();
      setMessage('All data cleared!');
      setTimeout(() => window.location.reload(), 2000);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Settings</h2>
        
        {message && (
          <div style={{
            padding: '15px',
            background: 'var(--primary)',
            color: 'var(--bg-dark)',
            borderRadius: '10px',
            marginBottom: '20px',
            fontWeight: 'bold'
          }}>
            {message}
          </div>
        )}

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: '10px' }}>Export Data</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>
            Download all your thoughts as a JSON file for backup
          </p>
          <button className="btn-primary" onClick={handleExport}>
            Export Thoughts
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: '10px' }}>Import Data</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>
            Restore thoughts from a previously exported file
          </p>
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{
              padding: '10px',
              background: 'var(--bg-dark)',
              color: 'var(--text-light)',
              borderRadius: '10px',
              border: 'none'
            }}
          />
        </div>

        <div>
          <h3 style={{ color: '#ff4444', marginBottom: '10px' }}>Danger Zone</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>
            Permanently delete all your thoughts
          </p>
          <button
            onClick={handleClearData}
            style={{
              padding: '12px 24px',
              background: '#ff4444',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
};
