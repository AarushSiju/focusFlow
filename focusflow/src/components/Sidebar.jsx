import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  RoomsIcon,
  FriendsIcon,
  ProfileIcon,
  SubscriptionIcon,
  SettingsIcon,
  SunIcon,
  MoonIcon,
} from './Icons';
import { useTheme } from '../context/useTheme';
import { useApp } from '../context/useApp';
import { initials } from '../utils/format';

const navItems = [
  { to: '/', label: 'Dashboard', icon: HomeIcon, end: true },
  { to: '/rooms', label: 'Rooms', icon: RoomsIcon },
  { to: '/friends', label: 'Friends', icon: FriendsIcon },
  { to: '/profile', label: 'Profile', icon: ProfileIcon },
  { to: '/subscriptions', label: 'Subscriptions', icon: SubscriptionIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];

export default function Sidebar({ open, onNavigate }) {
  const { theme, toggleTheme } = useTheme();
  const { user, stats } = useApp();

  return (
    <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
      <div className="sidebar__brand">
        <span className="sidebar__mark" aria-hidden="true" />
        <span className="sidebar__brand-text">focus<em>Flow</em></span>
      </div>

      <nav className="sidebar__nav">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="sidebar__theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">
        <span className={`theme-switch ${theme === 'dark' ? 'theme-switch--dark' : ''}`}>
          <span className="theme-switch__thumb">
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </span>
        </span>
        <span className="sidebar__theme-label">{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
      </button>

      <NavLink to="/profile" onClick={onNavigate} className="sidebar__user">
        <span className="avatar avatar--sm">{initials(user.displayName)}</span>
        <span className="sidebar__user-info">
          <span className="sidebar__user-name">{user.displayName}</span>
          <span className="sidebar__user-points">{stats.totalPoints} pts</span>
        </span>
      </NavLink>
    </aside>
  );
}
