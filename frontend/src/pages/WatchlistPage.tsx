import { useEffect, useState, useCallback } from 'react';
import { WatchlistMovie, MovieStatus } from '../types';
import {
  getWatchlist,
  removeFromWatchlist,
  updateWatchlistStatus,
} from '../services/watchlist';
import Skeleton from '../components/Skeleton';
import './WatchlistPage.css';
import '../components/Button.css';

type FilterTab = 'ALL' | MovieStatus;

const TABS: { key: FilterTab; label: string }[] = [
  { key: 'ALL',       label: 'All'       },
  { key: 'WATCHLIST', label: 'Watchlist' },
  { key: 'WATCHING',  label: 'Watching'  },
  { key: 'WATCHED',   label: 'Watched'   },
];

const STATUS_BADGE: Record<MovieStatus, string> = {
  WATCHLIST: 'Watchlist',
  WATCHING:  'Watching',
  WATCHED:   'Watched',
};

interface WatchlistPageProps {
  onMovieClick: (title: string) => void;
}

export default function WatchlistPage({ onMovieClick }: WatchlistPageProps) {
  const [movies,  setMovies]  = useState<WatchlistMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');
  const [tab,     setTab]     = useState<FilterTab>('ALL');

  const load = useCallback(() => {
    setLoading(true); setError('');
    getWatchlist()
      .then(data  => { setMovies(data); setLoading(false); })
      .catch(() => { setError('Could not load watchlist.'); setLoading(false); });
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleStatusChange = async (imdbId: string, status: MovieStatus) => {
    try {
      const updated = await updateWatchlistStatus(imdbId, status);
      setMovies(prev => prev.map(m => m.imdbId === imdbId ? updated : m));
    } catch { /* silent */ }
  };

  const handleRemove = async (imdbId: string) => {
    try {
      await removeFromWatchlist(imdbId);
      setMovies(prev => prev.filter(m => m.imdbId !== imdbId));
    } catch { /* silent */ }
  };

  const counts: Record<FilterTab, number> = {
    ALL:       movies.length,
    WATCHLIST: movies.filter(m => m.status === 'WATCHLIST').length,
    WATCHING:  movies.filter(m => m.status === 'WATCHING').length,
    WATCHED:   movies.filter(m => m.status === 'WATCHED').length,
  };

  const filtered = tab === 'ALL' ? movies : movies.filter(m => m.status === tab);

  return (
    <div className="watchlist-page">
      {/* Header */}
      <div className="watchlist-page__header">
        <div>
          <h1 className="watchlist-page__title">My Watchlist</h1>
          {!loading && (
            <div className="watchlist-page__count">
              {movies.length} {movies.length === 1 ? 'movie' : 'movies'} saved
            </div>
          )}
        </div>
        <button className="btn btn--ghost btn--sm" onClick={load}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
            <polyline points="23 4 23 10 17 10"/>
            <path d="M20.49 15a9 9 0 1 1-.08-4.43"/>
          </svg>
          Refresh
        </button>
      </div>

      {/* Filter tabs */}
      <div className="watchlist-page__filters">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`watchlist-page__filter-btn${tab === t.key ? ' watchlist-page__filter-btn--active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            <span className="watchlist-page__filter-count">{counts[t.key]}</span>
          </button>
        ))}
      </div>

      {/* Error */}
      {!loading && error && (
        <div style={{ textAlign:'center', padding:'60px 0', color:'var(--text-muted)', fontSize:14 }}>
          {error}
        </div>
      )}

      {/* Grid */}
      <div className="watchlist-page__grid">
        {loading && Array.from({ length: 10 }).map((_, i) => (
          <Skeleton key={i} className="watchlist-page__skeleton" />
        ))}

        {!loading && !error && filtered.length === 0 && (
          <div className="watchlist-page__empty">
            <div className="watchlist-page__empty-icon">🎬</div>
            <div className="watchlist-page__empty-title">
              {tab === 'ALL'
                ? 'Your watchlist is empty'
                : `No movies with status "${STATUS_BADGE[tab as MovieStatus]}"`}
            </div>
            <div className="watchlist-page__empty-text">
              {tab === 'ALL'
                ? 'Search for movies and add them to your watchlist.'
                : 'Try a different filter.'}
            </div>
          </div>
        )}

        {!loading && !error && filtered.map(movie => (
          <WatchlistCard
            key={movie.imdbId}
            movie={movie}
            onClick={() => onMovieClick(movie.title)}
            onStatusChange={handleStatusChange}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}

/* ── WatchlistCard ───────────────────────────────────────────── */
interface WatchlistCardProps {
  movie:          WatchlistMovie;
  onClick:        () => void;
  onStatusChange: (imdbId: string, status: MovieStatus) => void;
  onRemove:       (imdbId: string) => void;
}

function WatchlistCard({ movie, onClick, onStatusChange, onRemove }: WatchlistCardProps) {
  const hasPoster = !!movie.poster && movie.poster !== 'N/A' && movie.poster.startsWith('http');

  const stopAndCall = (e: React.MouseEvent, fn: () => void) => {
    e.stopPropagation();
    fn();
  };

  return (
    <div className="wl-card" onClick={onClick}>
      {hasPoster
        ? <img className="wl-card__poster" src={movie.poster} alt={movie.title}
            loading="lazy" referrerPolicy="no-referrer" />
        : <div className="wl-card__poster-placeholder">No Poster</div>
      }

      <div className={`wl-card__status-badge wl-card__status-badge--${movie.status}`}>
        {STATUS_BADGE[movie.status]}
      </div>

      <div className="wl-card__actions">
        {movie.status !== 'WATCHING' && (
          <button className="wl-card__action-btn wl-card__action-btn--watching"
            onClick={e => stopAndCall(e, () => onStatusChange(movie.imdbId, 'WATCHING'))}>
            ▶ Mark Watching
          </button>
        )}
        {movie.status !== 'WATCHED' && (
          <button className="wl-card__action-btn wl-card__action-btn--watched"
            onClick={e => stopAndCall(e, () => onStatusChange(movie.imdbId, 'WATCHED'))}>
            ✓ Mark Watched
          </button>
        )}
        <button className="wl-card__action-btn wl-card__action-btn--remove"
          onClick={e => stopAndCall(e, () => onRemove(movie.imdbId))}>
          ✕ Remove
        </button>
      </div>

      <div className="wl-card__info">
        <div className="wl-card__title">{movie.title}</div>
        <div className="wl-card__year">{movie.year}</div>
      </div>
    </div>
  );
}
