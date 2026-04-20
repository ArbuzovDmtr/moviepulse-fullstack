package org.example.teamproject_back.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;
//für Details

public record MovieDetailsDto(
        @JsonProperty("Title")  String title,
        @JsonProperty("Year")   String year,
        @JsonProperty("Rated") String rated,
        @JsonProperty("Released") String released,
        @JsonProperty("Runtime")String runtime,
        @JsonProperty("Genre")String genre,
        @JsonProperty("Director") String director,
        @JsonProperty("Writer")String writer,
        @JsonProperty("Actors")String actors,
        @JsonProperty("Plot")String plot,
        @JsonProperty("Language")String language,
        @JsonProperty("Country")String country,
        @JsonProperty("Awards")String awards,
        @JsonProperty("Poster")String poster,
        @JsonProperty("Ratings")List<MovieRatings> ratings,
        @JsonProperty("Metascore")String metascore,
       @JsonProperty("imdbRating") String imdbRating,
        @JsonProperty("imdbVotes")String imdbVotes,
       @JsonProperty("imdbID") String imdbId,
        @JsonProperty("Type")String type,
       @JsonProperty("Response") String response) {
}
