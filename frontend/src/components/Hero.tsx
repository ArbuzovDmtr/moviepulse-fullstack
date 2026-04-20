import { MovieDetail } from '../types';
import './Hero.css';

interface HeroProps {
  movie:         MovieDetail;
  onViewDetails: (title: string) => void;
}

export default function Hero({ movie, onViewDetails }: HeroProps) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A';

  return (
    <section className="hero">
      {hasPoster && (
        <div className="hero__backdrop" style={{ backgroundImage: `url(${movie.Poster})` }} />
      )}
      <div className="hero__gradient" />

      <div className="hero__content">
        <div className="hero__badge">
          <svg viewBox="0 0 24 24" fill="var(--accent)" width="11" height="11">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
          Featured
        </div>

        <h1 className="hero__title">{movie.Title}</h1>

        <div className="hero__meta">
          <div className="hero__meta-rating">
            <svg viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {movie.imdbRating}/10
          </div>
          <div className="hero__meta-dot"/>
          <span>{movie.Year}</span>
          <div className="hero__meta-dot"/>
          <span>{movie.Rated}</span>
          <div className="hero__meta-dot"/>
          <span>{movie.Runtime}</span>
        </div>

        <p className="hero__plot">{movie.Plot}</p>

        <div className="hero__actions">
          <button className="btn btn--primary" onClick={() => onViewDetails(movie.Title)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="10 8 16 12 10 16 10 8" fill="white" stroke="none"/>
            </svg>
            View Details
          </button>
          <button className="btn btn--ghost">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
            Watchlist
          </button>
        </div>
      </div>
    </section>
  );
}
