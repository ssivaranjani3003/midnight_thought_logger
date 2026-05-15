import { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Calendar.css';

export const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [thoughtsByDate, setThoughtsByDate] = useState<Record<string, number>>({});

  useEffect(() => {
    const thoughts = api.getThoughts();
    const dateMap: Record<string, number> = {};
    
    thoughts.forEach(t => {
      const date = new Date(t.timestamp).toISOString().split('T')[0];
      dateMap[date] = (dateMap[date] || 0) + 1;
    });
    
    setThoughtsByDate(dateMap);
  }, []);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth);

  const changeMonth = (delta: number) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + delta, 1));
  };

  const getIntensity = (count: number) => {
    if (count === 0) return 'intensity-0';
    if (count === 1) return 'intensity-1';
    if (count === 2) return 'intensity-2';
    if (count <= 4) return 'intensity-3';
    return 'intensity-4';
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <div className="container">
      <div className="card">
        <div className="calendar-header">
          <button className="btn-primary" onClick={() => changeMonth(-1)}>←</button>
          <h2 style={{ color: 'var(--primary)' }}>{monthNames[month]} {year}</h2>
          <button className="btn-primary" onClick={() => changeMonth(1)}>→</button>
        </div>

        <div className="calendar-grid">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="calendar-day-label">{day}</div>
          ))}
          
          {Array.from({ length: startingDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="calendar-day empty"></div>
          ))}
          
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const count = thoughtsByDate[dateStr] || 0;
            
            return (
              <div
                key={day}
                className={`calendar-day ${getIntensity(count)}`}
                title={`${count} thought${count !== 1 ? 's' : ''}`}
              >
                <span className="day-number">{day}</span>
                {count > 0 && <span className="day-count">{count}</span>}
              </div>
            );
          })}
        </div>

        <div className="calendar-legend">
          <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Less</span>
          <div className="legend-item intensity-0"></div>
          <div className="legend-item intensity-1"></div>
          <div className="legend-item intensity-2"></div>
          <div className="legend-item intensity-3"></div>
          <div className="legend-item intensity-4"></div>
          <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>More</span>
        </div>
      </div>
    </div>
  );
};
