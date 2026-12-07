import Link from "next/link";
import { FounderApplyButton } from "@/components/ui-public/FounderApplyButton";
import { PlayStoreTesterForm } from "@/components/ui-public/PlayStoreTesterForm";

const phoneSteps = [
  {
    n: "1",
    title: "Bajá las dos apps",
    body: "En Play Store: el player de la pantalla y el control del celular.",
  },
  {
    n: "2",
    title: "Misma red Wi-Fi",
    body: "Abrís las dos en la red del lugar. Se encuentran solas.",
  },
  {
    n: "3",
    title: "Mandá lo que se ve",
    body: "Desde el celular elegís la pieza. La pantalla la muestra.",
  },
];

const platformPoints = [
  "La misma campaña en las sucursales que corresponden.",
  "Calendario con inicio y fin. Nada sale sin aprobación.",
  "Evidencia de lo que se reprodujo, sin recorrer locales.",
  "Marketing carga. Operación publica. Varias sedes.",
];

export function TwoPaths() {
  return (
    <div className="relative mx-auto w-full max-w-7xl">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Dos escalas. Elegí una.
        </p>
        <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Cartelería con el celular, o a escala de negocio.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
          WeKoda tiene dos productos. El simple se maneja con el teléfono. La plataforma cubre sedes, calendario y aprobación.
        </p>
      </div>

      <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
        <article
          id="celular"
          className="flex flex-col rounded-3xl border border-border/70 bg-white p-5 shadow-sm sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Simple
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Con tu celular
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tres pasos. Las pantallas quedan en tus manos.
          </p>
          <ol className="mt-5 grid gap-3">
            {phoneSteps.map((step) => (
              <li key={step.n} className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {step.n}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">
                    {step.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {step.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-foreground">
            Solo en la LAN. Sin servidor, sin internet y sin nube.
          </p>
          <div className="mt-5 border-t border-border/70 pt-5">
            <h3 className="text-base font-semibold text-foreground">
              Play Store
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Dejá el email de tu cuenta de Google. Entra como tester del player y de la app de control.
            </p>
            <div className="mt-3">
              <PlayStoreTesterForm />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              <Link
                href="/demo"
                className="font-semibold text-primary underline-offset-4 hover:underline"
                data-action="open-local-guides"
                data-entity="local"
              >
                Guías de Android y Samsung
              </Link>
            </p>
          </div>
        </article>

        <article
          id="plataforma"
          className="flex flex-col rounded-3xl border border-slate-800 bg-slate-950 p-5 text-slate-50 shadow-sm sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
            Escala
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
            La plataforma del negocio
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Campañas, sedes y la prueba de que la pieza se vio.
          </p>
          <ul className="mt-5 grid gap-3">
            {platformPoints.map((point) => (
              <li key={point} className="flex gap-3 text-sm text-slate-100">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-sky-300" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <FounderApplyButton className="rounded-full bg-white text-slate-950 shadow-none hover:bg-white/90" />
            <Link
              href="#fundadores"
              className="inline-flex h-11 items-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white hover:bg-white/10"
              data-action="see-founder-program"
              data-entity="founder-program"
            >
              Ver el acuerdo
            </Link>
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-slate-400">
            Cohorte chica de sitios fundadores
          </p>
        </article>
      </div>
    </div>
  );
}
