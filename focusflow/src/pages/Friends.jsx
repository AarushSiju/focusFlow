import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { useToast } from '../context/useToast';
import AddFriendModal from '../components/AddFriendModal';
import { initials } from '../utils/format';
import { PlusIcon, TrashIcon } from '../components/Icons';

const statusLabel = {
  online: 'Online',
  focusing: 'Focusing now',
  offline: 'Offline',
};

export default function Friends() {
  const { friends, removeFriend, createRoom } = useApp();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [showAdd, setShowAdd] = useState(false);

  function startPrivateRoomWith(friend) {
    const room = createRoom({
      name: `${friend.displayName} & you`,
      topic: 'Private focus',
      privacy: 'private',
      invited: [friend.id],
    });
    showToast(`Private room created with @${friend.username}.`);
    navigate(`/session/${room.id}`);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Friends</h2>
          <p>Add people by username and focus together in private rooms.</p>
        </div>
        <button className="btn btn--primary" onClick={() => setShowAdd(true)}>
          <PlusIcon /> Add friend
        </button>
      </div>

      {friends.length === 0 ? (
        <div className="empty-state card card-pad">
          <h4>No friends added yet</h4>
          <p>Add a friend by their username to invite them into private focus rooms.</p>
        </div>
      ) : (
        <div className="card friend-list">
          {friends.map((f) => (
            <div className="friend-row" key={f.id}>
              <span className="avatar avatar--md">{initials(f.displayName)}</span>
              <div className="friend-row__info">
                <p className="friend-row__name">{f.displayName}</p>
                <p className="friend-row__username">@{f.username}</p>
              </div>
              <span className="friend-row__status">
                <span className={`status-dot status-dot--${f.status}`} />
                {statusLabel[f.status]}
              </span>
              <div className="friend-row__actions">
                <button className="btn btn--ghost btn--sm" onClick={() => startPrivateRoomWith(f)}>
                  Focus together
                </button>
                <button
                  className="btn btn--subtle btn--sm"
                  aria-label={`Remove ${f.displayName}`}
                  onClick={() => removeFriend(f.id)}
                >
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && <AddFriendModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}
