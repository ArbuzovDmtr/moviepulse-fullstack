package org.example.teamproject_back.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public record MovieResponse(
        @JsonProperty("Search") List<MovieSearchDto> search,
        @JsonProperty("totalResults") String totalResults,
        @JsonProperty("Response") String response,
        @JsonProperty("Error") String error
) {
}