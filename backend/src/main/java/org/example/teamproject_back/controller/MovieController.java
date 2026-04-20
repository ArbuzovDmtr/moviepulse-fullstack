package org.example.teamproject_back.controller;


import org.example.teamproject_back.services.MovieService;
import org.example.teamproject_back.model.MovieDetailsDto;
import org.example.teamproject_back.model.MovieSearchDto;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/")
public class MovieController {

    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping("/search")  //GET /api/search?name=batman
    public List<MovieSearchDto> getFilmsByName(@RequestParam String name) {
        return movieService.getFilmsByName(name);
    }

    @GetMapping("/movies/{name}")   //GET /api/movies/batman
    public MovieDetailsDto getFilmByName(@PathVariable String name) {
        return movieService.getFilmByName(name);
    }

    
}

