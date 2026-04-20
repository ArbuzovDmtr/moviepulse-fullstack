package org.example.teamproject_back.services;


import org.example.teamproject_back.model.MovieEntity;
import org.example.teamproject_back.model.MovieStatus;
import org.example.teamproject_back.repository.MovieRepository;
import org.springframework.stereotype.Service;

import java.util.List;
//DB Logik

@Service
public class WatchlistService {

    private final MovieRepository movieRepository;

    public WatchlistService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    public MovieEntity addToWatchlist(MovieEntity movie) {
        if (movieRepository.findByImdbId(movie.getImdbId()).isPresent()) {
            throw new RuntimeException("Movie is already in Watchlist");
        }
        return movieRepository.save(movie);
    }

    public List<MovieEntity> getWatchlist() {
        return movieRepository.findAll();
    }

    public MovieEntity updateStatus(String imdbId, MovieStatus status) {
        MovieEntity movie = movieRepository.findByImdbId(imdbId)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        movie.setStatus(status);
        return movieRepository.save(movie);
    }

    public void removeFromWatchlist(String imdbId) {
        MovieEntity movie = movieRepository.findByImdbId(imdbId)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        movieRepository.delete(movie);
    }
}
