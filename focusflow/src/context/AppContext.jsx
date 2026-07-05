import { useEffect, useState } from 'react';
import { AppContext } from './appContextValue';
import { seedRooms, seedFriends } from '../utils/seedData';

const STORAGE_KEY = 'focusflow_state_v1';

const defaultMilestones = [5, 15, 30, 60, 90, 120];

function defaultState() {
  return {
    user: {
      username: 'you',
      displayName: 'Aarush',
      plan: 'free',
      joined: new Date().toISOString(),
    },
    stats: {
      totalPoints: 0,
      totalFocusSeconds: 0,
      currentStreak: 0,
    },
    sessions: [],
    rooms: seedRooms,
    friends: seedFriends,
    friendRequests: [],
    settings: {
      milestoneMinutes: defaultMilestones,
      notifications: true,
    },
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  function addSession(session) {
    setState((s) => ({
      ...s,
      sessions: [{ ...session, id: `s-${Date.now()}` }, ...s.sessions].slice(0, 50),
      stats: {
        ...s.stats,
        totalPoints: s.stats.totalPoints + session.pointsEarned,
        totalFocusSeconds: s.stats.totalFocusSeconds + session.durationSeconds,
      },
    }));
  }

  function createRoom({ name, topic, privacy, invited }) {
    const room = {
      id: `r-${Date.now()}`,
      name,
      topic: topic || 'General Focus',
      host: state.user.username,
      privacy,
      members: 1,
      invited: invited || [],
      createdByMe: true,
    };
    setState((s) => ({ ...s, rooms: [room, ...s.rooms] }));
    return room;
  }

  function addFriend(username) {
    const clean = username.trim().replace(/^@/, '');
    if (!clean) return { ok: false, message: 'Enter a username.' };
    if (clean === state.user.username) {
      return { ok: false, message: "You can't add yourself." };
    }
    if (state.friends.some((f) => f.username.toLowerCase() === clean.toLowerCase())) {
      return { ok: false, message: 'Already friends with this user.' };
    }
    const friend = {
      id: `f-${Date.now()}`,
      username: clean,
      displayName: clean,
      status: 'offline',
    };
    setState((s) => ({ ...s, friends: [friend, ...s.friends] }));
    return { ok: true, message: `Friend request sent to @${clean}.` };
  }

  function removeFriend(id) {
    setState((s) => ({ ...s, friends: s.friends.filter((f) => f.id !== id) }));
  }

  function updateSettings(patch) {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }

  function updateUser(patch) {
    setState((s) => ({ ...s, user: { ...s.user, ...patch } }));
  }

  function resetProgress() {
    setState(defaultState());
  }

  return (
    <AppContext.Provider
      value={{
        ...state,
        addSession,
        createRoom,
        addFriend,
        removeFriend,
        updateSettings,
        updateUser,
        resetProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
