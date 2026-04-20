import './Skeleton.css';

type SkeletonVariant = 'card' | 'card-grid' | 'text' | 'text-sm' | 'title' | 'poster';

interface SkeletonProps {
  variant?:   SkeletonVariant;
  className?: string;
  style?:     React.CSSProperties;
}

export default function Skeleton({ variant, className = '', style }: SkeletonProps) {
  const cls = ['skeleton', variant ? `skeleton--${variant}` : '', className]
    .filter(Boolean).join(' ');
  return <div className={cls} style={style} aria-hidden="true" />;
}
