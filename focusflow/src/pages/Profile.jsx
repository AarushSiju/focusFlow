import { useApp } from '../context/useApp';
import { formatDuration, formatRelativeDate, initials } from '../utils/format';

function getLevel(points) {
  const levels = [
    { name: 'Novice', min: 0 },
    { name: 'Apprentice', min: 100 },
    { name: 'Focused', min: 300 },
    { name: 'Disciplined', min: 700 },
    { name: 'Deep Worker', min: 1500 },
    { name: 'Flow Master', min: 3000 },
  ];
  let current = levels[0];
  let next = levels[1];
  for (let i = 0; i < levels.length; i++) {
    if (points >= levels[i].min) {
      current = levels[i];
      next = levels[i + 1] || null;
    }
  }
  return { current, next };
}

export default function Profile() {
  const { user, stats, sessions } = useApp();
  const { current, next } = getLevel(stats.totalPoints);
  const progress = next ? Math.min(1, (stats.totalPoints - current.min) / (next.min - current.min)) : 1;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Profile</h2>
          <p>Your focus identity and history.</p>
        </div>
      </div>

      <div className="card card-pad profile-hero">
        <span className="avatar avatar--lg">{initials(user.displayName)}</span>
        <div className="profile-hero__info">
          <h3>{user.displayName}</h3>
          <p>@{user.username}</p>
          <span className="badge badge--private" style={{ marginTop: 8 }}>{current.name}</span>
        </div>
        <div className="profile-hero__level">
          {next ? (
            <>
              <div className="level-bar">
                <div className="level-bar__fill" style={{ width: `${progress * 100}%` }} />
              </div>
              <p className="level-bar__label">
                {stats.totalPoints - current.min} / {next.min - current.min} pts to {next.name}
              </p>
            </>
          ) : (
            <p className="level-bar__label">Max level reached</p>
          )}
        </div>
      </div>

      <div className="stat-row">
        <div className="card card-pad stat-card">
          <span className="stat-card__label">Focus points</span>
          <span className="stat-card__value">{stats.totalPoints}</span>
        </div>
        <div className="card card-pad stat-card">
          <span className="stat-card__label">Total focus time</span>
          <span className="stat-card__value">{formatDuration(stats.totalFocusSeconds)}</span>
        </div>
        <div className="card card-pad stat-card">
          <span className="stat-card__label">Sessions</span>
          <span className="stat-card__value">{sessions.length}</span>
        </div>
      </div>

      <div className="dash-section">
        <div className="dash-section__header">
          <h3>Session history</h3>
        </div>
        {sessions.length === 0 ? (
          <div className="empty-state card card-pad">
            <h4>Nothing logged yet</h4>
            <p>Your completed focus sessions will show up here.</p>
          </div>
        ) : (
          <div className="card session-list">
            {sessions.map((s) => (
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
