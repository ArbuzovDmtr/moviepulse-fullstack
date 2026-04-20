package org.example.teamproject_back.repository;

import org.example.teamproject_back.model.MovieEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;


public interface MovieRepository extends MongoRepository<MovieEntity, String> {
    Optional<MovieEntity> findByImdbId(String imdbId);

}
