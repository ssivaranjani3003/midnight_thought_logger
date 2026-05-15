import { Routes, Route } from 'react-router-dom';
import { LogThought } from './pages/LogThought';
import { Companion } from './pages/Companion';
import { History } from './pages/History';
import { Dashboard } from './pages/Dashboard';
import { Search } from './pages/Search';
import { Calendar } from './pages/Calendar';
import { Insights } from './pages/Insights';
import { Toolkit } from './pages/Toolkit';
import { Goals } from './pages/Goals';
import { Quotes } from './pages/Quotes';
import { Settings } from './pages/Settings';
import { About } from './pages/About';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LogThought />} />
    <Route path="/companion" element={<Companion />} />
    <Route path="/history" element={<History />} />
    <Route path="/search" element={<Search />} />
    <Route path="/calendar" element={<Calendar />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/insights" element={<Insights />} />
    <Route path="/toolkit" element={<Toolkit />} />
    <Route path="/goals" element={<Goals />} />
    <Route path="/quotes" element={<Quotes />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="/about" element={<About />} />
  </Routes>
);
