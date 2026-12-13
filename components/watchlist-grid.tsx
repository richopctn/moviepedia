"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MediaCard } from "./media-card";
import { Bookmark, Film, Trash, Tv } from "./icons";
import type { MediaSummary, WatchlistItem } from "@/lib/types";

const STORAGE_KEY = "moviepedia:watchlist";

function read(): WatchlistItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? (parsed as WatchlistItem[]).filter(
          (item) =>
            item &&
            typeof item.id === "number" &&
            (item.mediaType === "movie" || item.mediaType === "tv") &&
            typeof item.title === "string",
        )
      : [];
  } catch {
    return [];
  }
}

function toSummary(item: WatchlistItem): MediaSummary {
  return {
    id: item.id,
    mediaType: item.mediaType,
    title: item.title,
    overview: "",
    posterPath: item.posterPath,
    backdropPath: null,
    year: item.year,
    rating: item.rating,
    votes: 0,
  };
}

export function WatchlistGrid() {
  const [items, setItems] = useState<WatchlistItem[] | null>(null);

  useEffect(() => {
    const sync = () => setItems(read());
    sync();
    window.addEventListener("moviepedia:watchlist", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("moviepedia:watchlist", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const clear = () => {
    if (!window.confirm("Hapus semua judul dari watchlist?")) return;
    window.localStorage.setItem(STORAGE_KEY, "[]");
    window.dispatchEvent(new Event("moviepedia:watchlist"));
    setItems([]);
  };

  if (items === null) {
    return <p className="muted">Memuat watchlist…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">
          <Bookmark size={30} />
        </span>
        <h2>Watchlist masih kosong</h2>
        <p>
          Simpan film atau serial favoritmu supaya gampang ditemukan lagi nanti.
        </p>
        <div className="empty-actions">
          <Link className="btn btn-primary" href="/jelajahi?type=movie">
            <Film size={17} /> Jelajahi film
          </Link>
          <Link className="btn btn-ghost" href="/jelajahi?type=tv">
            <Tv size={17} /> Jelajahi serial
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="watchlist-content">
      <div className="watchlist-toolbar">
        <p className="muted">
          {items.length} judul tersimpan di perangkat ini.
        </p>
        <button type="button" className="btn btn-ghost btn-danger" onClick={clear}>
          <Trash size={16} /> Hapus semua
        </button>
      </div>
      <div className="media-grid">
        {items.map((item) => (
          <MediaCard key={`${item.mediaType}-${item.id}`} item={toSummary(item)} />
        ))}
      </div>
    </div>
  );
}
