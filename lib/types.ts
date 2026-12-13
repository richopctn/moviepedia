export type MediaType = "movie" | "tv";

export interface MediaSummary {
  id: number;
  mediaType: MediaType;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  year: string;
  rating: number;
  votes: number;
  genres?: string[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profilePath: string | null;
}

export interface MediaDetail extends MediaSummary {
  genres: string[];
  runtime: number | null;
  seasons: number | null;
  episodes: number | null;
  status: string;
  tagline: string;
  cast: CastMember[];
  trailerKey: string | null;
  similar: MediaSummary[];
}

export interface HomeData {
  trending: MediaSummary[];
  popularMovies: MediaSummary[];
  topRatedMovies: MediaSummary[];
  popularTv: MediaSummary[];
  upcoming: MediaSummary[];
  demo: boolean;
}

export interface BrowseResult {
  items: MediaSummary[];
  page: number;
  totalPages: number;
  totalResults: number;
  demo: boolean;
}

export interface Genre {
  id: number;
  name: string;
}

export interface WatchlistItem {
  id: number;
  mediaType: MediaType;
  title: string;
  posterPath: string | null;
  year: string;
  rating: number;
}
