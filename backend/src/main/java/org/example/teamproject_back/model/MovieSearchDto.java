package org.example.teamproject_back.model;

import com.fasterxml.jackson.annotation.JsonProperty;
//für Liste

public record MovieSearchDto(
        @JsonProperty("Title") String title,
        @JsonProperty("Year") String year,
        @JsonProperty("imdbID") String imdbId,
        @JsonProperty("Type") String type,
        @JsonProperty("Poster") String poster
) {
}
