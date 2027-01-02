'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import { type Locale, type Localized, localePath } from '@/i18n/config';
import { format } from '@/i18n/format';
import { useI18n } from '@/i18n/I18nProvider';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { WorkEntry as WorkEntryModel, WorkKind } from '@/lib/work';

import { WorkVideo } from './WorkVideo';

const FOCUS =
  'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2';

const KIND_CHIP: Record<WorkKind, string> = {
  product: 'bg-[#DBEAFE] text-[#1E40AF]',
  'open-source': 'bg-violet-100 text-violet-800',
  client: 'bg-[#DCFCE7] text-[#166534]',
  'in-development': 'bg-[#FEF3C7] text-[#92400E]',
  private: 'bg-[#EEF0F3] text-[#5F6B7A]',
};

type Action = WorkEntryModel['actions'][number];

/** Files are either shared by both languages or exist once per language. */
function localized(value: string | Localized, lang: Locale) {
  return typeof value === 'string' ? value : value[lang];
}

function anchorProps(action: Action) {
  return action.external ? { rel: 'noopener noreferrer', target: '_blank' } : {};
}

/** Internal paths get the locale prefix; absolute URLs pass through. */
function actionHref(action: Action, lang: Locale) {
  return action.href.startsWith('/') ? localePath(lang, action.href) : action.href;
}

/** Filled pill, sized to sit beside Apple's 40px badge. */
function PrimaryAction({ action }: { action: Action }) {
  const { lang } = useI18n();
  const className = cn(
    'inline-flex h-10 items-center rounded-full bg-foreground px-5 font-sans text-sm font-medium text-background transition-colors hover:bg-amber-600',
    FOCUS,
  );
  if (action.external) {
    return (
      <a className={className} href={actionHref(action, lang)} {...anchorProps(action)}>
        {action.label[lang]}
      </a>
    );
  }
  return (
    <Link className={className} href={actionHref(action, lang)}>
      {action.label[lang]}
    </Link>
  );
}

function TextAction({ action }: { action: Action }) {
  const { lang } = useI18n();
  const className = cn(
    'font-mono text-[11px] uppercase tracking-[0.1em] text-amber-600 transition-colors hover:text-amber-700',
    FOCUS,
  );
  const label = `${action.label[lang]} →`;
  if (action.external) {
    return (
      <a className={className} href={actionHref(action, lang)} {...anchorProps(action)}>
        {label}
      </a>
    );
  }
  return (
    <Link className={className} href={actionHref(action, lang)}>
      {label}
    </Link>
  );
}

/**
 * Apple's badge, used only for links that lead to the App Store, at the 40px
 * minimum height and with the quarter-height clear space the guidelines ask
 * for. Never animated.
 */
function AppStoreBadge({ href, title }: { href: string; title: string }) {
  const { dict } = useI18n();
  return (
    <a
      aria-label={format(dict.work.appStore, { title })}
      className={cn('inline-flex p-2.5', FOCUS)}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <Image alt="" height={40} src="/badges/app-store-badge.svg" unoptimized width={120} />
    </a>
  );
}

function PrivateNote({ kind }: { kind: WorkKind }) {
  const { dict } = useI18n();
  if (kind !== 'private') {
    return null;
  }
  return <p className="mt-5 font-mono text-[11px] text-muted-foreground">{dict.work.privateNote}</p>;
}

function Actions({ entry }: { entry: WorkEntryModel }) {
  if (!entry.appStore && entry.actions.length === 0) {
    return <PrivateNote kind={entry.kind} />;
  }

  const primary = entry.actions.filter((action) => action.primary);
  const secondary = entry.actions.filter((action) => !action.primary);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
      {entry.appStore ? (
        <span className="-m-2.5">
          <AppStoreBadge href={entry.appStore} title={entry.title} />
        </span>
      ) : null}
      {primary.map((action) => (
        <PrimaryAction action={action} key={action.href} />
      ))}
      {secondary.map((action) => (
        <TextAction action={action} key={action.href} />
      ))}
    </div>
  );
}

/** Scroll-triggered fade-up, skipped entirely under reduced motion. */
function reveal(reduceMotion: boolean | null) {
  if (reduceMotion) {
    return { initial: false as const };
  }
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
  };
}

/** `priority` marks the first entry's image, which is the homepage LCP candidate. */
export function WorkEntry({ entry, priority = false }: { entry: WorkEntryModel; priority?: boolean }) {
  const reduceMotion = useReducedMotion();
  const { dict, lang } = useI18n();
  const metaParts = [entry.year, ...entry.stack].filter(Boolean);

  return (
    <motion.article
      className="scroll-mt-24"
      id={entry.slug}
      transition={{ duration: 0.5, ease }}
      viewport={{ once: true, amount: 0.2 }}
      {...reveal(reduceMotion)}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span
          className={cn(
            'inline-flex items-center rounded-[2px] px-1.5 py-0.5 font-mono text-[11px]',
            KIND_CHIP[entry.kind],
          )}
        >
          {dict.work.kinds[entry.kind]}
        </span>
        {metaParts.length > 0 ? (
          <span className="font-mono text-[11px] text-muted-foreground">{metaParts.join(' · ')}</span>
        ) : null}
      </div>

      <h3 className="mt-3 flex items-center gap-3 font-serif text-[30px] leading-tight text-foreground">
        {entry.logo ? (
          <Image
            alt=""
            className="size-7 shrink-0 rounded-[6px] object-contain"
            height={28}
            src={entry.logo}
            width={28}
          />
        ) : null}
        {entry.title}
      </h3>

      <p className="mt-3 max-w-[48ch] font-serif text-[17px] italic text-muted-foreground">{entry.dek[lang]}</p>

      {entry.image ? (
        <div className="relative mt-6 overflow-hidden rounded-[8px] border border-[#DCE2EA] bg-[#F3F5F8]">
          <Image
            alt={entry.image.alt[lang]}
            className="block h-auto w-full"
            height={entry.image.height}
            priority={priority}
            sizes="(min-width: 1024px) 700px, 100vw"
            src={localized(entry.image.src, lang)}
            width={entry.image.width}
          />
          {entry.image.video ? <WorkVideo key={lang} src={localized(entry.image.video, lang)} /> : null}
        </div>
      ) : null}

      <Actions entry={entry} />
    </motion.article>
  );
}
