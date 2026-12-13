"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { Bookmark, Close, Menu, Search } from "./icons";
import type { WatchlistItem } from "@/lib/types";

const STORAGE_KEY = "moviepedia:watchlist";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/jelajahi?type=movie", label: "Film" },
  { href: "/jelajahi?type=tv", label: "Serial" },
  { href: "/jelajahi", label: "Jelajahi" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/jelajahi?type=movie")) return pathname.startsWith("/film");
  if (href.startsWith("/jelajahi?type=tv")) return pathname.startsWith("/serial");
  return pathname === "/jelajahi";
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [watchCount, setWatchCount] = useState(0);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const sync = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? (JSON.parse(raw) as unknown) : [];
        setWatchCount(Array.isArray(parsed) ? parsed.length : 0);
      } catch {
        setWatchCount(0);
      }
    };
    sync();
    window.addEventListener("moviepedia:watchlist", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("moviepedia:watchlist", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        <nav className="header-nav" aria-label="Navigasi utama">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={isActive(pathname, link.href) ? "active" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <form className="header-search" action="/cari" method="get" role="search">
            <Search size={17} />
            <input
              type="search"
              name="q"
              placeholder="Cari film atau serial…"
              aria-label="Cari film atau serial"
              autoComplete="off"
              maxLength={100}
            />
          </form>

          <Link
            href="/watchlist"
            className={`icon-button watchlist-link ${pathname === "/watchlist" ? "active" : ""}`}
            aria-label={`Watchlist${watchCount > 0 ? ` (${watchCount} judul)` : ""}`}
            title="Watchlist"
          >
            <Bookmark size={19} />
            {watchCount > 0 ? <span className="watch-count">{watchCount}</span> : null}
          </Link>

          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`}>
        <div className="container mobile-menu-inner">
          <form className="header-search mobile-search" action="/cari" method="get" role="search">
            <Search size={17} />
            <input
              type="search"
              name="q"
              placeholder="Cari film atau serial…"
              aria-label="Cari film atau serial"
              autoComplete="off"
              maxLength={100}
            />
          </form>
          <nav aria-label="Navigasi mobile">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={isActive(pathname, link.href) ? "active" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/watchlist"
              className={pathname === "/watchlist" ? "active" : undefined}
            >
              Watchlist
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
