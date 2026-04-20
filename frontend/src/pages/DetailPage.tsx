import { useEffect, useState } from 'react';
import { MovieDetail, WatchlistMovie, MovieStatus } from '../types';
import { getMovieByTitle } from '../services/omdb';
import {
  addToWatchlist,
  removeFromWatchlist,
  updateWatchlistStatus,
  getWatchlist,
} from '../services/watchlist';
import Tag from '../components/Tag';
import CastAvatar from '../components/CastAvatar';
import Skeleton from '../components/Skeleton';
import './DetailPage.css';
import '../components/Button.css';

interface DetailPageProps {
  movieTitle: string;
  onBack:     () => void;
}

const STATUS_LABELS: Record<MovieStatus, string> = {
  WATCHLIST: 'In Watchlist',
  WATCHING:  'Watching',
  WATCHED:   'Watched',
};

export default function DetailPage({ movieTitle, onBack }: DetailPageProps) {
  const [movie,          setMovie]          = useState<MovieDetail | null>(null);
  const [loading,        setLoading]        = useState(true);
  const [error,          setError]          = useState('');
  const [watchlistEntry, setWatchlistEntry] = useState<WatchlistMovie | null>(null);
  const [saving,         setSaving]         = useState(false);
  const [wlError,        setWlError]        = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true); setMovie(null); setError(''); setWatchlistEntry(null);

    getMovieByTitle(movieTitle)
      .then(data => {
        if (cancelled) return;
        if (data) {
          setMovie(data);
        } else {
          setError('Could not load movie details.');
        }
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) { setError('Could not load movie details.'); setLoading(false); }
      });

    return () => { cancelled = true; };
  }, [movieTitle]);

  // Check watchlist after movie loads
  useEffect(() => {
    if (!movie) return;
    getWatchlist()
      .then(list => {
        const found = list.find(m => m.imdbId === movie.imdbID) ?? null;
        setWatchlistEntry(found);
      })
      .catch(() => {});
  }, [movie]);

  const handleAddToWatchlist = async () => {
    if (!movie || saving) return;
    setSaving(true); setWlError('');
    try {
      const entry: WatchlistMovie = {
        imdbId: movie.imdbID,
        title:  movie.Title,
        year:   movie.Year,
        poster: movie.Poster,
        status: 'WATCHLIST',
      };
      const saved = await addToWatchlist(entry);
      setWatchlistEntry(saved);
    } catch (e: unknown) {
      setWlError(e instanceof Error ? e.message : 'Already in watchlist');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (newStatus: MovieStatus) => {
    if (!movie || saving) return;
    setSaving(true); setWlError('');
    try {
      const updated = await updateWatchlistStatus(movie.imdbID, newStatus);
      setWatchlistEntry(updated);
    } catch (e: unknown) {
      setWlError(e instanceof Error ? e.message : 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    if (!movie || saving) return;
    setSaving(true); setWlError('');
    try {
      await removeFromWatchlist(movie.imdbID);
      setWatchlistEntry(null);
    } catch (e: unknown) {
      setWlError(e instanceof Error ? e.message : 'Failed to remove');
    } finally {
      setSaving(false);
    }
  };

  const genres    = movie?.Genre?.split(',').map(g => g.trim()).filter(Boolean) ?? [];
  const cast      = movie?.Actors?.split(',').map(a => a.trim()).filter(Boolean) ?? [];
  const hasPoster = movie?.Poster && movie.Poster !== 'N/A';

  return (
    <div className="detail-page">
      <button className="detail-page__back" onClick={onBack}>
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Back
      </button>

      {/* Loading */}
      {loading && (
        <div className="detail-page__body">
          <Skeleton variant="poster" />
          <div style={{ display:'flex', flexDirection:'column', gap:14, paddingTop:8 }}>
            <Skeleton variant="title" />
            <Skeleton variant="text" />
            <Skeleton variant="text" style={{ width:'100%' }} />
            <Skeleton variant="text" style={{ width:'75%' }} />
            <Skeleton variant="text-sm" />
          </div>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <p style={{ padding:'60px 32px', textAlign:'center', color:'var(--text-muted)', fontSize:14 }}>
          {error}
        </p>
      )}

      {/* Content */}
      {!loading && movie && (
        <div className="detail-page__body">
          <div>
            {hasPoster
              ? <img
                  className="detail-page__poster"
                  src={movie.Poster}
                  alt={movie.Title}
                  referrerPolicy="no-referrer"
                />
              : <div className="detail-page__poster-placeholder">No Poster</div>
            }
          </div>

          <div>
            <h1 className="detail-page__title">{movie.Title}</h1>

            <div className="detail-page__meta">
              <div className="detail-page__meta-rating">
                <svg viewBox="0 0 24 24" width="15" height="15">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                {movie.imdbRating}/10
              </div>
              <div className="detail-page__meta-sep"/>
              <span className="detail-page__meta-item">{movie.Year}</span>
              <div className="detail-page__meta-sep"/>
              <span className="detail-page__meta-item">{movie.Rated}</span>
              <div className="detail-page__meta-sep"/>
              <span className="detail-page__meta-item">⏱ {movie.Runtime}</span>
            </div>

            <div className="detail-page__tags">
              {genres.map((g, i) => <Tag key={g} label={g} accent={i === 0} />)}
            </div>

            {/* Watchlist actions */}
            <div className="detail-page__actions">
              {!watchlistEntry ? (
                <button className="btn btn--ghost" onClick={handleAddToWatchlist} disabled={saving}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                  </svg>
                  {saving ? 'Saving…' : '+ Add to Watchlist'}
                </button>
              ) : (
                <>
                  <button
                    className={`btn ${watchlistEntry.status === 'WATCHING' ? 'btn--ghost-accent' : 'btn--ghost'}`}
                    onClick={() => handleStatusChange('WATCHING')}
                    disabled={saving}
                  >
                    ▶ {watchlistEntry.status === 'WATCHING' ? 'Watching' : 'Mark Watching'}
                  </button>
                  <button
                    className={`btn ${watchlistEntry.status === 'WATCHED' ? 'btn--ghost-accent' : 'btn--ghost'}`}
                    onClick={() => handleStatusChange('WATCHED')}
                    disabled={saving}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {watchlistEntry.status === 'WATCHED' ? 'Watched' : 'Mark Watched'}
                  </button>
                  <button
                    className="btn btn--ghost"
                    onClick={handleRemove}
                    disabled={saving}
                    style={{ color:'var(--text-muted)' }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6"  y1="6" x2="18" y2="18"/>
                    </svg>
                    Remove
                  </button>
                </>
              )}
            </div>

            {watchlistEntry && (
              <div style={{ marginBottom:16 }}>
                <span className="tag tag--accent">{STATUS_LABELS[watchlistEntry.status]}</span>
              </div>
            )}

            {wlError && (
              <p style={{ fontSize:12, color:'#e05', marginBottom:12 }}>{wlError}</p>
            )}

            <div className="detail-page__divider"/>
            <div className="detail-page__section-title">Plot</div>
            <p className="detail-page__plot">{movie.Plot}</p>

            <div className="detail-page__info-grid">
              {([
                ['Director',  movie.Director],
                ['Writer',    movie.Writer?.split(',')[0]],
                ['Language',  movie.Language],
                ['Country',   movie.Country],
                ['Awards',    movie.Awards],
                ['Metascore', movie.Metascore],
              ] as [string, string][]).map(([label, value]) => (
                <div key={label}>
                  <div className="detail-page__info-label">{label}</div>
                  <div className="detail-page__info-value">{value || 'N/A'}</div>
                </div>
              ))}
            </div>

            {cast.length > 0 && (
              <>
                <div className="detail-page__divider"/>
                <div className="detail-page__section-title">Cast</div>
                <div className="cast-list">
                  {cast.map(name => <CastAvatar key={name} name={name} />)}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
