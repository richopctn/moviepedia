"use client";

import { useRef } from "react";
import Link from "next/link";
import { MediaCard } from "./media-card";
import { ArrowRight, ChevronLeft, ChevronRight } from "./icons";
import type { MediaSummary } from "@/lib/types";

export function MediaRow({
  title,
  items,
  href,
  eyebrow,
}: {
  title: string;
  items: MediaSummary[];
  href?: string;
  eyebrow?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  const scroll = (direction: 1 | -1) => {
    const node = scroller.current;
    if (!node) return;
    node.scrollBy({ left: direction * node.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="section row-section">
      <div className="container">
        <div className="section-head">
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2>{title}</h2>
          </div>
          {href ? (
            <Link href={href} className="section-link">
              Lihat semua <ArrowRight size={16} />
            </Link>
          ) : null}
        </div>

        <div className="row-wrap">
          <div className="media-row" ref={scroller}>
            {items.map((item) => (
              <MediaCard key={`${item.mediaType}-${item.id}`} item={item} />
            ))}
          </div>

          {items.length > 4 ? (
            <>
              <button
                type="button"
                className="row-arrow row-arrow-left"
                onClick={() => scroll(-1)}
                aria-label="Geser ke kiri"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="row-arrow row-arrow-right"
                onClick={() => scroll(1)}
                aria-label="Geser ke kanan"
              >
                <ChevronRight size={20} />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
