import { useState } from 'react';
import Navbar         from './components/Navbar';
import HomePage       from './pages/HomePage';
import DetailPage     from './pages/DetailPage';
import SearchPage     from './pages/SearchPage';
import WatchlistPage  from './pages/WatchlistPage';
import './styles/global.css';

type View =
  | { type: 'home' }
  | { type: 'watchlist' }
  | { type: 'detail'; movieTitle: string; from: 'home' | 'search' | 'watchlist'; query?: string }
  | { type: 'search';  query: string };

export default function App() {
  const [view, setView] = useState<View>({ type: 'home' });

  const handleSearch = (query: string) =>
    setView({ type: 'search', query });

  const handleMovieClick = (movieTitle: string) =>
    setView(
      view.type === 'search'    ? { type: 'detail', movieTitle, from: 'search',    query: view.query } :
      view.type === 'watchlist' ? { type: 'detail', movieTitle, from: 'watchlist' } :
                                  { type: 'detail', movieTitle, from: 'home' }
    );

  const handleBack = () => {
    if (view.type === 'detail') {
      if (view.from === 'search'    && view.query) return setView({ type: 'search', query: view.query });
      if (view.from === 'watchlist')                return setView({ type: 'watchlist' });
    }
    setView({ type: 'home' });
  };

  const navbarQuery =
    view.type === 'search'                           ? view.query :
    view.type === 'detail' && view.from === 'search' ? (view.query ?? '') :
    '';

  return (
    <>
      <Navbar
        onSearch={handleSearch}
        onLogoClick={() => setView({ type: 'home' })}
        onWatchlistClick={() => setView({ type: 'watchlist' })}
        initialQuery={navbarQuery}
        isWatchlist={view.type === 'watchlist'}
      />

      {view.type === 'home'      && <HomePage      onMovieClick={handleMovieClick} />}
      {view.type === 'watchlist' && <WatchlistPage  onMovieClick={handleMovieClick} />}
      {view.type === 'search'    && <SearchPage     query={view.query} onMovieClick={handleMovieClick} />}
      {view.type === 'detail'    && <DetailPage     movieTitle={view.movieTitle} onBack={handleBack} />}
    </>
  );
}
