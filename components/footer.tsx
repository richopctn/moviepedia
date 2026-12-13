import Link from "next/link";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo />
          <p>
            Katalog film, serial, dan anime dalam satu tempat. Temukan judul baru,
            simpan watchlist, dan tonton trailer resminya.
          </p>
        </div>

        <div className="footer-col">
          <h3>Jelajahi</h3>
          <Link href="/jelajahi?type=movie">Film</Link>
          <Link href="/jelajahi?type=tv">Serial TV</Link>
          <Link href="/jelajahi?sort=rating">Rating tertinggi</Link>
          <Link href="/watchlist">Watchlist</Link>
        </div>

        <div className="footer-col">
          <h3>Info</h3>
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer noopener"
          >
            TMDB
          </a>
          <a
            href="https://www.themoviedb.org/settings/api"
            target="_blank"
            rel="noreferrer noopener"
          >
            Dapatkan API key
          </a>
          <Link href="/jelajahi">Katalog</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} Moviepedia. Dibuat dengan Next.js.
        </p>
        <p className="tmdb-note">
          Data film dan serial berasal dari TMDB. Produk ini menggunakan API TMDB
          namun tidak didukung atau disertifikasi oleh TMDB. Moviepedia tidak
          menghosting file video; trailer diputar dari kanal resmi YouTube.
        </p>
      </div>
    </footer>
  );
}
