const IMAGE_BASE = "https://image.tmdb.org/t/p";

export function imageUrl(path: string | null | undefined, size = "w500"): string | null {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

export function posterUrl(path: string | null | undefined): string | null {
  return imageUrl(path, "w500");
}

export function backdropUrl(path: string | null | undefined): string | null {
  return imageUrl(path, "w1280");
}

export function profileUrl(path: string | null | undefined): string | null {
  return imageUrl(path, "w185");
}
