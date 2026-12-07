import Link from "next/link";
import { PlayStoreTesterForm } from "@/components/ui-public/PlayStoreTesterForm";

type Props = {
  className?: string;
};

export function LocalAppBanner({ className }: Props) {
  return (
    <div id="local" className={className}>
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-border/70 bg-white p-5 shadow-sm sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Wekoda Local
        </p>
        <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-foreground">
          Cartelería en la red del lugar. Sin servidor.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Funciona solo en la LAN. No instala un backend, no necesita internet y no se conecta a la nube. El teléfono y la pantalla se encuentran en esa misma red.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/demo#android"
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            data-action="open-android-local"
            data-entity="android-local"
          >
            Android
          </Link>
          <Link
            href="/demo#tizen"
            className="rounded-full border border-primary/30 px-4 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            data-action="open-tizen-local"
            data-entity="tizen-local"
          >
            Samsung
          </Link>
        </div>
        <div className="mt-5 border-t border-border/70 pt-5">
          <h3 className="text-base font-semibold text-foreground">
            Bajarlo por Google Play
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Dejá el email de tu cuenta de Google. Te incluimos como tester del player local y de la app de Control local.
          </p>
          <div className="mt-3">
            <PlayStoreTesterForm />
          </div>
        </div>
      </div>
    </div>
  );
}
