export type CountEvent = "tizen-copy" | "android-copy" | "android-download";

export function countClick(event: CountEvent): void {
  void fetch("/api/count", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event }),
    keepalive: true
  }).catch(() => {});
}
