import type { Metadata } from "next";
import Link from "next/link";
import { MediaCard } from "@/components/media-card";
import { Pagination } from "@/components/pagination";
import { Search } from "@/components/icons";
import { search } from "@/lib/tmdb";

export const metadata: Metadata = {
  title: "Pencarian",
  description: "Cari film, serial TV, dan anime di katalog Moviepedia.",
};

export const revalidate = 1800;

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = (first(params.q) ?? "").trim().slice(0, 100);
  const page = Math.max(1, Number(first(params.page)) || 1);
  const result = query ? await search(query, page) : null;

  return (
    <div className="container search-page">
      <header className="search-head">
        <p className="eyebrow">
          <Search size={14} /> Pencarian
        </p>
        <h1>{query ? `Hasil untuk “${query}”` : "Cari film atau serial"}</h1>
        <p className="muted">
          {query
            ? `${result?.totalResults.toLocaleString("id-ID") ?? 0} judul cocok dengan pencarianmu.`
            : "Ketik judul film, serial, atau anime yang ingin kamu tonton trailer-nya."}
        </p>

        <form className="search-form-large" action="/cari" method="get" role="search">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Contoh: Dune, Severance, One Piece…"
            aria-label="Kata kunci pencarian"
            maxLength={100}
            autoFocus
          />
          <button className="btn btn-primary" type="submit">
            Cari
          </button>
        </form>
      </header>

      {!query ? (
        <div className="empty-state">
          <span className="empty-icon">
            <Search size={30} />
          </span>
          <h2>Mulai dari judul favoritmu</h2>
          <p>
            Belum tahu mau cari apa? Jelajahi katalog populer atau lihat rating
            tertinggi dulu.
          </p>
          <div className="empty-actions">
            <Link className="btn btn-primary" href="/jelajahi?type=movie">
              Film populer
            </Link>
            <Link className="btn btn-ghost" href="/jelajahi?type=tv">
              Serial TV
            </Link>
          </div>
        </div>
      ) : result && result.items.length > 0 ? (
        <>
          <div className="media-grid">
            {result.items.map((item) => (
              <MediaCard key={`${item.mediaType}-${item.id}`} item={item} />
            ))}
          </div>
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            basePath="/cari"
            params={{ q: query }}
          />
        </>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">
            <Search size={30} />
          </span>
          <h2>Tidak ditemukan</h2>
          <p>
            Coba kata kunci lain, gunakan judul asli, atau periksa ejaan. Contoh:
            “Interstellar”, “The Bear”, “Arcane”.
          </p>
          <Link className="btn btn-ghost" href="/jelajahi">
            Jelajahi katalog
          </Link>
        </div>
      )}
    </div>
  );
}
