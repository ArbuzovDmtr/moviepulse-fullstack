import './Tag.css';

interface TagProps {
  label:   string;
  accent?: boolean;
}

export default function Tag({ label, accent = false }: TagProps) {
  return (
    <span className={`tag${accent ? ' tag--accent' : ''}`}>{label}</span>
  );
}
