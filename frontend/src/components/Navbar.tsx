import { useState, useRef, useEffect } from 'react';
import './Navbar.css';

interface NavbarProps {
  onSearch:        (query: string) => void;
  onLogoClick:     () => void;
  onWatchlistClick: () => void;
  initialQuery?:   string;
  isWatchlist?:    boolean;
}

export default function Navbar({
  onSearch,
  onLogoClick,
  onWatchlistClick,
  initialQuery = '',
  isWatchlist  = false,
}: NavbarProps) {
  const [value, setValue] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setValue(initialQuery); }, [initialQuery]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) { onSearch(value.trim()); inputRef.current?.blur(); }
    if (e.key === 'Escape')               { setValue(''); inputRef.current?.blur(); }
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <button className="navbar__logo" onClick={onLogoClick}>
        <div className="navbar__logo-icon">
          <svg viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h8M14 15l5 3-5 3V15z"
              stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        </div>
        <span className="navbar__logo-text">MoviePulse</span>
      </button>

      {/* Search */}
      <div className="navbar__search">
        <span className="navbar__search-icon">
          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>
        <input
          ref={inputRef}
          className={`navbar__input${value ? ' navbar__input--active' : ''}`}
          type="text"
          placeholder="Search movies..."
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        {value && (
          <button className="navbar__clear" onClick={() => setValue('')} aria-label="Clear">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
              <line x1="18" y1="6"  x2="6"  y2="18" />
              <line x1="6"  y1="6"  x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Watchlist button */}
      <button
        className={`navbar__watchlist-btn${isWatchlist ? ' navbar__watchlist-btn--active' : ''}`}
        onClick={onWatchlistClick}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
        My Watchlist
      </button>
    </nav>
  );
}
