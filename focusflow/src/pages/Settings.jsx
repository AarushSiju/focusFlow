import { useState } from 'react';
import { useApp } from '../context/useApp';
import { useTheme } from '../context/useTheme';
import { useToast } from '../context/useToast';
import { SunIcon, MoonIcon } from '../components/Icons';

export default function Settings() {
  const { user, updateUser, settings, updateSettings, resetProgress } = useApp();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const [displayName, setDisplayName] = useState(user.displayName);
  const [milestoneInput, setMilestoneInput] = useState(settings.milestoneMinutes.join(', '));
  const [confirmReset, setConfirmReset] = useState(false);

  function saveName() {
    if (!displayName.trim()) return;
    updateUser({ displayName: displayName.trim() });
    showToast('Profile updated.');
  }

  function saveMilestones() {
    const parsed = milestoneInput
      .split(',')
      .map((v) => parseInt(v.trim(), 10))
      .filter((v) => !isNaN(v) && v > 0)
      .sort((a, b) => a - b);
    if (parsed.length === 0) return;
    updateSettings({ milestoneMinutes: parsed });
    showToast('Milestone rewards updated.');
  }

  function handleReset() {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetProgress();
    showToast('Progress reset.');
    setConfirmReset(false);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p>Tune FocusFlow to how you like to work.</p>
        </div>
      </div>

      <div className="settings-section card card-pad">
        <h3>Appearance</h3>
        <div className="settings-row">
          <div>
            <p className="settings-row__label">Theme</p>
            <p className="settings-row__desc">Switch between light and dark mode.</p>
          </div>
          <button className="sidebar__theme-toggle" onClick={toggleTheme}>
            <span className={`theme-switch ${theme === 'dark' ? 'theme-switch--dark' : ''}`}>
              <span className="theme-switch__thumb">
                {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
              </span>
            </span>
            <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </button>
        </div>
      </div>

      <div className="settings-section card card-pad">
        <h3>Profile</h3>
        <div className="field">
          <label htmlFor="display-name">Display name</label>
          <input
            id="display-name"
            className="input"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            maxLength={30}
          />
        </div>
        <button className="btn btn--ghost" style={{ marginTop: 12, alignSelf: 'flex-start' }} onClick={saveName}>
          Save name
        </button>
      </div>

      <div className="settings-section card card-pad">
        <h3>Focus milestones</h3>
        <p className="settings-row__desc" style={{ marginBottom: 12 }}>
          Set the minute marks that earn focus points, separated by commas.
        </p>
        <div className="field">
          <label htmlFor="milestones">Milestones (minutes)</label>
          <input
            id="milestones"
            className="input"
            value={milestoneInput}
            onChange={(e) => setMilestoneInput(e.target.value)}
            placeholder="5, 15, 30, 60, 90, 120"
          />
        </div>
        <button className="btn btn--ghost" style={{ marginTop: 12, alignSelf: 'flex-start' }} onClick={saveMilestones}>
          Save milestones
        </button>
      </div>

      <div className="settings-section card card-pad">
        <div className="settings-row">
          <div>
            <p className="settings-row__label">Notifications</p>
            <p className="settings-row__desc">Get a toast when you hit a milestone.</p>
          </div>
          <label className="theme-switch-wrapper">
            <span
              className={`theme-switch ${settings.notifications ? 'theme-switch--dark' : ''}`}
              onClick={() => updateSettings({ notifications: !settings.notifications })}
              role="switch"
              aria-checked={settings.notifications}
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && updateSettings({ notifications: !settings.notifications })}
            >
              <span className="theme-switch__thumb" />
            </span>
          </label>
        </div>
      </div>

      <div className="settings-section card card-pad settings-section--danger">
        <h3>Danger zone</h3>
        <div className="settings-row">
          <div>
            <p className="settings-row__label">Reset all progress</p>
            <p className="settings-row__desc">Clears points, sessions, rooms and friends. Cannot be undone.</p>
          </div>
          <button className="btn btn--danger" onClick={handleReset}>
            {confirmReset ? 'Click again to confirm' : 'Reset progress'}
          </button>
        </div>
      </div>
    </div>
  );
}
