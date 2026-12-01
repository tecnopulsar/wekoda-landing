"use client";

import { useState } from "react";
import { CheckCheck, Copy, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TIZEN_LOCAL_URL, tizenLocalMenuSteps } from "@/lib/tizen-local";

type Props = {
  className?: string;
};

export function TizenLocalInstall({ className }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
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
          Aplica a televisores Samsung profesionales con Tizen 6.0 o posterior:
          instalan la aplicación con App Launcher. Escribí esta dirección en
          URL Launcher. El televisor pide{" "}
          <span className="font-mono text-foreground">sssp_config.xml</span> y
          después{" "}
          <span className="font-mono text-foreground">signagelocal.wgt</span>.
          Cuando termine, abrila desde el menú de inicio del Home.
        </p>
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
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {tizenLocalMenuSteps.map((step, index) => (
            <li
              key={step}
              className="rounded-2xl border border-border/70 bg-card px-4 py-3 text-sm text-foreground"
            >
              <span className="mr-2 font-mono text-primary">0{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
