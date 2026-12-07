import { Smartphone } from "lucide-react";

type Props = {
  className?: string;
};

export function AndroidLocalInstall({ className }: Props) {
  return (
    <section id="android" className={className}>
      <div className="mx-auto w-full max-w-7xl">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-secondary">
          <Smartphone className="size-4" aria-hidden />
          Android
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Instalar en Android
        </h2>
        <p className="mt-3 inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-800">
          Próximamente
        </p>
        <p className="mt-4 max-w-3xl text-base text-muted-foreground">
          El APK público se retiró. Era un paquete sin licencia. El player de
          la pantalla llega con el alta, igual que en Samsung. El teléfono y
          la pantalla se encuentran en la red del lugar.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            "Pedí el alta de la pantalla.",
            "Recibís la app de esa licencia.",
            "La abrís en la misma red que el control."
          ].map((step, index) => (
            <li
              key={step}
              className="rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground"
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
