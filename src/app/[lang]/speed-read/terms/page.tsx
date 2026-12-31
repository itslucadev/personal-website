import type { Metadata } from 'next';
import Link from 'next/link';

import { getLocale } from '@/i18n/dictionaries';

export const metadata: Metadata = {
  title: 'Terms of Use - Speed Read',
  description: 'Terms of use for Speed Read and Speed Read Pro subscriptions.',
};

export default async function SpeedReadTermsPage() {
  const lang = await getLocale();

  return (
    <div className="min-h-screen bg-[#efe7da] text-[#2a1712]">
      <main className="mx-auto max-w-2xl px-6 py-16">
        <Link className="text-xs font-medium text-[#a8401d] hover:underline" href={`/${lang}/speed-read`}>
          ← Speed Read
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Terms of Use</h1>
        <p className="mt-2 text-xs text-[#5f4f43]">Last updated: December 31, 2026</p>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#2a1712]">
          <p>
            By using Speed Read, you agree to these Terms of Use and Apple&apos;s Standard Licensed Application End User
            License Agreement (EULA).
          </p>
          <h2 className="pt-2 text-base font-semibold">Subscriptions &amp; Lifetime Unlock</h2>
          <p>
            Speed Read Pro is available as an auto-renewing Monthly or Yearly subscription (with an optional 7-day free
            trial on the Yearly plan) or as a one-time Lifetime purchase. Payment is charged to your Apple Account at
            confirmation of purchase. Subscriptions automatically renew unless canceled at least 24 hours before the end
            of the current period. Manage or cancel subscriptions in your iPhone App Store account settings.
          </p>
          <h2 className="pt-2 text-base font-semibold">Independent Project</h2>
          <p>
            Speed Read is an independent open-source client (GPL-3.0) and is not affiliated with or endorsed by
            BookOrbit. You are responsible for the content hosted on your own BookOrbit server.
          </p>
        </div>
      </main>
    </div>
  );
}
