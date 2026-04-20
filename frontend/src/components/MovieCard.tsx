import { Movie, MovieDetail } from '../types';
import './MovieCard.css';

type CardMovie = Movie | MovieDetail;

interface MovieCardProps {
  movie:    CardMovie;
  onClick:  (title: string) => void;
  variant?: 'row' | 'grid';
}

export default function MovieCard({ movie, onClick, variant = 'row' }: MovieCardProps) {
  const title     = movie.Title;
  const year      = movie.Year;
  const poster    = movie.Poster;
  const rating    = 'imdbRating' in movie ? (movie as MovieDetail).imdbRating : undefined;
  const hasPoster = !!poster && poster !== 'N/A' && poster.startsWith('http');

  return (
    <div
      className={`movie-card${variant === 'grid' ? ' movie-card--grid' : ''}`}
      onClick={() => onClick(title)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(title)}
      aria-label={`View ${title}`}
    >
      {hasPoster && (
        <img
          className="movie-card__poster"
          src={poster}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      )}
      {!hasPoster && (
        <div className="movie-card__poster-placeholder">No Poster</div>
      )}

      {rating && rating !== 'N/A' && (
        <div className="movie-card__overlay">
          <div className="movie-card__overlay-rating">
            <svg viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {rating}
          </div>
        </div>
      )}

      <div className="movie-card__info">
        <div className="movie-card__title">{title}</div>
        <div className="movie-card__year">{year}</div>
      </div>
    </div>
  );
}
