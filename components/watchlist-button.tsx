"use client";

import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Bookmark, BookmarkCheck } from "./icons";
import type { WatchlistItem } from "@/lib/types";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "moviepedia:watchlist";

function isWatchlistItem(value: unknown): value is WatchlistItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<WatchlistItem>;
  return (
    typeof item.id === "number" &&
    (item.mediaType === "movie" || item.mediaType === "tv") &&
    typeof item.title === "string"
  );
}

function readWatchlist(): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter(isWatchlistItem) : [];
  } catch {
    return [];
  }
}

function writeWatchlist(items: WatchlistItem[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("moviepedia:watchlist"));
}

export function WatchlistButton({
  item,
  variant = "icon",
  className,
}: {
  item: WatchlistItem;
  variant?: "icon" | "full";
  className?: string;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSaved(
        readWatchlist().some(
          (entry) => entry.id === item.id && entry.mediaType === item.mediaType,
        ),
      );
    };
    sync();
    window.addEventListener("moviepedia:watchlist", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("moviepedia:watchlist", sync);
      window.removeEventListener("storage", sync);
    };
  }, [item.id, item.mediaType]);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const current = readWatchlist();
    const exists = current.some(
      (entry) => entry.id === item.id && entry.mediaType === item.mediaType,
    );

    if (exists) {
      writeWatchlist(
        current.filter(
          (entry) => !(entry.id === item.id && entry.mediaType === item.mediaType),
        ),
      );
      setSaved(false);
      return;
    }

    writeWatchlist([
      {
        id: item.id,
        mediaType: item.mediaType,
        title: item.title,
        posterPath: item.posterPath,
        year: item.year,
        rating: item.rating,
      },
      ...current,
    ]);
    setSaved(true);
  };

  const Icon = saved ? BookmarkCheck : Bookmark;

  if (variant === "icon") {
    return (
      <button
        type="button"
        className={cn("card-watch", saved && "is-saved", className)}
        onClick={toggle}
        aria-pressed={saved}
        aria-label={saved ? `Hapus ${item.title} dari watchlist` : `Simpan ${item.title} ke watchlist`}
        title={saved ? "Hapus dari watchlist" : "Simpan ke watchlist"}
      >
        <Icon size={17} />
      </button>
    );
  }

  return (
    <button
      type="button"
      className={cn("btn btn-ghost watch-button", saved && "is-saved", className)}
      onClick={toggle}
      aria-pressed={saved}
    >
      <Icon size={18} />
      {saved ? "Tersimpan" : "Simpan"}
    </button>
  );
}
