import type { Metadata } from 'next';
import Link from 'next/link';

import { getLocale } from '@/i18n/dictionaries';

export const metadata: Metadata = {
  title: 'Support - Speed Read',
  description: 'Support and FAQ for Speed Read on iOS.',
};

export default async function SpeedReadSupportPage() {
  const lang = await getLocale();
  const de = lang === 'de';

  return (
    <div className="min-h-screen bg-[#efe7da] text-[#2a1712]">
      <main className="mx-auto max-w-2xl px-6 py-16">
        <Link className="text-xs font-medium text-[#a8401d] hover:underline" href={`/${lang}/speed-read`}>
          ← Speed Read
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Support</h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed">
          <div className="rounded-2xl border border-[#d8cbb6] bg-[#f9f4ea] p-5">
            <h2 className="font-semibold">
              {de ? 'Wie verbinde ich meinen BookOrbit-Server?' : 'How do I connect my BookOrbit server?'}
            </h2>
            <p className="mt-2 text-[#5f4f43]">
              {de
                ? 'Öffne BookOrbit im Browser, gehe zu Einstellungen → API-Schlüssel und erstelle einen neuen Schlüssel mit Lese- und Schreibrecht. Trage danach Server-URL und Schlüssel in Speed Read ein.'
                : 'Open BookOrbit in your browser, go to Settings → API Keys, and create a new key with read and write permissions. Then paste your server URL and key into Speed Read.'}
            </p>
          </div>
          <div className="rounded-2xl border border-[#d8cbb6] bg-[#f9f4ea] p-5">
            <h2 className="font-semibold">{de ? 'Kontakt & Fehler melden' : 'Contact & bug reports'}</h2>
            <p className="mt-2 text-[#5f4f43]">
              Email:{' '}
              <a className="text-[#a8401d] underline" href="mailto:support@lucabecker.dev">
                support@lucabecker.dev
              </a>
              <br />
              GitHub:{' '}
              <a
                className="text-[#a8401d] underline"
                href="https://github.com/itslucadev/speed-read/issues"
                rel="noopener noreferrer"
                target="_blank"
              >
                github.com/itslucadev/speed-read/issues
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
