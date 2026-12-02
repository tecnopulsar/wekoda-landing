export type DownloadCounts = {
  tizen: number;
  android: number;
};

export async function getDownloadCounts(): Promise<DownloadCounts | null> {
  try {
    const response = await fetch("http://cms.wekoda.lat/downloads.json", {
      next: { revalidate: 60 }
    });
    if (!response.ok) return null;
    const body = (await response.json()) as Partial<DownloadCounts>;
    const tizen = Number(body.tizen);
    const android = Number(body.android);
    if (!Number.isFinite(tizen) || !Number.isFinite(android)) return null;
    return { tizen, android };
  } catch {
    return null;
  }
}

export function formatDownloads(count: number): string {
  const label = new Intl.NumberFormat("es-AR").format(count);
  return count === 1 ? `${label} descarga` : `${label} descargas`;
}
