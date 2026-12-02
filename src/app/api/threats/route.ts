import { buildSnapshot } from "@/lib/live/snapshot";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// One snapshot for the whole dashboard. Upstream calls are cached already (lib/live/http.ts),
// so polling every minute is cheap. Compression is left to the platform (Next/Vercel);
// gzipping by hand here caused double encoding and an "Offline" status.
export async function GET() {
  const body = JSON.stringify(await buildSnapshot());
  return new Response(body, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
    },
  });
}
