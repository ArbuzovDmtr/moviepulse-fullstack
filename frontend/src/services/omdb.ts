import { Movie, MovieDetail } from '../types';

const BASE = '/api';

// GET /api/search?name=batman
export async function searchMovies(name: string): Promise<Movie[]> {
  const res = await fetch(`${BASE}/search?name=${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  const data = await res.json();
  // backend returns array directly
  return Array.isArray(data) ? data : [];
}

// GET /api/movies/{name} — name must be URL encoded
export async function getMovieByTitle(name: string): Promise<MovieDetail | null> {
  try {
    const res = await fetch(`${BASE}/movies/${encodeURIComponent(name)}`);
    if (!res.ok) return null;
    const data: MovieDetail = await res.json();
    return data.Response === 'True' ? data : null;
  } catch {
    return null;
  }
}

// GET /api/movies/{imdbID} — fetch by imdbID directly (more reliable than title)
export async function getMovieById(imdbId: string): Promise<MovieDetail | null> {
  try {
    const res = await fetch(`${BASE}/movies/${encodeURIComponent(imdbId)}`);
    if (!res.ok) return null;
    const data: MovieDetail = await res.json();
    return data.Response === 'True' ? data : null;
  } catch {
    return null;
  }
}

export async function getMoviesByTitles(titles: string[]): Promise<MovieDetail[]> {
  const results = await Promise.allSettled(titles.map(t => getMovieByTitle(t)));
  return results
    .filter((r): r is PromiseFulfilledResult<MovieDetail | null> => r.status === 'fulfilled')
    .map(r => r.value)
    .filter((m): m is MovieDetail => m !== null);
}

export const DEFAULT_TITLES = [
  'Inception', 'The Dark Knight', 'Interstellar',
  'Fight Club', 'Forrest Gump', 'The Godfather',
  'Pulp Fiction', 'The Matrix', 'Goodfellas', 'Parasite',
];
