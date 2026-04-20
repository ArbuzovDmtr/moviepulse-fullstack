// ─── MovieSearchDto — Spring возвращает OMDb поля как есть ───
export interface Movie {
  imdbID: string;   // @JsonProperty("imdbID")
  Title:  string;   // @JsonProperty("Title")
  Year:   string;   // @JsonProperty("Year")
  Poster: string;   // @JsonProperty("Poster")
  Type:   string;   // @JsonProperty("Type")
}

// ─── MovieDetailsDto — аналогично с заглавной буквы ──────────
export interface MovieDetail {
  imdbID:     string;   // @JsonProperty("imdbID")
  imdbRating: string;   // @JsonProperty("imdbRating")
  Title:      string;   // @JsonProperty("Title")
  Year:       string;   // @JsonProperty("Year")
  Rated:      string;   // @JsonProperty("Rated")
  Released:   string;   // @JsonProperty("Released")
  Runtime:    string;   // @JsonProperty("Runtime")
  Genre:      string;   // @JsonProperty("Genre")
  Director:   string;   // @JsonProperty("Director")
  Writer:     string;   // @JsonProperty("Writer")
  Actors:     string;   // @JsonProperty("Actors")
  Plot:       string;   // @JsonProperty("Plot")
  Language:   string;   // @JsonProperty("Language")
  Country:    string;   // @JsonProperty("Country")
  Awards:     string;   // @JsonProperty("Awards")
  Poster:     string;   // @JsonProperty("Poster")
  imdbVotes:  string;   // @JsonProperty("imdbVotes")
  Metascore:  string;   // @JsonProperty("Metascore")
  Type:       string;   // @JsonProperty("Type")
  Response:   string;   // @JsonProperty("Response")
  Ratings:    { Source: string; Value: string }[];
}

// ─── MovieEntity (MongoDB watchlist) — Spring camelCase ──────
export type MovieStatus = 'WATCHLIST' | 'WATCHING' | 'WATCHED';

export interface WatchlistMovie {
  imdbId: string;
  title:  string;
  year:   string;
  poster: string;
  status: MovieStatus;
}
