import type { Metadata } from 'next';
import { AndroidLocalInstall } from '@/components/ui-public/AndroidLocalInstall';
import { LocalAppBanner } from '@/components/ui-public/LocalAppBanner';
import { TizenLocalInstall } from '@/components/ui-public/TizenLocalInstall';
import { absoluteUrl } from '@/lib/seo';

const PATH = '/demo';
const title = 'Wekoda Local en la LAN';
const description =
  'La pantalla de Wekoda Local se instala con la licencia del lugar. Samsung y Android, próximamente. Sin archivo público.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    type: 'article',
    url: absoluteUrl(PATH),
    title,
    description,
  },
};

export default function LocalDemoPage() {
  return (
    <div className='flex w-full flex-1 flex-col'>
      <header className='bg-slate-50 px-4 pb-4 pt-12 sm:px-6 md:pt-16'>
        <div className='mx-auto w-full max-w-7xl'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-primary'>
            Escala simple · con el celular
          </p>
          <h1 className='mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-4xl'>
            Solo en la red del lugar
          </h1>
          <p className='mt-4 max-w-3xl text-base text-muted-foreground md:text-lg'>
            No instala un backend. No necesita internet ni una conexión a la
            nube. La pantalla llega con la licencia del lugar.
          </p>
        </div>
        <LocalAppBanner className='mt-8' />
      </header>

      <TizenLocalInstall
        className='border-y border-border/60 bg-white px-4 py-12 sm:px-6 md:py-16'
      />
      <AndroidLocalInstall
        className='border-y border-border/60 bg-slate-50 px-4 py-12 sm:px-6 md:py-16'
      />
    </div>
  );
}
