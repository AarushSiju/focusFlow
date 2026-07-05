import { useEffect, useRef, useState } from 'react';

export function useFocusTimer(milestones, onMilestone) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const awardedRef = useRef(new Set());
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  useEffect(() => {
    const minutes = elapsedSeconds / 60;
    for (const m of milestones) {
      if (minutes >= m && !awardedRef.current.has(m)) {
        awardedRef.current.add(m);
        onMilestone?.(m);
      }
    }
  }, [elapsedSeconds, milestones, onMilestone]);

  function pause() {
    setRunning(false);
  }
  function resume() {
    setRunning(true);
  }
  function reset() {
    setElapsedSeconds(0);
    awardedRef.current = new Set();
  }

  const pointsEarned = [...awardedRef.current].reduce((a, b) => a + b, 0);

  return { elapsedSeconds, running, pause, resume, reset, pointsEarned };
}
