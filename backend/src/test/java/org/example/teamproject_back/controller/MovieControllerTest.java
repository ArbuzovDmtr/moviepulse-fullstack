package org.example.teamproject_back.controller;

import org.example.teamproject_back.model.MovieDetailsDto;
import org.example.teamproject_back.model.MovieSearchDto;
import org.example.teamproject_back.services.MovieService;

import org.junit.jupiter.api.Test;


import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.mockito.Mockito.*;

import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;


@WebMvcTest(MovieController.class)
class MovieControllerTest {

    @Autowired
    private MockMvc mockMvc;
    @MockitoBean
    private MovieService movieService;


    @Test
    void getFilmsByName_shouldReturnMovies() throws Exception {
        List<MovieSearchDto> listOfMovies= List.of(new MovieSearchDto("test","1999","tt1111111","movie","poster1"),
                new MovieSearchDto("test2","2000","tt1111112","movie","poster2"));

        when(movieService.getFilmsByName("test")).thenReturn(listOfMovies);

        mockMvc.perform(get("/api/search").param("name", "test"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].Title").value("test"))
                .andExpect(jsonPath("$[1].Title").value("test2"));
    }

    @Test
    void getFilmByName_shouldReturnMovie() throws Exception {
        MovieDetailsDto dto= new MovieDetailsDto(
                "test",
                "1999",
                "10",
                "1999",
                "4:20",
                "action",
                "M. Mustermann",
                "M.Mustermann",
                "Brad Pitt, Leonardo DiCaprio",
                "Artificial intelligent have taken over all the work from humans",
                "English",
                "USA",
                "all",
                "poster1",
                List.of(),
                "89/100",
                "1000/10",
                "5/5",
                "tt1111111",
                "N/A",
                "sadsad"
        );
        when(movieService.getFilmByName("test")).thenReturn(dto);

        mockMvc.perform(get("/api/movies/test"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.Title").value("test"))
                .andExpect(jsonPath("$.imdbID").value("tt1111111"));
    }

}




