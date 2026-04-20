package org.example.teamproject_back.services;

import org.example.teamproject_back.model.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Collections;
import java.util.List;

@Service
public class MovieService {


    private final RestClient omdbRestClient; // externe API -macht HTTP Requests
    private final String apiKey;

    public MovieService(
            RestClient omdbRestClient,
            @Value("${omdb.api.key}") String apiKey
    ) {
        this.omdbRestClient = omdbRestClient;
        this.apiKey = apiKey;
    }

    public List<MovieSearchDto> getFilmsByName(String name) {
        MovieResponse response = omdbRestClient.get()
                .uri(uriBuilder -> uriBuilder
                        .queryParam("apikey", apiKey)
                        .queryParam("s", name)
                        .build())
                .retrieve()
                .body(MovieResponse.class);

        if (response == null || response.search() == null) {
            return Collections.emptyList();
        }
        return response.search().stream()
                .toList();
    }

    public MovieDetailsDto getFilmByName(String name) {
        return omdbRestClient.get()
                .uri(uriBuilder -> uriBuilder
                        .queryParam("apikey", apiKey)
                        .queryParam("t", name)
                        .build())
                .retrieve()
                .body(MovieDetailsDto.class);
    }



}
