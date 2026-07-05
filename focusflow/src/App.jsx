import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import Friends from './pages/Friends';
import Profile from './pages/Profile';
import Subscriptions from './pages/Subscriptions';
import Settings from './pages/Settings';
import FocusSession from './pages/FocusSession';

const titles = {
  '/': 'Dashboard',
  '/rooms': 'Rooms',
  '/friends': 'Friends',
  '/profile': 'Profile',
  '/subscriptions': 'Subscriptions',
  '/settings': 'Settings',
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isSession = location.pathname.startsWith('/session');
  const title = titles[location.pathname] || 'FocusFlow';

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} />
      {menuOpen && <div className="sidebar__backdrop is-visible" onClick={() => setMenuOpen(false)} />}

      <div className="app-main-wrapper">
        {!isSession && <TopBar title={title} onMenuClick={() => setMenuOpen(true)} />}
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/friends" element={<Friends />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/session/:roomId" element={<FocusSession />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
