import { Tv } from "lucide-react";

type Props = {
  className?: string;
};

export function TizenLocalInstall({ className }: Props) {
  return (
    <section id="tizen" className={className}>
      <div className="mx-auto w-full max-w-7xl">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-secondary">
          <Tv className="size-4" aria-hidden />
          Samsung
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Instalar en el televisor
        </h2>
        <p className="mt-3 inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-800">
          Próximamente
        </p>
        <p className="mt-4 max-w-3xl text-base text-muted-foreground">
          El televisor profesional no se instala con un archivo público. El
          widget sin licencia se retiró. La dirección del URL Launcher llega
          con el alta de esa pantalla.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            "Pedí el alta de la pantalla.",
            "Recibís la dirección de esa licencia.",
            "La escribís en URL Launcher. La pantalla queda en la red del lugar."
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
