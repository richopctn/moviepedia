"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { backdropUrl, posterUrl, profileUrl } from "@/lib/images";
import { hashHue, initials } from "@/lib/utils";

type BaseProps = {
  title: string;
  className?: string;
  priority?: boolean;
};

export function Poster({
  path,
  title,
  className,
  priority = false,
}: BaseProps & { path: string | null }) {
  const url = posterUrl(path);
  const hue = hashHue(title);

  if (!url) {
    return (
      <div
        className={`poster-fallback ${className ?? ""}`}
        style={{ "--hue": hue } as CSSProperties}
        aria-label={`Poster ${title}`}
      >
        <span>{initials(title)}</span>
        <small>{title}</small>
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt={`Poster ${title}`}
      fill
      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 200px"
      className={className}
      priority={priority}
    />
  );
}

export function Backdrop({
  path,
  title,
  className,
  priority = false,
}: BaseProps & { path: string | null }) {
  const url = backdropUrl(path);
  const hue = hashHue(title);

  if (!url) {
    return (
      <div
        className={`backdrop-fallback ${className ?? ""}`}
        style={{ "--hue": hue } as CSSProperties}
        aria-hidden="true"
      >
        <span>{initials(title)}</span>
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt=""
      fill
      sizes="100vw"
      className={className}
      priority={priority}
    />
  );
}

export function Profile({
  path,
  name,
  className,
}: {
  path: string | null;
  name: string;
  className?: string;
}) {
  const url = profileUrl(path);

  if (!url) {
    return (
      <div className={`profile-fallback ${className ?? ""}`} aria-hidden="true">
        {initials(name)}
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt={name}
      width={80}
      height={80}
      className={className}
      loading="lazy"
    />
  );
}
