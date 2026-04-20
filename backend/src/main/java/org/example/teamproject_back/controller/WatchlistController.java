package org.example.teamproject_back.controller;

import org.example.teamproject_back.services.WatchlistService;
import org.example.teamproject_back.model.MovieEntity;
import org.example.teamproject_back.model.MovieStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/watchlist")
public class WatchlistController {

    private final WatchlistService watchlistService;

    public WatchlistController(WatchlistService watchlistService) {
        this.watchlistService = watchlistService;
    }

    @PostMapping
    public MovieEntity addMovie(@RequestBody MovieEntity movie) {
        return watchlistService.addToWatchlist(movie);
    }

    @GetMapping
    public List<MovieEntity> getWatchlist() {
        return watchlistService.getWatchlist();
    }

    @PutMapping("/{imdbId}")
    public MovieEntity updateStatus(@PathVariable String imdbId, @RequestParam MovieStatus status) {
        return watchlistService.updateStatus(imdbId, status);
    }

    @DeleteMapping("/{imdbId}")
    public void deleteMovie(@PathVariable String imdbId) {
        watchlistService.removeFromWatchlist(imdbId);
    }
}
