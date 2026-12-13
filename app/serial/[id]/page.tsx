import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailView } from "@/components/detail-view";
import { getDetail } from "@/lib/tmdb";
import { imageUrl } from "@/lib/images";

type Params = { params: Promise<{ id: string }> };

function parseId(raw: string): number | null {
  const value = Number(raw);
  return Number.isInteger(value) && value > 0 ? value : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const numericId = parseId(id);
  if (!numericId) return { title: "Serial tidak ditemukan" };

  const detail = await getDetail("tv", numericId);
  if (!detail) return { title: "Serial tidak ditemukan" };

  const description = detail.overview.slice(0, 160);
  const image = imageUrl(detail.backdropPath, "w1280");

  return {
    title: detail.title,
    description,
    openGraph: {
      title: detail.title,
      description,
      type: "video.tv_show",
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function SeriesDetailPage({ params }: Params) {
  const { id } = await params;
  const numericId = parseId(id);
  if (!numericId) notFound();

  const detail = await getDetail("tv", numericId);
  if (!detail) notFound();

  return <DetailView detail={detail} type="tv" />;
}
