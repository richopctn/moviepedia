import { isDemoMode } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({
    status: "ok",
    app: "moviepedia",
    demoMode: isDemoMode(),
    time: new Date().toISOString(),
  });
}
