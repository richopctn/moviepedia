import type { Metadata } from "next";
import { WatchlistGrid } from "@/components/watchlist-grid";
import { Bookmark } from "@/components/icons";

export const metadata: Metadata = {
  title: "Watchlist",
  description: "Daftar film dan serial yang kamu simpan di Moviepedia.",
};

export default function WatchlistPage() {
  return (
    <div className="container watchlist-page">
      <header className="watchlist-head">
        <p className="eyebrow">
          <Bookmark size={14} /> Koleksi pribadi
        </p>
        <h1>Watchlist</h1>
        <p className="muted">
          Semua judul yang kamu simpan tersimpan di perangkat ini. Tidak perlu akun.
        </p>
      </header>

      <WatchlistGrid />
    </div>
  );
}
