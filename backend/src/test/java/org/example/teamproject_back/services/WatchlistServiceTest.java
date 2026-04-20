package org.example.teamproject_back.services;

import org.example.teamproject_back.model.MovieEntity;
import org.example.teamproject_back.model.MovieStatus;
import org.example.teamproject_back.repository.MovieRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WatchlistServiceTest {
    @Mock
    private MovieRepository movieRepository;

    @InjectMocks
    private WatchlistService watchlistService;

    @Test
    void addToWatchlist_shouldSaveMovie() {
        MovieEntity movie = new MovieEntity(
                "tt0133093",
                "The Matrix",
                "1999",
                "poster-url",
                MovieStatus.WATCHLIST
        );

        when(movieRepository.save(movie)).thenReturn(movie);

        MovieEntity result = watchlistService.addToWatchlist(movie);

        assertEquals("tt0133093", result.getImdbId());
        assertEquals("The Matrix", result.getTitle());
        assertEquals(MovieStatus.WATCHLIST, result.getStatus());
        verify(movieRepository).save(movie);
    }
    @Test
    void getWatchlist_shouldReturnAllMovies() {
        List<MovieEntity> movies = List.of(
                new MovieEntity("tt0133093", "The Matrix", "1999", "poster1", MovieStatus.WATCHLIST),
                new MovieEntity("tt0111161", "The Shawshank Redemption", "1994", "poster2", MovieStatus.WATCHLIST)
        );

        when(movieRepository.findAll()).thenReturn(movies);

        List<MovieEntity> result = watchlistService.getWatchlist();

        assertEquals(2, result.size());
        assertEquals("The Matrix", result.get(0).getTitle());
        assertEquals("The Shawshank Redemption", result.get(1).getTitle());
        verify(movieRepository).findAll();
    }
    @Test
    void updateStatus_shouldUpdateMovieStatus() {
        MovieEntity existingMovie = new MovieEntity(
                "tt0133093",
                "The Matrix",
                "1999",
                "poster-url",
                MovieStatus.WATCHLIST
        );

        MovieEntity updatedMovie = new MovieEntity(
                "tt0133093",
                "The Matrix",
                "1999",
                "poster-url",
                MovieStatus.WATCHING
        );

        when(movieRepository.findByImdbId("tt0133093")).thenReturn(Optional.of(existingMovie));
        when(movieRepository.save(existingMovie)).thenReturn(updatedMovie);

        MovieEntity result = watchlistService.updateStatus("tt0133093", MovieStatus.WATCHING);

        assertEquals(MovieStatus.WATCHING, result.getStatus());
        verify(movieRepository).findByImdbId("tt0133093");
    }
    @Test
    void updateStatus_shouldThrowException_whenMovieNotFound() {
        when(movieRepository.findByImdbId("tt9999999")).thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> watchlistService.updateStatus("tt9999999", MovieStatus.WATCHED)
        );

        assertEquals("Movie not found", exception.getMessage());
        verify(movieRepository).findByImdbId("tt9999999");
        verify(movieRepository, never()).save(any());
    }
    @Test
    void removeFromWatchlist_shouldDeleteMovie() {
        MovieEntity movie = new MovieEntity(
                "tt0133093",
                "The Matrix",
                "1999",
                "poster-url",
                MovieStatus.WATCHLIST
        );

        when(movieRepository.findByImdbId("tt0133093")).thenReturn(Optional.of(movie));

        watchlistService.removeFromWatchlist("tt0133093");

        verify(movieRepository).findByImdbId("tt0133093");
        verify(movieRepository).delete(movie);
    }
}