import type {
  BrowseResult,
  CastMember,
  Genre,
  HomeData,
  MediaDetail,
  MediaSummary,
  MediaType,
} from "./types";

export type DemoTitle = {
  id: number;
  mediaType: MediaType;
  title: string;
  overview: string;
  year: string;
  rating: number;
  votes: number;
  genres: string[];
  genreIds: number[];
  cast: CastMember[];
  runtime: number | null;
  seasons: number | null;
  episodes: number | null;
  status: string;
  tagline: string;
  trailerKey: string | null;
};

export const DEMO_MOVIE_GENRES: Genre[] = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 18, name: "Drama" },
  { id: 36, name: "History" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
];

export const DEMO_TV_GENRES: Genre[] = [
  { id: 10759, name: "Action & Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 18, name: "Drama" },
  { id: 9648, name: "Mystery" },
  { id: 10765, name: "Sci-Fi & Fantasy" },
  { id: 10768, name: "War & Politics" },
];

const cast = (id: number, name: string, character: string): CastMember => ({
  id,
  name,
  character,
  profilePath: null,
});

export const DEMO_TITLES: DemoTitle[] = [
  {
    id: 9001,
    mediaType: "movie",
    title: "Dune: Part Two",
    overview:
      "Paul Atreides bersatu dengan Fremen untuk membalas dendam atas keluarganya, sambil menghadapi pilihan antara cinta dan takdir alam semesta.",
    year: "2024",
    rating: 8.2,
    votes: 6721,
    genres: ["Sci-Fi", "Adventure"],
    genreIds: [878, 12],
    cast: [
      cast(90011, "Timothée Chalamet", "Paul Atreides"),
      cast(90012, "Zendaya", "Chani"),
      cast(90013, "Rebecca Ferguson", "Lady Jessica"),
    ],
    runtime: 166,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "Long live the fighters.",
    trailerKey: "Way9Dexny3w",
  },
  {
    id: 9002,
    mediaType: "movie",
    title: "Oppenheimer",
    overview:
      "Kisah ilmuwan J. Robert Oppenheimer dan perannya dalam pengembangan bom atom, serta beban moral yang ia tanggung setelahnya.",
    year: "2023",
    rating: 8.1,
    votes: 9240,
    genres: ["Drama", "History"],
    genreIds: [18, 36],
    cast: [
      cast(90021, "Cillian Murphy", "J. Robert Oppenheimer"),
      cast(90022, "Emily Blunt", "Kitty Oppenheimer"),
      cast(90023, "Robert Downey Jr.", "Lewis Strauss"),
    ],
    runtime: 181,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "The world forever changes.",
    trailerKey: "uYPbbksJxIg",
  },
  {
    id: 9003,
    mediaType: "movie",
    title: "Interstellar",
    overview:
      "Sekelompok astronaut melintasi wormhole untuk mencari planet baru yang layak dihuni demi menyelamatkan umat manusia.",
    year: "2014",
    rating: 8.4,
    votes: 35120,
    genres: ["Sci-Fi", "Drama", "Adventure"],
    genreIds: [878, 18, 12],
    cast: [
      cast(90031, "Matthew McConaughey", "Cooper"),
      cast(90032, "Anne Hathaway", "Brand"),
      cast(90033, "Jessica Chastain", "Murph"),
    ],
    runtime: 169,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    trailerKey: "zSWdZVtXT7E",
  },
  {
    id: 9004,
    mediaType: "movie",
    title: "The Batman",
    overview:
      "Batman memburu Riddler, pembunuh berantai yang mengungkap masa lalu kelam Gotham dan keluarganya sendiri.",
    year: "2022",
    rating: 7.7,
    votes: 10320,
    genres: ["Action", "Crime", "Mystery"],
    genreIds: [28, 80, 9648],
    cast: [
      cast(90041, "Robert Pattinson", "Bruce Wayne"),
      cast(90042, "Zoë Kravitz", "Selina Kyle"),
      cast(90043, "Paul Dano", "Riddler"),
    ],
    runtime: 176,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "Unmask the truth.",
    trailerKey: "mqqft2x_Aa4",
  },
  {
    id: 9005,
    mediaType: "movie",
    title: "Everything Everywhere All at Once",
    overview:
      "Seorang ibu imigran terlibat petualangan multiverse untuk menyelamatkan keluarga dan seluruh realitas.",
    year: "2022",
    rating: 7.8,
    votes: 6580,
    genres: ["Action", "Comedy", "Adventure"],
    genreIds: [28, 35, 12],
    cast: [
      cast(90051, "Michelle Yeoh", "Evelyn Wang"),
      cast(90052, "Ke Huy Quan", "Waymond Wang"),
      cast(90053, "Stephanie Hsu", "Joy"),
    ],
    runtime: 139,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "The universe is so much bigger than you realize.",
    trailerKey: "wxN1T1uxQ2g",
  },
  {
    id: 9006,
    mediaType: "movie",
    title: "Spider-Man: Across the Spider-Verse",
    overview:
      "Miles Morales kembali melintasi multiverse dan berhadapan dengan Spider-Society yang punya aturan berbeda.",
    year: "2023",
    rating: 8.4,
    votes: 9810,
    genres: ["Animation", "Action", "Adventure"],
    genreIds: [16, 28, 12],
    cast: [
      cast(90061, "Shameik Moore", "Miles Morales"),
      cast(90062, "Hailee Steinfeld", "Gwen Stacy"),
      cast(90063, "Oscar Isaac", "Miguel O'Hara"),
    ],
    runtime: 140,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "It's how you wear the mask that matters.",
    trailerKey: "cqGjhVJWtEg",
  },
  {
    id: 9007,
    mediaType: "movie",
    title: "Parasite",
    overview:
      "Keluarga miskin menyusup ke rumah keluarga kaya, tetapi rahasia yang terungkap mengubah segalanya.",
    year: "2019",
    rating: 8.5,
    votes: 18210,
    genres: ["Thriller", "Drama"],
    genreIds: [53, 18],
    cast: [
      cast(90071, "Song Kang-ho", "Ki-taek"),
      cast(90072, "Lee Sun-kyun", "Park Dong-ik"),
      cast(90073, "Cho Yeo-jeong", "Yeon-gyo"),
    ],
    runtime: 132,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "Act like you own the place.",
    trailerKey: "5xH0HfJHsaY",
  },
  {
    id: 9008,
    mediaType: "movie",
    title: "Whiplash",
    overview:
      "Seorang drummer muda berambisi menghadapi pelatih kejam yang menuntut kesempurnaan tanpa kompromi.",
    year: "2014",
    rating: 8.4,
    votes: 15440,
    genres: ["Drama", "Music"],
    genreIds: [18, 10402],
    cast: [
      cast(90081, "Miles Teller", "Andrew Neiman"),
      cast(90082, "J.K. Simmons", "Terence Fletcher"),
      cast(90083, "Paul Reiser", "Jim Neiman"),
    ],
    runtime: 106,
    seasons: null,
    episodes: null,
    status: "Released",
    tagline: "The road to greatness can take you to the edge.",
    trailerKey: "7d_jQycdQGo",
  },
  {
    id: 9009,
    mediaType: "tv",
    title: "The Last of Us",
    overview:
      "Joel dan Ellie melintasi Amerika pasca-apokaliptik, menghadapi bahaya dan ikatan yang tumbuh di antara mereka.",
    year: "2023",
    rating: 8.7,
    votes: 5520,
    genres: ["Drama", "Action & Adventure"],
    genreIds: [18, 10759],
    cast: [
      cast(90091, "Pedro Pascal", "Joel"),
      cast(90092, "Bella Ramsey", "Ellie"),
      cast(90093, "Anna Torv", "Tess"),
    ],
    runtime: null,
    seasons: 1,
    episodes: 9,
    status: "Returning Series",
    tagline: "When you're lost in the darkness, look for the light.",
    trailerKey: "uLtkt8BonwM",
  },
  {
    id: 9010,
    mediaType: "tv",
    title: "Severance",
    overview:
      "Karyawan Lumon menjalani prosedur yang memisahkan ingatan kerja dan kehidupan pribadi, sampai rahasia perusahaan mulai terungkap.",
    year: "2022",
    rating: 8.7,
    votes: 4230,
    genres: ["Sci-Fi & Fantasy", "Mystery", "Drama"],
    genreIds: [10765, 9648, 18],
    cast: [
      cast(90101, "Adam Scott", "Mark Scout"),
      cast(90102, "Britt Lower", "Helly Riggs"),
      cast(90103, "Patricia Arquette", "Harmony Cobel"),
    ],
    runtime: null,
    seasons: 2,
    episodes: 19,
    status: "Returning Series",
    tagline: "Who are you at work?",
    trailerKey: "xEQP4VVuyrY",
  },
  {
    id: 9011,
    mediaType: "tv",
    title: "Shogun",
    overview:
      "Seorang pelaut Inggris terdampar di Jepang feodal dan terlibat dalam perebutan kekuasaan antar klan.",
    year: "2024",
    rating: 8.6,
    votes: 3110,
    genres: ["Drama", "War & Politics", "History"],
    genreIds: [18, 10768, 36],
    cast: [
      cast(90111, "Hiroyuki Sanada", "Yoshii Toranaga"),
      cast(90112, "Cosmo Jarvis", "John Blackthorne"),
      cast(90113, "Anna Sawai", "Mariko"),
    ],
    runtime: null,
    seasons: 1,
    episodes: 10,
    status: "Ended",
    tagline: "A man from a foreign land. A country on the edge.",
    trailerKey: "yAN5uspO_hk",
  },
  {
    id: 9012,
    mediaType: "tv",
    title: "Arcane",
    overview:
      "Dua saudari terpisah oleh perang antara kota mewah Piltover dan distrik bawah Zaun.",
    year: "2021",
    rating: 8.7,
    votes: 5140,
    genres: ["Animation", "Action & Adventure", "Sci-Fi & Fantasy"],
    genreIds: [16, 10759, 10765],
    cast: [
      cast(90121, "Hailee Steinfeld", "Vi"),
      cast(90122, "Ella Purnell", "Jinx"),
      cast(90123, "Kevin Alejandro", "Jayce"),
    ],
    runtime: null,
    seasons: 2,
    episodes: 18,
    status: "Ended",
    tagline: "Fight for your family.",
    trailerKey: "fXmAurh012s",
  },
  {
    id: 9013,
    mediaType: "tv",
    title: "Stranger Things",
    overview:
      "Sekelompok anak di Hawkins menghadapi kekuatan supranatural dan rahasia laboratorium pemerintah.",
    year: "2016",
    rating: 8.6,
    votes: 12040,
    genres: ["Sci-Fi & Fantasy", "Mystery", "Drama"],
    genreIds: [10765, 9648, 18],
    cast: [
      cast(90131, "Millie Bobby Brown", "Eleven"),
      cast(90132, "Finn Wolfhard", "Mike Wheeler"),
      cast(90133, "David Harbour", "Jim Hopper"),
    ],
    runtime: null,
    seasons: 4,
    episodes: 34,
    status: "Returning Series",
    tagline: "Every ending has a beginning.",
    trailerKey: "b9EkMc79ZSU",
  },
  {
    id: 9014,
    mediaType: "tv",
    title: "Breaking Bad",
    overview:
      "Guru kimia yang divonis kanker beralih memproduksi metamfetamin, dan perlahan berubah menjadi sosok yang berbahaya.",
    year: "2008",
    rating: 9.5,
    votes: 22130,
    genres: ["Drama", "Crime"],
    genreIds: [18, 80],
    cast: [
      cast(90141, "Bryan Cranston", "Walter White"),
      cast(90142, "Aaron Paul", "Jesse Pinkman"),
      cast(90143, "Anna Gunn", "Skyler White"),
    ],
    runtime: null,
    seasons: 5,
    episodes: 62,
    status: "Ended",
    tagline: "All hail the king.",
    trailerKey: "HhesaQXLuRY",
  },
  {
    id: 9015,
    mediaType: "tv",
    title: "The Bear",
    overview:
      "Seorang koki muda kembali ke restoran keluarganya di Chicago untuk membenahi dapur, tim, dan dirinya sendiri.",
    year: "2022",
    rating: 8.6,
    votes: 2140,
    genres: ["Drama", "Comedy"],
    genreIds: [18, 35],
    cast: [
      cast(90151, "Jeremy Allen White", "Carmen Berzatto"),
      cast(90152, "Ayo Edebiri", "Sydney Adamu"),
      cast(90153, "Ebon Moss-Bachrach", "Richard Jerimovich"),
    ],
    runtime: null,
    seasons: 3,
    episodes: 28,
    status: "Returning Series",
    tagline: "Every second counts.",
    trailerKey: "y-cqqAJIXhs",
  },
  {
    id: 9016,
    mediaType: "tv",
    title: "Fallout",
    overview:
      "Dua abad setelah perang nuklir, penghuni bunker keluar ke permukaan dan menemukan dunia yang penuh bahaya.",
    year: "2024",
    rating: 8.3,
    votes: 2930,
    genres: ["Sci-Fi & Fantasy", "Action & Adventure", "Drama"],
    genreIds: [10765, 10759, 18],
    cast: [
      cast(90161, "Ella Purnell", "Lucy MacLean"),
      cast(90162, "Walton Goggins", "The Ghoul"),
      cast(90163, "Aaron Moten", "Maximus"),
    ],
    runtime: null,
    seasons: 1,
    episodes: 8,
    status: "Returning Series",
    tagline: "The world deserves a better ending.",
    trailerKey: null,
  },
];

export function demoSummary(title: DemoTitle): MediaSummary {
  return {
    id: title.id,
    mediaType: title.mediaType,
    title: title.title,
    overview: title.overview,
    posterPath: null,
    backdropPath: null,
    year: title.year,
    rating: title.rating,
    votes: title.votes,
    genres: title.genres,
  };
}

export function demoHome(): HomeData {
  const movies = DEMO_TITLES.filter((item) => item.mediaType === "movie");
  const tv = DEMO_TITLES.filter((item) => item.mediaType === "tv");

  return {
    trending: [...DEMO_TITLES].sort((a, b) => b.rating - a.rating).slice(0, 10).map(demoSummary),
    popularMovies: [...movies].sort((a, b) => b.votes - a.votes).map(demoSummary),
    topRatedMovies: [...movies].sort((a, b) => b.rating - a.rating).map(demoSummary),
    popularTv: [...tv].sort((a, b) => b.votes - a.votes).map(demoSummary),
    upcoming: [...movies]
      .filter((item) => Number(item.year) >= 2024)
      .sort((a, b) => Number(b.year) - Number(a.year))
      .map(demoSummary),
    demo: true,
  };
}

export function demoBrowse(options: {
  type: MediaType;
  genreId?: number;
  year?: string;
  sort?: string;
  page: number;
}): BrowseResult {
  const { type, genreId, year, sort = "popular", page } = options;
  let items = DEMO_TITLES.filter((item) => item.mediaType === type);

  if (genreId) items = items.filter((item) => item.genreIds.includes(genreId));
  if (year) items = items.filter((item) => item.year === year);

  items = [...items].sort((a, b) => {
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "newest") return Number(b.year) - Number(a.year);
    return b.votes - a.votes;
  });

  const pageSize = 12;
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize).map(demoSummary),
    page: safePage,
    totalPages,
    totalResults: items.length,
    demo: true,
  };
}

