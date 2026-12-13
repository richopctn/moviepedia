import type { MediaType } from "./types";

export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

export function mediaHref(item: { id: number; mediaType: MediaType }): string {
  return `/${item.mediaType === "movie" ? "film" : "serial"}/${item.id}`;
}

export function hashHue(input: string | number): number {
  const text = String(input);
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 360;
  }
  return hash;
}

export function initials(title: string): string {
  const words = title
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "MP";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function formatRating(rating: number): string {
  if (!rating || rating <= 0) return "—";
  return rating.toFixed(1);
}

export function formatVotes(votes: number): string {
  if (!votes || votes <= 0) return "—";
  if (votes >= 1_000_000) return `${(votes / 1_000_000).toFixed(1).replace(".", ",")} jt`;
  if (votes >= 1_000) return `${(votes / 1_000).toFixed(1).replace(".", ",")} rb`;
  return String(votes);
}

export function formatRuntime(minutes: number | null, type: MediaType): string {
  if (type === "tv" || !minutes || minutes <= 0) return "";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} mnt`;
  return rest === 0 ? `${hours} jam` : `${hours} jam ${rest} mnt`;
}

export function formatDate(date: string | null | undefined): string {
  if (!date) return "—";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function clampText(text: string, max = 240): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}…`;
}

export function safeSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:3000";
  }
}
