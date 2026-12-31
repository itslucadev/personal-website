import { ArrowLeft, ArrowUpRight, Calendar, Clock } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { PageShell } from '@/components/PageLayout';
import { Badge } from '@/components/ui/badge';
import { getLocale } from '@/i18n/dictionaries';
import { blogPosts } from '@/lib/blog';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return {
    title: lang === 'de' ? 'Blog | Luca Becker' : 'Blog | Luca Becker',
    description:
      lang === 'de'
        ? 'Notizen über Mobile-Entwicklung, iOS, Rust und eigene Produkte.'
        : 'Notes on mobile engineering, iOS, Rust, and indie apps.',
  };
}

export default async function BlogIndexPage() {
  const lang = await getLocale();

  return (
    <PageShell>
      <section className="px-4 pb-20 pt-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link
            className="group mb-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            href={`/${lang}`}
          >
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
            {lang === 'de' ? 'Zurück zur Startseite' : 'Back home'}
          </Link>

          <h1 className="font-mono text-xs uppercase tracking-[0.14em] text-amber-600">{'// Blog'}</h1>
          <p className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {lang === 'de' ? 'Notizen zu Apps, iOS & Rust' : 'Notes on apps, iOS & Rust'}
          </p>

          <div className="mt-10 flex flex-col gap-6">
            {blogPosts.map((post) => (
              <Link
                className="group block overflow-hidden rounded-xl border border-border bg-card/40 transition-colors hover:border-amber-600/60"
                href={`/${lang}/blog/${post.slug}`}
                key={post.slug}
              >
                {post.cover ? (
                  <div className="relative aspect-[1270/760] w-full overflow-hidden border-b border-border bg-muted">
                    <Image
                      alt={post.title[lang]}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 768px"
                      src={post.cover}
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {post.readingTime[lang]}
                    </span>
                  </div>
                  <h2 className="mt-3 flex items-start justify-between gap-3 text-lg font-semibold text-foreground transition-colors group-hover:text-amber-600 sm:text-xl">
                    <span>{post.title[lang]}</span>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt[lang]}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <Badge className="h-5 px-2 text-[11px] font-normal" key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
