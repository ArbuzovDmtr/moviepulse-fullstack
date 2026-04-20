package org.example.teamproject_back.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;


@Data
@Document(collection = "watchlist") //DB Objekt (MongoDB)
public class MovieEntity {

    //private String id;
    @Id
    private String imdbId;
    private String title;
    private String year;
    private String poster;
    private MovieStatus status;

    public MovieEntity() {}

    // constructor
    public MovieEntity(String imdbId, String title, String year, String poster, MovieStatus status) {
        this.imdbId = imdbId;
        this.title = title;
        this.year = year;
        this.poster = poster;
        this.status = status;
    }

}
