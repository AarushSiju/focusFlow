import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import RoomCard from '../components/RoomCard';
import { formatDuration, formatRelativeDate } from '../utils/format';
import { BoltIcon } from '../components/Icons';

export default function Dashboard() {
  const { user, stats, rooms, sessions } = useApp();
  const navigate = useNavigate();

  const suggested = rooms.filter((r) => r.privacy === 'public').slice(0, 3);
  const recent = sessions.slice(0, 4);

  const greeting = getGreeting();

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>{greeting}, {user.displayName.split(' ')[0]}</h2>
          <p>Ready to lock in for a bit?</p>
        </div>
      </div>

      <div className="hero-start card card-pad">
        <div>
          <span className="badge badge--public" style={{ marginBottom: 10 }}>
            <BoltIcon /> Quick start
          </span>
          <h3 className="hero-start__title">Start a solo focus session</h3>
          <p className="hero-start__sub">No room needed — just you, a stopwatch, and points along the way.</p>
        </div>
        <button className="btn btn--primary hero-start__cta" onClick={() => navigate('/session/solo')}>
          Start focusing
        </button>
      </div>

      <div className="stat-row">
        <div className="card card-pad stat-card">
          <span className="stat-card__label">Total focus points</span>
          <span className="stat-card__value">{stats.totalPoints}</span>
        </div>
        <div className="card card-pad stat-card">
          <span className="stat-card__label">Total focus time</span>
          <span className="stat-card__value">{formatDuration(stats.totalFocusSeconds)}</span>
        </div>
        <div className="card card-pad stat-card">
          <span className="stat-card__label">Sessions logged</span>
          <span className="stat-card__value">{sessions.length}</span>
        </div>
      </div>

      <div className="dash-section">
        <div className="dash-section__header">
          <h3>Public rooms to join</h3>
          <button className="btn btn--subtle btn--sm" onClick={() => navigate('/rooms')}>See all</button>
        </div>
        <div className="room-grid">
          {suggested.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>

      <div className="dash-section">
        <div className="dash-section__header">
          <h3>Recent sessions</h3>
        </div>
        {recent.length === 0 ? (
          <div className="empty-state card card-pad">
            <h4>No sessions yet</h4>
            <p>Start a solo session or join a room above to begin building your focus history.</p>
          </div>
        ) : (
          <div className="card session-list">
            {recent.map((s) => (
              <div className="session-row" key={s.id}>
                <div>
                  <p className="session-row__name">{s.roomName}</p>
                  <p className="session-row__meta">{formatRelativeDate(s.date)} · {formatDuration(s.durationSeconds)}</p>
                </div>
                <span className="session-row__points">+{s.pointsEarned} pts</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 5) return 'Still up';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
