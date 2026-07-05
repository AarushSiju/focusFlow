import { useNavigate } from 'react-router-dom';
import { GlobeIcon, LockIcon, UsersCountIcon } from './Icons';

export default function RoomCard({ room }) {
  const navigate = useNavigate();

  return (
    <div className="room-card card">
      <div className="room-card__top">
        <span className={`badge ${room.privacy === 'private' ? 'badge--private' : 'badge--public'}`}>
          {room.privacy === 'private' ? <LockIcon /> : <GlobeIcon />}
          {room.privacy === 'private' ? 'Private' : 'Public'}
        </span>
        <span className="room-card__members">
          <UsersCountIcon /> {room.members}
        </span>
      </div>
      <h3 className="room-card__name">{room.name}</h3>
      <p className="room-card__topic">{room.topic}</p>
      <p className="room-card__host">Hosted by @{room.host}</p>
      <button className="btn btn--primary btn--full" onClick={() => navigate(`/session/${room.id}`)}>
        Join room
      </button>
    </div>
  );
}
