import Link from "next/link";
import { Film } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="not-found">
      <div>
        <p className="eyebrow">
          <Film size={14} /> 404
        </p>
        <h1>Nyasar?</h1>
        <p>
          Halaman atau judul yang kamu cari tidak ada di katalog Moviepedia. Coba
          kembali ke beranda atau jelajahi katalog.
        </p>
        <div className="empty-actions">
          <Link className="btn btn-primary" href="/">
            Kembali ke beranda
          </Link>
          <Link className="btn btn-ghost" href="/jelajahi">
            Jelajahi katalog
          </Link>
        </div>
      </div>
    </div>
  );
}
