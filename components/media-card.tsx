import Link from "next/link";
import { Poster } from "./media-image";
import { Star } from "./icons";
import { WatchlistButton } from "./watchlist-button";
import type { MediaSummary } from "@/lib/types";
import { formatRating, mediaHref } from "@/lib/utils";

export function MediaCard({ item }: { item: MediaSummary }) {
  const href = mediaHref(item);

  return (
    <article className="media-card">
      <div className="media-card-poster">
        <Link href={href} aria-label={`Lihat ${item.title}`}>
          <Poster path={item.posterPath} title={item.title} />
          <span className="rating-chip">
            <Star size={12} />
            {formatRating(item.rating)}
          </span>
          <span className="type-chip">{item.mediaType === "movie" ? "Film" : "Serial"}</span>
        </Link>
        <WatchlistButton item={item} variant="icon" />
      </div>
      <div className="media-card-body">
        <Link href={href}>
          <h3>{item.title}</h3>
        </Link>
        <p>
          {item.year}
          {item.genres?.[0] ? ` · ${item.genres[0]}` : ""}
        </p>
      </div>
    </article>
  );
}
