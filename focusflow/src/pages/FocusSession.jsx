import { useCallback, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import FocusRing from '../components/FocusRing';
import { useFocusTimer } from '../hooks/useFocusTimer';
import { useApp } from '../context/useApp';
import { useToast } from '../context/useToast';
import { formatDuration } from '../utils/format';
import { PauseIcon, PlayIcon, StopIcon, LockIcon, GlobeIcon } from '../components/Icons';

export default function FocusSession() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { rooms, settings, addSession } = useApp();
  const { showToast } = useToast();
  const [ended, setEnded] = useState(false);

  const room = useMemo(() => {
    if (!roomId || roomId === 'solo') return null;
    return rooms.find((r) => r.id === roomId) || null;
  }, [roomId, rooms]);

  const sessionLabel = room ? room.name : 'Solo Focus';
  const sessionType = room ? room.privacy : 'solo';

  const handleMilestone = useCallback(
    (m) => {
      showToast(`Milestone hit — +${m} focus points!`, 'reward');
    },
    [showToast]
  );

  const { elapsedSeconds, running, pause, resume, pointsEarned } = useFocusTimer(
    settings.milestoneMinutes,
    handleMilestone
  );

  function handleEnd() {
    if (elapsedSeconds >= 10) {
      addSession({
        roomName: sessionLabel,
        roomType: sessionType,
        durationSeconds: elapsedSeconds,
        pointsEarned,
        date: new Date().toISOString(),
      });
    }
    setEnded(true);
  }

  if (ended) {
    return (
      <div className="session-end">
        <div className="card card-pad session-end__card">
          <span className="session-end__badge">Session complete</span>
          <h2>{formatDuration(elapsedSeconds)} of focus</h2>
          <p className="session-end__room">{sessionLabel}</p>
          <div className="session-end__points">+{pointsEarned} focus points</div>
          <div className="modal__footer" style={{ justifyContent: 'center', marginTop: 28 }}>
            <button className="btn btn--ghost" onClick={() => navigate('/rooms')}>
              Back to rooms
            </button>
            <button className="btn btn--primary" onClick={() => navigate('/')}>
              Go to dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="focus-session">
      <div className="focus-session__meta">
        <span className={`badge ${sessionType === 'private' ? 'badge--private' : 'badge--public'}`}>
          {sessionType === 'private' ? <LockIcon /> : sessionType === 'solo' ? null : <GlobeIcon />}
          {sessionType === 'solo' ? 'Solo session' : sessionType === 'private' ? 'Private room' : 'Public room'}
        </span>
        <h2 className="focus-session__title">{sessionLabel}</h2>
        {room && <p className="focus-session__sub">Hosted by @{room.host} · {room.members} focusing now</p>}
      </div>

      <FocusRing elapsedSeconds={elapsedSeconds} milestones={settings.milestoneMinutes} running={running} />

      <div className="focus-session__points-live">
        <span>{pointsEarned}</span> focus points earned this session
      </div>

      <div className="focus-session__controls">
        {running ? (
          <button className="btn btn--ghost" onClick={pause}>
            <PauseIcon /> Pause
          </button>
        ) : (
          <button className="btn btn--ghost" onClick={resume}>
            <PlayIcon /> Resume
          </button>
        )}
        <button className="btn btn--primary" onClick={handleEnd}>
          <StopIcon /> End session
        </button>
      </div>

      <div className="focus-session__milestones">
        {settings.milestoneMinutes.map((m) => {
          const reached = elapsedSeconds / 60 >= m;
          return (
            <span key={m} className={`milestone-chip ${reached ? 'milestone-chip--done' : ''}`}>
              {m}m · +{m}
            </span>
          );
        })}
      </div>
    </div>
  );
}
