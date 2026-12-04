/** Download-Zahlen live von der Modrinth-API (öffentlich, ohne Schlüssel). */
export async function modrinthDownloads(slug: string): Promise<number | null> {
  try {
    const res = await fetch(`https://api.modrinth.com/v2/project/${encodeURIComponent(slug)}`, {
      headers: { 'User-Agent': 'Flux0Network/flux0.dev (https://flux0.dev)' },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { downloads?: unknown };
    return typeof data.downloads === 'number' ? data.downloads : null;
  } catch {
    return null;
  }
}
