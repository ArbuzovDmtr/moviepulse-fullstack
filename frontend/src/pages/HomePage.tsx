import { useEffect, useState } from 'react';
import { MovieDetail } from '../types';
import { getMoviesByTitles, DEFAULT_TITLES } from '../services/omdb';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import './HomePage.css';

interface HomePageProps {
  onMovieClick: (title: string) => void;
}

export default function HomePage({ onMovieClick }: HomePageProps) {
  const [movies,  setMovies]  = useState<MovieDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getMoviesByTitles(DEFAULT_TITLES)
      .then(results => {
        if (!cancelled) {
          if (results.length === 0) setError('Could not load movies. Is the backend running?');
          setMovies(results);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Could not connect to backend.');
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  const trending = movies.slice(0, 5);
  const popular  = movies.slice(5);
  const hero     = movies[0];

  if (!loading && error) {
    return (
      <div style={{ padding:'80px 32px', textAlign:'center', color:'var(--text-muted)' }}>
        <div style={{ fontSize:32, marginBottom:16 }}>⚠️</div>
        <div style={{ fontSize:16, marginBottom:8, color:'var(--text)' }}>Backend not reachable</div>
        <div style={{ fontSize:13 }}>Make sure the Spring Boot server is running on port 8080</div>
        <div style={{ fontSize:12, marginTop:8 }}>
          <code style={{ color:'var(--accent)' }}>mvn spring-boot:run</code>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      {loading
        ? <div className="home-page__hero-skeleton" />
        : hero ? <Hero movie={hero} onViewDetails={onMovieClick} /> : null
      }
      <MovieRow title="Trending Now"   movies={trending} loading={loading} onMovieClick={onMovieClick} />
      <MovieRow title="Popular Movies" movies={popular}  loading={loading} onMovieClick={onMovieClick} />
    </div>
  );
}
