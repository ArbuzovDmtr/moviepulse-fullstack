import './CastAvatar.css';

interface CastAvatarProps {
  name:   string;
  role?:  string;
}

export default function CastAvatar({ name, role }: CastAvatarProps) {
  return (
    <div className="cast-avatar">
      <div className="cast-avatar__circle">
        {name.trim()[0]?.toUpperCase() ?? '?'}
      </div>
      <div className="cast-avatar__name">{name}</div>
      {role && <div className="cast-avatar__role">{role}</div>}
    </div>
  );
}
