import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';

import { PageShell } from '@/components/PageLayout';
import { Badge } from '@/components/ui/badge';
import { locales } from '@/i18n/config';
import { getLocale } from '@/i18n/dictionaries';
import { blogPosts, getBlogPost } from '@/lib/blog';

export function generateStaticParams() {
  return locales.flatMap((lang) => blogPosts.map((post) => ({ lang, slug: post.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const [{ slug }, lang] = await Promise.all([params, getLocale()]);
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title[lang]} | Luca Becker`,
    description: post.excerpt[lang],
    openGraph: post.cover ? { images: [{ url: post.cover }] } : undefined,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, lang] = await Promise.all([params, getLocale()]);
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <PageShell>
      <article className="px-4 pb-20 pt-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link
            className="group mb-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            href={`/${lang}/blog`}
          >
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
            {lang === 'de' ? 'Alle Artikel' : 'All posts'}
          </Link>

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

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">{post.title[lang]}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{post.excerpt[lang]}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Badge className="h-6 px-2 text-[11px] font-normal" key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          {post.cover ? (
            <div className="relative mt-8 aspect-[1270/760] w-full overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                alt={post.title[lang]}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                src={post.cover}
              />
            </div>
          ) : null}

          <div className="mt-10 space-y-5 text-[15px] leading-relaxed text-foreground [&_a]:text-amber-600 [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_h3]:pt-4 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            <Markdown>{post.body[lang]}</Markdown>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
