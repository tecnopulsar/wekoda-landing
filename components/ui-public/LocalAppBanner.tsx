import Link from "next/link";

type Props = {
  className?: string;
};

export function LocalAppBanner({ className }: Props) {
  return (
    <div className={className}>
      <div className="local-app-banner mx-auto w-full max-w-3xl">
        <div className="flex justify-between px-8 sm:px-14" aria-hidden>
          <span className="relative h-8 w-px bg-slate-500/80">
            <span className="absolute -left-1 top-0 size-2 rounded-full border border-slate-500 bg-slate-200" />
          </span>
          <span className="relative h-8 w-px bg-slate-500/80">
            <span className="absolute -left-1 top-0 size-2 rounded-full border border-slate-500 bg-slate-200" />
          </span>
        </div>
        <div className="rounded-md bg-gradient-to-br from-primary to-primary/80 px-5 py-4 text-white shadow-[0_16px_30px_-18px_rgba(15,23,42,0.85)] sm:px-6">
          <p className="text-balance text-center text-base font-semibold leading-snug sm:text-lg">
            No dejes pasar la oportunidad de descargar la app local de WeKoda
            para dispositivos Android y TV Samsung profesional.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/demo#android"
              className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
              data-action="open-android-local"
              data-entity="android-local"
            >
              Descargar para Android
            </Link>
            <Link
              href="/demo#tizen"
              className="rounded-full border border-white/70 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              data-action="open-tizen-local"
              data-entity="tizen-local"
            >
              Instalar en Samsung
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
