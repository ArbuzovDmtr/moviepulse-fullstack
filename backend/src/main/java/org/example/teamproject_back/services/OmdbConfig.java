package org.example.teamproject_back.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;
//erstellt HTTP Client-zentral konfiguriert

@Configuration
public class OmdbConfig {

    @Bean
    public RestClient omdbRestClient(@Value("${omdb.api.url}") String baseUrl) {
        return RestClient.builder()
                .baseUrl(baseUrl)
                .build();
    }
}
