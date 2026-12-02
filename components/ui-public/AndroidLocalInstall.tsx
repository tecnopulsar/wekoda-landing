"use client";

import { useState } from "react";
import { CheckCheck, ChevronDown, Copy, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { requestContactWithInterest } from "@/lib/constants";
import {
  ANDROID_LOCAL_APK,
  ANDROID_LOCAL_URL,
  ANDROID_PLAY_TESTER_INTEREST,
  androidLocalGuide,
  androidLocalRequirements
} from "@/lib/android-local";
import { countClick } from "@/lib/count-click";
import { formatDownloads } from "@/lib/download-counts";

type Props = {
  className?: string;
  downloads?: number | null;
};

export function AndroidLocalInstall({ className, downloads = null }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
    countClick("android-copy");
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
          Descargá{" "}
          <span className="font-mono text-foreground">wekoda-local.apk</span> y
          pasalo al teléfono o al televisor desde la PC con{" "}
          <span className="font-mono text-foreground">adb</span>.
        </p>
        {typeof downloads === "number" ? (
          <p className="mt-3 text-sm font-semibold text-foreground">
            {formatDownloads(downloads)}
          </p>
        ) : null}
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
              onClick={() => countClick("android-download")}
              data-action="download-android-local-apk"
              data-entity="android-local"
            >
              Descargar APK
            </a>
          </Button>
        </div>

        <details className="group mt-6 rounded-2xl border border-border/70 bg-card">
          <summary
            className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-semibold text-foreground"
            data-action="toggle-android-local-guide"
            data-entity="android-local"
          >
            Guía de instalación
            <ChevronDown
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="border-t border-border/70 p-4">
            <h3 className="text-lg font-semibold text-foreground">Qué necesitás</h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {androidLocalRequirements.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              Platform-Tools se descarga en{" "}
              <a
                className="font-medium text-primary underline-offset-4 hover:underline"
                href="https://developer.android.com/tools/releases/platform-tools"
                rel="noopener noreferrer"
                target="_blank"
                data-action="open-android-platform-tools"
                data-entity="android-local"
              >
                developer.android.com/tools/releases/platform-tools
              </a>
              . Después de descomprimirlo,{" "}
              <span className="font-mono text-foreground">adb</span> tiene que
              estar en el PATH.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-foreground">
              Instalar desde Descargas
            </h3>
            <ol className="mt-3 grid gap-3">
              {androidLocalGuide.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground"
                >
                  <p>
                    <span className="mr-2 font-mono text-primary">0{index + 1}</span>
                    <span className="font-semibold">{step.title}</span>
                  </p>
                  <p className="mt-1 text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
            <pre className="mt-3 overflow-x-auto rounded-2xl border border-border/70 bg-slate-950 px-4 py-3 font-mono text-sm text-slate-50">
              <code>{`adb devices
adb install -r wekoda-local.apk
adb -s SERIAL install -r wekoda-local.apk`}</code>
            </pre>
          </div>
        </details>

        <div className="mt-8 rounded-2xl border border-border/70 bg-card px-4 py-4 sm:px-5">
          <h3 className="text-lg font-semibold text-foreground">Play Store</h3>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            Más adelante Wekoda Local va a publicarse en Google Play. Si querés
            colaborar como tester, inscribite y te avisamos cuando se abra la
            prueba.
          </p>
          <Button
            type="button"
            className="mt-4 h-11 rounded-full"
            onClick={() => requestContactWithInterest(ANDROID_PLAY_TESTER_INTEREST)}
            data-action="join-android-play-tester"
            data-entity="android-local"
          >
            Inscribirme como tester
          </Button>
        </div>
      </div>
    </section>
  );
}
