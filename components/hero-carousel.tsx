"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Backdrop } from "./media-image";
import { ChevronLeft, ChevronRight, Play, Sparkles, Star } from "./icons";
import { WatchlistButton } from "./watchlist-button";
import type { MediaSummary } from "@/lib/types";
import { clampText, formatVotes, mediaHref } from "@/lib/utils";

export function HeroCarousel({ items }: { items: MediaSummary[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  if (items.length === 0) return null;
  const active = items[index] ?? items[0];

  const go = (direction: 1 | -1) => {
    setIndex((value) => (value + direction + items.length) % items.length);
  };

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Judul trending"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero-bg">
        {items.map((item, itemIndex) => (
          <div
            key={`${item.mediaType}-${item.id}`}
            className={`hero-bg-slide ${itemIndex === index ? "is-active" : ""}`}
          >
            <Backdrop
              path={item.backdropPath}
              title={item.title}
              priority={itemIndex === 0}
            />
          </div>
        ))}
        <div className="hero-scrim" />
      </div>

      <div className="container hero-inner">
        <div className="hero-content" key={`${active.mediaType}-${active.id}`}>
          <p className="eyebrow hero-eyebrow">
            <Sparkles size={14} /> Trending minggu ini
          </p>
          <h1>{active.title}</h1>
          <div className="hero-meta">
            <span className="rating-chip">
              <Star size={13} /> {active.rating.toFixed(1)}
            </span>
            <span>{active.year}</span>
            <span>{active.mediaType === "movie" ? "Film" : "Serial TV"}</span>
            <span>{formatVotes(active.votes)} suara</span>
          </div>
          <p className="hero-desc">{clampText(active.overview || "Sinopsis belum tersedia.", 240)}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href={mediaHref(active)}>
              <Play size={16} /> Lihat detail
            </Link>
            <WatchlistButton item={active} variant="full" />
          </div>
        </div>

        <div className="hero-controls">
          <div className="hero-dots" role="tablist" aria-label="Pilih judul">
            {items.map((item, itemIndex) => (
              <button
                key={`${item.mediaType}-${item.id}`}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={`Tampilkan ${item.title}`}
                className={itemIndex === index ? "is-active" : undefined}
                onClick={() => setIndex(itemIndex)}
              />
            ))}
          </div>
          <div className="hero-arrows">
            <button type="button" onClick={() => go(-1)} aria-label="Judul sebelumnya">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Judul berikutnya">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
