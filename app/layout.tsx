import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { safeSiteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(safeSiteUrl()),
  title: {
    default: "Moviepedia — Jelajahi Film, Serial & Anime",
    template: "%s | Moviepedia",
  },
  description:
    "Moviepedia adalah katalog film, serial, dan anime: jelajahi judul populer, cari favoritmu, simpan watchlist, dan tonton trailer resminya.",
  applicationName: "Moviepedia",
  keywords: ["film", "serial", "anime", "katalog film", "trailer", "watchlist", "moviepedia"],
  openGraph: {
    title: "Moviepedia — Jelajahi Film, Serial & Anime",
    description:
      "Katalog film, serial, dan anime dengan trailer resmi. Temukan judul baru dan simpan watchlist-mu.",
    type: "website",
    locale: "id_ID",
    siteName: "Moviepedia",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moviepedia",
    description: "Katalog film, serial, dan anime dengan trailer resmi.",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
