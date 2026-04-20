import { WatchlistMovie, MovieStatus } from '../types';

const BASE = '/api/watchlist';

// GET /api/watchlist
export async function getWatchlist(): Promise<WatchlistMovie[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error(`Failed to fetch watchlist: ${res.status}`);
  return res.json();
}

// POST /api/watchlist  body: { imdbId, title, year, poster, status }
export async function addToWatchlist(movie: WatchlistMovie): Promise<WatchlistMovie> {
  const res = await fetch(BASE, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(movie),
  });
  if (!res.ok) throw new Error(`Failed to add to watchlist: ${res.status}`);
  return res.json();
}

// PUT /api/watchlist/{imdbId}?status=WATCHED
export async function updateWatchlistStatus(
  imdbId: string,
  status: MovieStatus,
): Promise<WatchlistMovie> {
  const res = await fetch(`${BASE}/${encodeURIComponent(imdbId)}?status=${status}`, {
    method: 'PUT',
  });
  if (!res.ok) throw new Error(`Failed to update status: ${res.status}`);
  return res.json();
}

// DELETE /api/watchlist/{imdbId}
export async function removeFromWatchlist(imdbId: string): Promise<void> {
  const res = await fetch(`${BASE}/${encodeURIComponent(imdbId)}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error(`Failed to remove from watchlist: ${res.status}`);
}
