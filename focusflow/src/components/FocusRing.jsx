import { formatStopwatch } from '../utils/format';

const SIZE = 280;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function FocusRing({ elapsedSeconds, milestones, running }) {
  const elapsedMinutes = elapsedSeconds / 60;
  const reached = milestones.filter((m) => elapsedMinutes >= m);
  const lastMilestone = reached.length ? reached[reached.length - 1] : 0;
  const nextMilestone = milestones.find((m) => elapsedMinutes < m) ?? milestones[milestones.length - 1] * 1.5;

  const span = nextMilestone - lastMilestone;
  const progress = span > 0 ? Math.min(1, (elapsedMinutes - lastMilestone) / span) : 1;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const glowLevel = Math.min(reached.length, 5); // 0-5

  return (
    <div className={`focus-ring glow-${glowLevel} ${running ? 'is-running' : 'is-paused'}`}>
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <circle
          className="focus-ring__track"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          fill="none"
        />
        <circle
          className="focus-ring__progress"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          fill="none"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </svg>
      <div className="focus-ring__center">
        <span className="focus-ring__time">{formatStopwatch(elapsedSeconds)}</span>
        <span className="focus-ring__next">
          {progress < 1
            ? `${Math.max(0, Math.ceil(nextMilestone - elapsedMinutes))} min to +${Math.round(nextMilestone)} pts`
            : 'Milestone reached'}
        </span>
      </div>
    </div>
  );
}
