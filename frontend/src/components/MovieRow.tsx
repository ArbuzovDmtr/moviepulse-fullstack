import { MovieDetail } from '../types';
import MovieCard from './MovieCard';
import Skeleton from './Skeleton';
import './MovieRow.css';

interface MovieRowProps {
  title:        string;
  movies:       MovieDetail[];
  loading?:     boolean;
  onMovieClick: (title: string) => void;
}

export default function MovieRow({ title, movies, loading, onMovieClick }: MovieRowProps) {
  return (
    <section className="movie-row">
      <div className="movie-row__header">
        <h2 className="movie-row__title">{title}</h2>
      </div>
      <div className="movie-row__scroll">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} variant="card" />)
          : movies.map(m => (
              <MovieCard
                key={m.imdbID}
                movie={m}
                variant="row"
                onClick={onMovieClick}
              />
            ))
        }
      </div>
    </section>
  );
}
