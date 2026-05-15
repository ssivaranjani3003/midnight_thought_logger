import { Routes, Route } from 'react-router-dom';
import { LogThought } from './pages/LogThought';
import { History } from './pages/History';
import { Dashboard } from './pages/Dashboard';
import { Reflection } from './pages/Reflection';
import { Settings } from './pages/Settings';
import { About } from './pages/About';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LogThought />} />
    <Route path="/history" element={<History />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/reflection" element={<Reflection />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="/about" element={<About />} />
  </Routes>
);
