import type { Metadata } from "next";
import Link from "next/link";
import { MediaCard } from "@/components/media-card";
import { Pagination } from "@/components/pagination";
import { Compass } from "@/components/icons";
import { browse, getGenres } from "@/lib/tmdb";
import type { MediaType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Jelajahi katalog",
  description:
    "Jelajahi film dan serial TV berdasarkan genre, tahun rilis, popularitas, dan rating.",
};

export const revalidate = 1800;

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const type: MediaType = first(params.type) === "tv" ? "tv" : "movie";
  const genreRaw = first(params.genre) ?? "";
  const genreId = Number(genreRaw) > 0 ? Number(genreRaw) : undefined;
  const yearRaw = first(params.year) ?? "";
  const year = /^\d{4}$/.test(yearRaw) ? yearRaw : undefined;
  const sortRaw = first(params.sort) ?? "popular";
  const sort = ["popular", "rating", "newest"].includes(sortRaw) ? sortRaw : "popular";
  const page = Math.max(1, Number(first(params.page)) || 1);

  const [genres, result] = await Promise.all([
    getGenres(type),
    browse({ type, genreId, year, sort, page }),
  ]);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1949 }, (_, index) => currentYear - index);
  const typeLabel = type === "movie" ? "film" : "serial TV";

  return (
    <div className="container browse-page">
      <header className="page-head">
        <p className="eyebrow">
          <Compass size={14} /> Katalog
        </p>
        <h1>Jelajahi {typeLabel}</h1>
        <p>
          Temukan {typeLabel} berdasarkan genre, tahun rilis, popularitas, atau rating.
          Klik kartu untuk melihat detail dan trailer resminya.
        </p>
      </header>

      <div className="type-tabs" aria-label="Pilih tipe">
        <Link
          href="/jelajahi?type=movie"
          className={type === "movie" ? "active" : undefined}
        >
          Film
        </Link>
        <Link href="/jelajahi?type=tv" className={type === "tv" ? "active" : undefined}>
          Serial TV
        </Link>
      </div>

      <form className="filters" action="/jelajahi" method="get">
        <input type="hidden" name="type" value={type} />

        <div className="filter-field">
          <label htmlFor="genre">Genre</label>
          <select id="genre" name="genre" defaultValue={genreId ? String(genreId) : ""}>
            <option value="">Semua genre</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="year">Tahun</label>
          <select id="year" name="year" defaultValue={year ?? ""}>
            <option value="">Semua tahun</option>
            {years.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="sort">Urutkan</label>
          <select id="sort" name="sort" defaultValue={sort}>
            <option value="popular">Paling populer</option>
            <option value="rating">Rating tertinggi</option>
            <option value="newest">Terbaru</option>
          </select>
        </div>

        <button className="btn btn-primary" type="submit">
          Terapkan
        </button>
      </form>

      {result.demo ? (
        <div className="notice notice-inline">
          <span>
            Menampilkan data contoh. Isi TMDB API key untuk melihat katalog asli.
          </span>
        </div>
      ) : null}

      <div className="results-meta">
        <span>
          <strong>{result.totalResults.toLocaleString("id-ID")}</strong> judul ditemukan
        </span>
        <span>
          Halaman {result.page} dari {Math.max(1, result.totalPages)}
        </span>
      </div>

      {result.items.length > 0 ? (
        <div className="media-grid">
          {result.items.map((item) => (
            <MediaCard key={`${item.mediaType}-${item.id}`} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">
            <Compass size={30} />
          </span>
          <h2>Tidak ada hasil</h2>
          <p>Coba ubah filter genre, tahun, atau urutan pencarian.</p>
          <Link className="btn btn-ghost" href={`/jelajahi?type=${type}`}>
            Reset filter
          </Link>
        </div>
      )}

      <Pagination
        page={result.page}
        totalPages={result.totalPages}
        basePath="/jelajahi"
        params={{ type, genre: genreId, year, sort }}
      />
    </div>
  );
}
