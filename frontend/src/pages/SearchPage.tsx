import { useEffect, useState, useCallback } from 'react';
import { Movie } from '../types';
import { searchMovies } from '../services/omdb';
import MovieCard from '../components/MovieCard';
import Skeleton from '../components/Skeleton';
import './SearchPage.css';
import '../components/Button.css';

interface SearchPageProps {
  query:        string;
  onMovieClick: (title: string) => void;
}

export default function SearchPage({ query, onMovieClick }: SearchPageProps) {
  const [movies,  setMovies]  = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');
  const [visible, setVisible] = useState(10);

  useEffect(() => {
    let cancelled = false;
    setMovies([]); setError(''); setLoading(true); setVisible(10);
    searchMovies(query)
      .then(data => {
        if (cancelled) return;
        if (Array.isArray(data) && data.length > 0) setMovies(data);
        else setError('No results found.');
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) { setError('Something went wrong.'); setLoading(false); }
      });
    return () => { cancelled = true; };
  }, [query]);

  const loadMore = useCallback(() => setVisible(v => v + 10), []);
  const shown    = movies.slice(0, visible);
  const hasMore  = visible < movies.length;

  return (
    <div className="search-page">
      <div className="search-page__header">
        <h1 className="search-page__title">
          Results for <span>"{query}"</span>
        </h1>
        {!loading && !error && (
          <div className="search-page__count">{movies.length} movies found</div>
        )}
      </div>

      {!loading && !error && (
        <div className="search-page__toolbar">
          <div className="search-page__filters">
            <button className="btn btn--ghost btn--sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
              Filters
            </button>
            <button className="btn btn--ghost btn--sm">Year</button>
            <button className="btn btn--ghost btn--sm">Genre</button>
          </div>
          <button className="btn btn--ghost btn--sm" onClick={() => setVisible(10)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
              <line x1="18" y1="6" x2="6"  y2="18"/>
              <line x1="6"  y1="6" x2="18" y2="18"/>
            </svg>
            Clear
          </button>
        </div>
      )}

      {!loading && error && (
        <div className="search-page__empty">
          <div className="search-page__empty-icon">🎬</div>
          <div className="search-page__empty-title">No results found</div>
          <div className="search-page__empty-text">Try a different search term.</div>
        </div>
      )}

      {!error && (
        <div className="search-page__grid">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => (
                <Skeleton key={i} variant="card-grid" />
              ))
            : shown.map((movie, index) => (
                <MovieCard
                  key={movie.imdbID || `movie-${index}`}
                  movie={movie}
                  variant="grid"
                  onClick={() => onMovieClick(movie.Title)}
                />
              ))
          }
        </div>
      )}

      {!loading && !error && hasMore && (
        <button className="search-page__load-more" onClick={loadMore}>
          Load More ({visible} / {movies.length})
        </button>
      )}
    </div>
  );
}
