import centroids from "../../data/country-centroids.json";

type Centroid = { name: string; lat: number; lng: number };
const C = centroids as Record<string, Centroid>;

export function country(code: string | null | undefined): Centroid | null {
  return code ? C[code.toUpperCase()] ?? null : null;
}

export function countryName(code: string | null | undefined): string {
  return country(code)?.name ?? code ?? "Unknown";
}

// Deterministic jitter so many points in one country don't stack on the
// centroid, and stay put across polls.
export function jitter(seed: string, spread: number): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return ((Math.abs(h) % 10000) / 10000 - 0.5) * 2 * spread;
}

// Search every known country by name or ISO code (used by the country search box).
export function searchCountries(query: string, limit = 8): { code: string; name: string }[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits = Object.entries(C)
    .filter(([code, c]) => c.name.toLowerCase().includes(q) || code.toLowerCase() === q)
    .map(([code, c]) => ({ code, name: c.name, starts: c.name.toLowerCase().startsWith(q) || code.toLowerCase() === q }));
  hits.sort((a, b) => Number(b.starts) - Number(a.starts) || a.name.localeCompare(b.name));
  return hits.slice(0, limit).map(({ code, name }) => ({ code, name }));
}
