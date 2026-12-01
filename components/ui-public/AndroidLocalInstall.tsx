"use client";

import { useState } from "react";
import { CheckCheck, Copy, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ANDROID_LOCAL_APK, ANDROID_LOCAL_URL, androidLocalMenuSteps } from "@/lib/android-local";

type Props = {
  className?: string;
};

export function AndroidLocalInstall({ className }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(ANDROID_LOCAL_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="android" className={className}>
      <div className="mx-auto w-full max-w-7xl">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-secondary">
          <Smartphone className="size-4" aria-hidden />
          Android
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Instalar Wekoda Local en Android
        </h2>
        <p className="mt-3 max-w-3xl text-base text-muted-foreground">
          Aplica a televisores Android y a teléfonos. Abrí esta dirección y
          descargá{" "}
          <span className="font-mono text-foreground">wekoda-local.apk</span>.
          El paquete va firmado y con el código ofuscado. Al abrirlo, la
          pantalla muestra el PIN para emparejarlo con la app de control.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
          <code className="min-w-0 flex-1 truncate rounded-xl border border-border/70 bg-slate-50 px-4 py-3 font-mono text-sm text-foreground">
            {ANDROID_LOCAL_URL}
          </code>
          <Button
            type="button"
            variant="outline"
            className="h-11 shrink-0 rounded-full"
            onClick={() => void copyUrl()}
            data-action="copy-android-local-url"
            data-entity="android-local"
          >
            {copied ? (
              <CheckCheck className="size-4" aria-hidden />
            ) : (
              <Copy className="size-4" aria-hidden />
            )}
            {copied ? "Copiada" : "Copiar dirección"}
          </Button>
          <Button asChild className="h-11 shrink-0 rounded-full">
            <a
              href={ANDROID_LOCAL_APK}
              data-action="download-android-local-apk"
              data-entity="android-local"
            >
              Descargar APK
            </a>
          </Button>
        </div>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {androidLocalMenuSteps.map((step, index) => (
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
