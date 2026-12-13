import Link from "next/link";
import { Backdrop, Poster, Profile } from "./media-image";
import { MediaRow } from "./media-row";
import { TrailerButton } from "./trailer-button";
import { WatchlistButton } from "./watchlist-button";
import { Calendar, ChevronLeft, Clock, Layers, Star, Tv } from "./icons";
import type { MediaDetail, MediaType } from "@/lib/types";
import { formatRating, formatRuntime, formatVotes } from "@/lib/utils";

export function DetailView({ detail, type }: { detail: MediaDetail; type: MediaType }) {
  const runtime = formatRuntime(detail.runtime, type);
  const backHref = `/jelajahi?type=${type}`;

  return (
    <article className="detail">
      <section className="detail-hero">
        <div className="detail-backdrop">
          <Backdrop path={detail.backdropPath} title={detail.title} priority />
          <div className="detail-scrim" />
        </div>

        <div className="container detail-inner">
          <Link href={backHref} className="back-link">
            <ChevronLeft size={16} /> Kembali ke katalog
          </Link>

          <div className="detail-grid">
            <div className="detail-poster">
              <Poster path={detail.posterPath} title={detail.title} priority />
            </div>

            <div className="detail-info">
              <p className="eyebrow">
                {type === "movie" ? <Calendar size={14} /> : <Tv size={14} />}
                {type === "movie" ? "Film" : "Serial TV"}
              </p>
              <h1>{detail.title}</h1>
              {detail.tagline ? <p className="tagline">“{detail.tagline}”</p> : null}

              <div className="meta-row">
                <span className="rating-chip">
                  <Star size={13} /> {formatRating(detail.rating)}
                </span>
                <span>{detail.year}</span>
                {type === "movie" && runtime ? (
                  <span>
                    <Clock size={14} /> {runtime}
                  </span>
                ) : null}
                {type === "tv" && detail.seasons ? (
                  <span>
                    <Layers size={14} /> {detail.seasons} musim
                    {detail.episodes ? ` · ${detail.episodes} episode` : ""}
                  </span>
                ) : null}
                <span>{formatVotes(detail.votes)} suara</span>
              </div>

              {detail.genres.length > 0 ? (
                <div className="genre-pills">
                  {detail.genres.map((genre) => (
                    <span key={genre}>{genre}</span>
                  ))}
                </div>
              ) : null}

              <p className="detail-overview">{detail.overview}</p>

              <div className="detail-actions">
                <WatchlistButton item={detail} variant="full" />
                {detail.trailerKey ? (
                  <TrailerButton
                    trailerKey={detail.trailerKey}
                    title={detail.title}
                    className="btn btn-primary"
                  />
                ) : (
                  <span className="muted small">Trailer belum tersedia untuk judul ini.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container detail-body">
        <section className="detail-section">
          <h2>Informasi</h2>
          <dl className="info-list">
            <div>
              <dt>Status</dt>
              <dd>{detail.status || "—"}</dd>
            </div>
            <div>
              <dt>Tipe</dt>
              <dd>{type === "movie" ? "Film" : "Serial TV"}</dd>
            </div>
            {type === "movie" ? (
              <div>
                <dt>Durasi</dt>
                <dd>{runtime || "—"}</dd>
              </div>
            ) : (
              <>
                <div>
                  <dt>Musim</dt>
                  <dd>{detail.seasons ?? "—"}</dd>
                </div>
                <div>
                  <dt>Episode</dt>
                  <dd>{detail.episodes ?? "—"}</dd>
                </div>
              </>
            )}
            <div>
              <dt>Rating</dt>
              <dd>
                {formatRating(detail.rating)} / 10 ({formatVotes(detail.votes)} suara)
              </dd>
            </div>
          </dl>
        </section>

        {detail.cast.length > 0 ? (
          <section className="detail-section">
            <h2>Pemain</h2>
            <div className="cast-grid">
              {detail.cast.map((member) => (
                <div className="cast-card" key={member.id}>
                  <Profile path={member.profilePath} name={member.name} />
                  <div>
                    <strong>{member.name}</strong>
                    <span>{member.character || "—"}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {detail.similar.length > 0 ? (
        <MediaRow title="Mirip dengan ini" items={detail.similar} eyebrow="Rekomendasi" />
      ) : null}
    </article>
  );
}
