import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { getLocale } from '@/i18n/dictionaries';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return {
    title: 'Speed Read - BookOrbit RSVP Reader for iOS',
    description:
      lang === 'de'
        ? 'Lies deine selbst gehosteten BookOrbit-EPUBs Wort für Wort auf dem iPhone - mit rotem Ankerbuchstaben, Fokusmodus, Offline-Sync und nativem iOS Liquid Glass.'
        : 'Read your self-hosted BookOrbit EPUBs one word at a time on iPhone - with a fixed red anchor letter, focus mode, offline sync, and native iOS Liquid Glass.',
    openGraph: {
      images: [{ url: '/speed-read/hero.png' }],
    },
  };
}

export default async function SpeedReadLandingPage() {
  const lang = await getLocale();
  const de = lang === 'de';

  const features = de
    ? [
        {
          title: 'Ein Wort nach dem anderen',
          body: 'Ein fester roter Ankerbuchstabe hält dein Auge ruhig. Lange Wörter werden sauber an der Wortfuge getrennt, Zahlen bleiben bei ihrer Einheit.',
          img: '/speed-read/focus.png',
        },
        {
          title: 'Pausiert für Bilder & Tabellen',
          body: 'Illustrationen und Tabellen erscheinen im Ganzen. Ein Tipp liest weiter - oder überspringe sie in den Optionen.',
          img: '/speed-read/visuals.png',
        },
        {
          title: 'Jederzeit zurück zur Buchseite',
          body: 'Tippe auf einen Absatz, um genau dort weiterzulesen. Dein Lesestand synchronisiert automatisch mit BookOrbit - auch nach Offline-Sessions.',
          img: '/speed-read/page.png',
        },
      ]
    : [
        {
          title: 'One word at a time',
          body: 'One fixed red anchor letter keeps your eye still. Long words split cleanly at syllable boundaries and numbers stay with their units.',
          img: '/speed-read/focus.png',
        },
        {
          title: 'Pauses for visuals',
          body: 'Pictures and tables appear whole so nothing flashes past. Tap anywhere to resume - or skip them in Options.',
          img: '/speed-read/visuals.png',
        },
        {
          title: 'Back to the page any time',
          body: 'Tap any paragraph to jump right in. Your reading progress syncs back to BookOrbit, and downloaded books work offline.',
          img: '/speed-read/page.png',
        },
      ];

  const plans = de
    ? [
        { name: 'Monatlich', price: '1,99 €', detail: 'pro Monat · jederzeit kündbar' },
        { name: 'Jährlich', price: '14,99 €', detail: '7 Tage gratis, danach 14,99 €/Jahr', highlight: true },
        { name: 'Lifetime', price: '39,99 €', detail: 'Einmalzahlung · für immer deins' },
      ]
    : [
        { name: 'Monthly', price: '€1.99', detail: 'per month · cancel any time' },
        { name: 'Yearly', price: '€14.99', detail: '7-day free trial, then €14.99/year', highlight: true },
        { name: 'Lifetime', price: '€39.99', detail: 'One-time purchase · yours forever' },
      ];

  return (
    <div className="min-h-screen bg-[#efe7da] text-[#2a1712]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <Image alt="Speed Read" className="rounded-xl shadow-sm" height={36} src="/speed-read/icon.png" width={36} />
          <span className="text-base font-semibold tracking-tight">Speed Read</span>
        </div>
        <nav className="flex items-center gap-5 text-sm text-[#5f4f43]">
          <Link className="hover:text-[#2a1712]" href={`/${lang}/blog/speed-read`}>
            Blog
          </Link>
          <a
            className="hover:text-[#2a1712]"
            href="https://github.com/itslucadev/speed-read"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <Link className="hover:text-[#2a1712]" href={`/${lang}/speed-read/support`}>
            Support
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-6">
        <section className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a8401d]">
            {de ? 'Für iPhone & BookOrbit' : 'For iPhone & BookOrbit'}
          </p>
          <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            {de ? 'Deine Bücher, ein Wort nach dem anderen.' : 'Your books, one word at a time.'}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5f4f43]">
            {de
              ? 'Open-Source RSVP-Reader für deine selbst gehostete BookOrbit-Bibliothek - mit nativem iOS Liquid Glass, Offline-Modus und eingebauter Demo-Bibliothek.'
              : 'Open-source RSVP reader for your self-hosted BookOrbit library - with native iOS Liquid Glass, offline downloads, and a built-in demo library.'}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              className="inline-flex h-12 items-center rounded-full bg-[#a8401d] px-7 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
              href="#pricing"
            >
              {de ? 'Speed Read Pro ansehen' : 'See Speed Read Pro'}
            </a>
            <a
              className="inline-flex h-12 items-center rounded-full border border-[#d8cbb6] bg-[#f9f4ea] px-6 text-sm font-medium text-[#2a1712] transition-colors hover:bg-white"
              href="https://github.com/itslucadev/speed-read"
              rel="noopener noreferrer"
              target="_blank"
            >
              {de ? 'Quellcode auf GitHub' : 'Source on GitHub'}
            </a>
          </div>
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#d8cbb6] shadow-lg">
            <Image
              alt="Speed Read on iPhone"
              className="h-auto w-full"
              height={760}
              priority
              src="/speed-read/hero.png"
              width={1270}
            />
          </div>
        </section>

        <section className="mt-20 space-y-14">
          {features.map((f) => (
            <div className="grid items-center gap-8 md:grid-cols-2" key={f.title}>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{f.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#5f4f43]">{f.body}</p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#d8cbb6] shadow-md">
                <Image alt={f.title} className="h-auto w-full" height={760} src={f.img} width={1270} />
              </div>
            </div>
          ))}
        </section>

        <section className="mt-24" id="pricing">
          <h2 className="text-center text-3xl font-bold tracking-tight">Speed Read Pro</h2>
          <p className="mt-2 text-center text-sm text-[#5f4f43]">
            {de
              ? 'Alle Funktionen inklusive. In-App-Käufe über Apple App Store.'
              : 'Every feature included. In-app purchases handled by the Apple App Store.'}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {plans.map((p) => (
              <div
                className={`rounded-2xl border p-6 ${
                  p.highlight ? 'border-[#a8401d] bg-[#f9f4ea] shadow-md' : 'border-[#d8cbb6] bg-[#f9f4ea]/70'
                }`}
                key={p.name}
              >
                <div className="text-sm font-semibold text-[#5f4f43]">{p.name}</div>
                <div className="mt-2 text-3xl font-bold">{p.price}</div>
                <div className="mt-2 text-xs text-[#5f4f43]">{p.detail}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d8cbb6] py-8 text-center text-xs text-[#5f4f43]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-6 px-6">
          <span>© 2026 Luca Becker</span>
          <Link className="hover:text-[#2a1712]" href={`/${lang}/speed-read/privacy`}>
            {de ? 'Datenschutz' : 'Privacy Policy'}
          </Link>
          <Link className="hover:text-[#2a1712]" href={`/${lang}/speed-read/terms`}>
            {de ? 'Nutzungsbedingungen' : 'Terms of Use'}
          </Link>
          <Link className="hover:text-[#2a1712]" href={`/${lang}/speed-read/support`}>
            Support
          </Link>
          <a className="hover:text-[#2a1712]" href="https://lucabecker.dev">
            lucabecker.dev
          </a>
        </div>
      </footer>
    </div>
  );
}
