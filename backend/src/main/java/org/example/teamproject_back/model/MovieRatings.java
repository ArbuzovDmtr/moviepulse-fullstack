package org.example.teamproject_back.model;


import com.fasterxml.jackson.annotation.JsonProperty;

public record MovieRatings(
        @JsonProperty("Source")String source,
        @JsonProperty("Value")String value
) {
}
