import {
  DEMO_MOVIE_GENRES,
  DEMO_TV_GENRES,
  demoBrowse,
  demoDetail,
  demoHome,
  demoSearch,
} from "./demo-data";
import type {
  BrowseResult,
  CastMember,
  Genre,
  HomeData,
  MediaDetail,
  MediaSummary,
  MediaType,
} from "./types";

const API_BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

type RawItem = {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  vote_count?: number;
  genre_ids?: number[];
};

type RawList = {
  page: number;
  results: RawItem[];
  total_pages: number;
  total_results: number;
};

type RawDetail = RawItem & {
  genres?: Genre[];
  runtime?: number | null;
  episode_run_time?: number[];
  number_of_seasons?: number;
  number_of_episodes?: number;
  status?: string;
  tagline?: string;
  videos?: {
    results: Array<{
      key: string;
      site: string;
      type: string;
      official?: boolean;
    }>;
  };
  credits?: {
    cast: Array<{
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
    }>;
  };
  similar?: { results: RawItem[] };
};

export function imageUrl(path: string | null | undefined, size = "w500"): string | null {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

export function hasTmdbCredentials(): boolean {
  return Boolean(
    process.env.TMDB_ACCESS_TOKEN?.trim() || process.env.TMDB_API_KEY?.trim(),
  );
}

export function isDemoMode(): boolean {
  return !hasTmdbCredentials();
}

async function tmdbFetch<T>(
  path: string,
  params: Record<string, string | number | boolean | undefined> = {},
  revalidate = 3600,
): Promise<T | null> {
  const token = process.env.TMDB_ACCESS_TOKEN?.trim();
  const apiKey = process.env.TMDB_API_KEY?.trim();
  if (!token && !apiKey) return null;

  const url = new URL(`${API_BASE}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === "") continue;
    url.searchParams.set(key, String(value));
  }
  if (!token && apiKey) url.searchParams.set("api_key", apiKey);

  const headers: Record<string, string> = { accept: "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const response = await fetch(url, {
      headers,
      next: { revalidate },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function mapSummary(raw: RawItem, fallback: MediaType): MediaSummary | null {
  if (raw.media_type === "person") return null;

  const mediaType: MediaType =
    raw.media_type === "tv" ? "tv" : raw.media_type === "movie" ? "movie" : fallback;
  const title = raw.title || raw.name || "Tanpa judul";
  const date = raw.release_date || raw.first_air_date || "";

  return {
    id: raw.id,
    mediaType,
    title,
    overview: raw.overview || "",
    posterPath: raw.poster_path ?? null,
    backdropPath: raw.backdrop_path ?? null,
    year: date ? date.slice(0, 4) : "—",
    rating: raw.vote_average ?? 0,
    votes: raw.vote_count ?? 0,
  };
}

function mapList(results: RawItem[] | undefined, fallback: MediaType): MediaSummary[] {
  if (!results) return [];
  return results
    .map((item) => mapSummary(item, fallback))
    .filter((item): item is MediaSummary => item !== null);
}

function findTrailer(raw: RawDetail): string | null {
  const videos = raw.videos?.results ?? [];
  const youtube = videos.filter((video) => video.site === "YouTube" && video.key);
  const preferred =
    youtube.find((video) => video.type === "Trailer" && video.official) ??
    youtube.find((video) => video.type === "Trailer") ??
    youtube.find((video) => video.type === "Teaser") ??
    youtube[0];
  return preferred?.key ?? null;
}

export async function getHomeData(): Promise<HomeData> {
  if (isDemoMode()) return demoHome();

  const [trending, popularMovies, topRatedMovies, popularTv, upcoming] = await Promise.all([
    tmdbFetch<RawList>("/trending/all/week", {}, 1800),
    tmdbFetch<RawList>("/movie/popular", { page: 1, region: "ID" }, 1800),
    tmdbFetch<RawList>("/movie/top_rated", { page: 1 }, 3600),
    tmdbFetch<RawList>("/tv/popular", { page: 1 }, 1800),
    tmdbFetch<RawList>("/movie/upcoming", { page: 1, region: "ID" }, 3600),
  ]);

  if (!trending && !popularMovies && !topRatedMovies && !popularTv && !upcoming) {
    return demoHome();
  }

  const fallback = demoHome();

  return {
    trending: trending ? mapList(trending.results, "movie") : fallback.trending,
    popularMovies: popularMovies
      ? mapList(popularMovies.results, "movie")
      : fallback.popularMovies,
    topRatedMovies: topRatedMovies
      ? mapList(topRatedMovies.results, "movie")
      : fallback.topRatedMovies,
    popularTv: popularTv ? mapList(popularTv.results, "tv") : fallback.popularTv,
    upcoming: upcoming ? mapList(upcoming.results, "movie") : fallback.upcoming,
    demo: false,
  };
}

export async function getGenres(type: MediaType): Promise<Genre[]> {
  if (isDemoMode()) {
    return type === "movie" ? DEMO_MOVIE_GENRES : DEMO_TV_GENRES;
  }

  const data = await tmdbFetch<{ genres: Genre[] }>(`/genre/${type}/list`, {}, 86400);
  if (data?.genres?.length) return data.genres;

  return type === "movie" ? DEMO_MOVIE_GENRES : DEMO_TV_GENRES;
}

export async function browse(options: {
  type: MediaType;
  genreId?: number;
  year?: string;
  sort?: string;
  page: number;
}): Promise<BrowseResult> {
  const { type, genreId, year, sort = "popular", page } = options;

  if (isDemoMode()) return demoBrowse(options);

  const safePage = Math.min(Math.max(1, page), 500);
  const sortBy =
    sort === "rating"
      ? "vote_average.desc"
      : sort === "newest"
        ? type === "movie"
          ? "primary_release_date.desc"
          : "first_air_date.desc"
        : "popularity.desc";

  const params: Record<string, string | number | boolean | undefined> = {
    page: safePage,
    sort_by: sortBy,
    include_adult: false,
    "vote_count.gte": sort === "rating" ? 200 : undefined,
    with_genres: genreId,
    include_video: false,
  };

  if (year) {
    params[type === "movie" ? "primary_release_year" : "first_air_date_year"] = year;
  }

  const data = await tmdbFetch<RawList>(`/discover/${type}`, params, 3600);
  if (!data) return demoBrowse(options);

  return {
    items: mapList(data.results, type),
    page: data.page,
    totalPages: Math.min(data.total_pages, 500),
    totalResults: data.total_results,
    demo: false,
  };
}

export async function search(query: string, page: number): Promise<BrowseResult> {
  const trimmed = query.trim();
  if (!trimmed) {
    return { items: [], page: 1, totalPages: 1, totalResults: 0, demo: isDemoMode() };
  }

  if (isDemoMode()) return demoSearch(trimmed, page);

  const safePage = Math.min(Math.max(1, page), 500);
  const data = await tmdbFetch<RawList>(
    "/search/multi",
    { query: trimmed, page: safePage, include_adult: false },
    1800,
  );

  if (!data) return demoSearch(trimmed, page);

  return {
    items: mapList(data.results, "movie"),
    page: data.page,
    totalPages: Math.min(data.total_pages, 500),
    totalResults: data.total_results,
    demo: false,
  };
}

export async function getDetail(type: MediaType, id: number): Promise<MediaDetail | null> {
  if (isDemoMode()) return demoDetail(type, id);

  const data = await tmdbFetch<RawDetail>(
    `/${type}/${id}`,
    { append_to_response: "videos,credits,similar" },
    3600,
  );

  if (!data) return demoDetail(type, id);

  const genres = data.genres?.map((genre) => genre.name) ?? [];
  const cast: CastMember[] = (data.credits?.cast ?? []).slice(0, 10).map((member) => ({
    id: member.id,
    name: member.name,
    character: member.character,
    profilePath: member.profile_path ?? null,
  }));

  const similar = mapList(data.similar?.results, type)
    .filter((item) => item.id !== data.id)
    .slice(0, 10);

  const date = data.release_date || data.first_air_date || "";
  const runtime = data.runtime ?? data.episode_run_time?.[0] ?? null;

  return {
    id: data.id,
    mediaType: type,
    title: data.title || data.name || "Tanpa judul",
    overview: data.overview || "Sinopsis belum tersedia.",
    posterPath: data.poster_path ?? null,
    backdropPath: data.backdrop_path ?? null,
    year: date ? date.slice(0, 4) : "—",
    rating: data.vote_average ?? 0,
    votes: data.vote_count ?? 0,
    genres,
    runtime,
    seasons: type === "tv" ? (data.number_of_seasons ?? null) : null,
    episodes: type === "tv" ? (data.number_of_episodes ?? null) : null,
    status: data.status || "—",
    tagline: data.tagline || "",
    cast,
    trailerKey: findTrailer(data),
    similar,
  };
}
