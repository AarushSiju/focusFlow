import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from './Modal';
import { useApp } from '../context/useApp';
import { useToast } from '../context/useToast';
import { initials } from '../utils/format';

export default function CreateRoomModal({ onClose }) {
  const { friends, createRoom } = useApp();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [invited, setInvited] = useState([]);

  function toggleInvite(id) {
    setInvited((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  function handleCreate() {
    if (!name.trim()) return;
    const room = createRoom({
      name: name.trim(),
      topic: topic.trim(),
      privacy,
      invited: privacy === 'private' ? invited : [],
    });
    showToast(`"${room.name}" created.`);
    onClose();
    navigate(`/session/${room.id}`);
  }

  return (
    <Modal
      title="Create a focus room"
      onClose={onClose}
      footer={
        <>
          <button className="btn btn--subtle" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleCreate} disabled={!name.trim()}>
            Create & join
          </button>
        </>
      }
    >
      <div className="field">
        <label htmlFor="room-name">Room name</label>
        <input
          id="room-name"
          className="input"
          placeholder="e.g. Late Night Thesis Push"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          autoFocus
        />
      </div>

      <div className="field">
        <label htmlFor="room-topic">Topic (optional)</label>
        <input
          id="room-topic"
          className="input"
          placeholder="e.g. DSA, Design, Writing"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          maxLength={30}
        />
      </div>

      <div className="field">
        <label>Privacy</label>
        <div className="pill-toggle">
          <button
            type="button"
            className={privacy === 'public' ? 'is-active' : ''}
            onClick={() => setPrivacy('public')}
          >
            Public
          </button>
          <button
            type="button"
            className={privacy === 'private' ? 'is-active' : ''}
            onClick={() => setPrivacy('private')}
          >
            Private
          </button>
        </div>
      </div>

      {privacy === 'private' && (
        <div className="field">
          <label>Invite friends</label>
          {friends.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Add friends first to invite them to a private room.
            </p>
          ) : (
            <div className="invite-list">
              {friends.map((f) => (
                <label key={f.id} className="invite-list__item">
                  <input
                    type="checkbox"
                    checked={invited.includes(f.id)}
                    onChange={() => toggleInvite(f.id)}
                  />
                  <span className="avatar avatar--sm">{initials(f.displayName)}</span>
                  <span>{f.displayName}</span>
                  <span className="invite-list__username">@{f.username}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
