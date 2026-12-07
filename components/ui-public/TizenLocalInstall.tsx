"use client";

import { useState } from "react";
import { CheckCheck, ChevronDown, Copy, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { countClick } from "@/lib/count-click";
import { formatDownloads } from "@/lib/download-counts";
import { TIZEN_LOCAL_URL, tizenLocalMenuSteps } from "@/lib/tizen-local";

type Props = {
  className?: string;
  downloads?: number | null;
};

export function TizenLocalInstall({ className, downloads = null }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
    countClick("tizen-copy");
    try {
      await navigator.clipboard.writeText(TIZEN_LOCAL_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="tizen" className={className}>
      <div className="mx-auto w-full max-w-7xl">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-secondary">
          <Tv className="size-4" aria-hidden />
          Samsung
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Instalar Wekoda Local en el televisor
        </h2>
        <p className="mt-3 max-w-3xl text-base text-muted-foreground">
          Aplica a televisores Samsung profesionales con Tizen 6.0 o posterior.
          La pantalla queda en la LAN: no instala backend y no sale a internet.
          Escribí esta dirección en URL Launcher.
        </p>
        {typeof downloads === "number" ? (
          <p className="mt-3 text-sm font-semibold text-foreground">
            {formatDownloads(downloads)}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
          <code className="min-w-0 flex-1 truncate rounded-xl border border-border/70 bg-slate-50 px-4 py-3 font-mono text-sm text-foreground">
            {TIZEN_LOCAL_URL}
          </code>
          <Button
            type="button"
            variant="outline"
            className="h-11 shrink-0 rounded-full"
            onClick={() => void copyUrl()}
            data-action="copy-tizen-local-url"
            data-entity="tizen-local"
          >
            {copied ? (
              <CheckCheck className="size-4" aria-hidden />
            ) : (
              <Copy className="size-4" aria-hidden />
            )}
            {copied ? "Copiada" : "Copiar dirección"}
          </Button>
        </div>
        <details className="group mt-6 rounded-2xl border border-border/70 bg-card">
          <summary
            className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-semibold text-foreground"
            data-action="toggle-tizen-local-guide"
            data-entity="tizen-local"
          >
            Guía de instalación
            <ChevronDown
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <ol className="grid gap-3 border-t border-border/70 p-4 sm:grid-cols-2">
            {tizenLocalMenuSteps.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground"
              >
                <span className="mr-2 font-mono text-primary">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
}
