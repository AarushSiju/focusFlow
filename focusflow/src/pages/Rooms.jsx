import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import RoomCard from '../components/RoomCard';
import CreateRoomModal from '../components/CreateRoomModal';
import { PlusIcon, BoltIcon } from '../components/Icons';

export default function Rooms() {
  const { rooms } = useApp();
  const navigate = useNavigate();
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState('all');

  const filtered = rooms.filter((r) => {
    if (filter === 'all') return true;
    if (filter === 'mine') return r.createdByMe;
    return r.privacy === filter;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Focus rooms</h2>
          <p>Join others working alongside you, or start your own.</p>
        </div>
        <div className="page-header__actions">
          <button className="btn btn--ghost" onClick={() => navigate('/session/solo')}>
            <BoltIcon /> Solo focus
          </button>
          <button className="btn btn--primary" onClick={() => setShowCreate(true)}>
            <PlusIcon /> Create room
          </button>
        </div>
      </div>

      <div className="pill-toggle" style={{ marginBottom: 22 }}>
        <button className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'public' ? 'is-active' : ''} onClick={() => setFilter('public')}>Public</button>
        <button className={filter === 'private' ? 'is-active' : ''} onClick={() => setFilter('private')}>Private</button>
        <button className={filter === 'mine' ? 'is-active' : ''} onClick={() => setFilter('mine')}>Created by me</button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state card card-pad">
          <h4>No rooms here yet</h4>
          <p>Create a room to bring people together, or switch filters to see more.</p>
        </div>
      ) : (
        <div className="room-grid">
          {filtered.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      )}

      {showCreate && <CreateRoomModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}
