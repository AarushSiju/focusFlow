import { useState } from 'react';
import Modal from './Modal';
import { useApp } from '../context/useApp';
import { useToast } from '../context/useToast';

export default function AddFriendModal({ onClose }) {
  const { addFriend } = useApp();
  const { showToast } = useToast();
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    const result = addFriend(username);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    showToast(result.message);
    onClose();
  }

  return (
    <Modal
      title="Add a friend"
      onClose={onClose}
      footer={
        <>
          <button className="btn btn--subtle" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleAdd} disabled={!username.trim()}>
            Send request
          </button>
        </>
      }
    >
      <div className="field">
        <label htmlFor="friend-username">Username</label>
        <input
          id="friend-username"
          className="input"
          placeholder="e.g. arjun_dev"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError('');
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          autoFocus
        />
        {error && <p style={{ color: 'var(--danger)', fontSize: 13 }}>{error}</p>}
      </div>
    </Modal>
  );
}