export function demoSearch(query: string, page: number): BrowseResult {
  const needle = query.toLowerCase();
  const matched = DEMO_TITLES.filter(
    (item) =>
      item.title.toLowerCase().includes(needle) || item.overview.toLowerCase().includes(needle),
  );

  const pageSize = 12;
  const totalPages = Math.max(1, Math.ceil(matched.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: matched.slice(start, start + pageSize).map(demoSummary),
    page: safePage,
    totalPages,
    totalResults: matched.length,
    demo: true,
  };
}

export function demoDetail(type: MediaType, id: number): MediaDetail | null {
  const title = DEMO_TITLES.find((item) => item.id === id && item.mediaType === type);
  if (!title) return null;

  const similar = DEMO_TITLES.filter(
    (item) => item.mediaType === type && item.id !== title.id,
  )
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)
    .map(demoSummary);

  return {
    id: title.id,
    mediaType: title.mediaType,
    title: title.title,
    overview: title.overview,
    posterPath: null,
    backdropPath: null,
    year: title.year,
    rating: title.rating,
    votes: title.votes,
    genres: title.genres,
    runtime: title.runtime,
    seasons: title.seasons,
    episodes: title.episodes,
    status: title.status,
    tagline: title.tagline,
    cast: title.cast,
    trailerKey: title.trailerKey,
    similar,
  };
}
