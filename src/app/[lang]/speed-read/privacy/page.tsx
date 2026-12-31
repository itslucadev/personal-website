import type { Metadata } from 'next';
import Link from 'next/link';

import { getLocale } from '@/i18n/dictionaries';

export const metadata: Metadata = {
  title: 'Privacy Policy - Speed Read',
  description: 'Privacy policy for the Speed Read iOS app.',
};

export default async function SpeedReadPrivacyPage() {
  const lang = await getLocale();
  const de = lang === 'de';

  return (
    <div className="min-h-screen bg-[#efe7da] text-[#2a1712]">
      <main className="mx-auto max-w-2xl px-6 py-16">
        <Link className="text-xs font-medium text-[#a8401d] hover:underline" href={`/${lang}/speed-read`}>
          ← Speed Read
        </Link>
        <h1 className="mt-4 text-3xl font-bold">{de ? 'Datenschutzerklärung' : 'Privacy Policy'}</h1>
        <p className="mt-2 text-xs text-[#5f4f43]">Last updated: December 31, 2026</p>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#2a1712]">
          <p>
            Speed Read is developed by Luca Becker. We respect your privacy and do not collect, track, sell, or share
            personal data.
          </p>
          <h2 className="pt-2 text-base font-semibold">1. Data stored on your device</h2>
          <p>
            Your BookOrbit server address and API key are stored exclusively in the Apple Keychain on your device.
            Downloaded EPUB chapters, cover images, and reading progress stay locally on your iPhone and are only
            communicated directly between your device and the BookOrbit server you configure.
          </p>
          <h2 className="pt-2 text-base font-semibold">2. No analytics or third-party tracking</h2>
          <p>
            Speed Read contains no advertising SDKs, no analytics trackers, and no third-party telemetry. We never
            receive copies of your books, reading history, or server credentials.
          </p>
          <h2 className="pt-2 text-base font-semibold">3. In-App Purchases</h2>
          <p>
            Subscriptions and lifetime purchases are processed exclusively by Apple through StoreKit / the Apple App
            Store. We do not receive your payment details.
          </p>
          <h2 className="pt-2 text-base font-semibold">4. Contact</h2>
          <p>
            Questions about privacy? Reach out via{' '}
            <a className="text-[#a8401d] underline" href="mailto:support@lucabecker.dev">
              support@lucabecker.dev
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
