package org.example.teamproject_back.controller;

import org.example.teamproject_back.model.MovieEntity;
import org.example.teamproject_back.model.MovieStatus;

import org.example.teamproject_back.services.WatchlistService;
import org.junit.jupiter.api.Test;

import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;


import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(WatchlistController.class)
class WatchlistControllerTest {

    @Autowired
    MockMvc mockMvc;

    @MockitoBean
    WatchlistService watchlistService;

    @Test
    void addMovie_returnsSavedMovie() throws Exception {
        MovieEntity movie = new MovieEntity("tt123", "Batman", "2005", "poster.jpg", MovieStatus.WATCHLIST);

        when(watchlistService.addToWatchlist(Mockito.any())).thenReturn(movie);

        mockMvc.perform(post("/api/watchlist")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "imdbId": "tt123",
                                  "title": "Batman",
                                  "year": "2005",
                                  "poster": "poster.jpg",
                                  "status": "WATCHLIST"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Batman"));
    }

    @Test
    void getWatchlist_returnsList() throws Exception {
        List<MovieEntity> list = List.of(
                new MovieEntity("tt123", "Batman", "2005", "poster.jpg", MovieStatus.WATCHLIST)
        );

        when(watchlistService.getWatchlist()).thenReturn(list);

        mockMvc.perform(get("/api/watchlist"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].imdbId").value("tt123"));
    }

    @Test
    void updateStatus_returnsUpdatedMovie() throws Exception {
        MovieEntity updated = new MovieEntity("tt123", "Batman", "2005", "poster.jpg", MovieStatus.WATCHED);

        when(watchlistService.updateStatus("tt123", MovieStatus.WATCHED)).thenReturn(updated);

        mockMvc.perform(put("/api/watchlist/tt123?status=WATCHED"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("WATCHED"));
    }

    @Test
    void deleteMovie_returnsNoContent() throws Exception {
        mockMvc.perform(delete("/api/watchlist/tt123"))
                .andExpect(status().isOk());
    }
}


