import { HeroCarousel } from "@/components/hero-carousel";
import { MediaRow } from "@/components/media-row";
import { getHomeData } from "@/lib/tmdb";

export const revalidate = 1800;

export default async function HomePage() {
  const data = await getHomeData();
  const heroItems =
    data.trending.length > 0 ? data.trending.slice(0, 6) : data.popularMovies.slice(0, 6);

  return (
    <>
      <HeroCarousel items={heroItems} />

      {data.demo ? (
        <div className="container">
          <div className="notice">
            <span>
              <strong>Mode demo aktif.</strong> Data contoh dipakai karena TMDB API key
              belum diisi. Tambahkan <code>TMDB_API_KEY</code> di{" "}
              <code>.env.local</code> untuk data asli.
            </span>
            <a
              href="https://www.themoviedb.org/settings/api"
              target="_blank"
              rel="noreferrer noopener"
            >
              Ambil API key gratis →
            </a>
          </div>
        </div>
      ) : null}

      <MediaRow
        title="Film populer"
        eyebrow="Sedang ramai"
        items={data.popularMovies}
        href="/jelajahi?type=movie&sort=popular"
      />
      <MediaRow
        title="Serial populer"
        eyebrow="Maraton minggu ini"
        items={data.popularTv}
        href="/jelajahi?type=tv&sort=popular"
      />
      <MediaRow
        title="Rating tertinggi"
        eyebrow="Wajib tonton"
        items={data.topRatedMovies}
        href="/jelajahi?type=movie&sort=rating"
      />
      <MediaRow
        title="Segera tayang"
        eyebrow="Jangan sampai terlewat"
        items={data.upcoming}
        href="/jelajahi?type=movie&sort=newest"
      />

      <section className="container">
        <div className="cta-band">
          <div>
            <p className="eyebrow">Katalog lengkap</p>
            <h2>Ada ribuan judul menanti.</h2>
            <p>
              Filter berdasarkan genre, tahun, dan rating. Semua di satu tempat,
              tanpa ribet.
            </p>
          </div>
          <a className="btn btn-primary" href="/jelajahi">
            Mulai jelajahi
          </a>
        </div>
      </section>
    </>
  );
}
