import type { Localized } from '@/i18n/config';

export type WorkKind = 'product' | 'open-source' | 'client' | 'in-development' | 'private';

export interface WorkEntry {
  actions: {
    label: Localized;
    /** Internal paths are written without the locale prefix; it is added when rendered. */
    href: string;
    external?: boolean;
    /** Rendered as a filled button instead of a text link. */
    primary?: boolean;
  }[];
  /** App Store product page; renders Apple's badge as the first action. */
  appStore?: string;
  dek: Localized;
  image?: {
    src: string | Localized;
    alt: Localized;
    width: number;
    height: number;
    /** Path of a silent loop that starts on `src`, without `-720.mp4`, `-1080.webm` and so on. */
    video?: string | Localized;
  };
  kind: WorkKind;
  /** Small mark shown before the title. */
  logo?: string;
  slug: string;
  stack: string[];
  title: string;
  year?: string;
}

export const projects: WorkEntry[] = [
  {
    slug: 'gallium',
    title: 'Gallium',
    kind: 'open-source',
    year: '2026',
    stack: ['Swift', 'SwiftUI', 'Metal'],
    dek: {
      en: "The open-source alternative to OpenAI's Skydive: a native Mac agent you talk to. It sees your screen, clicks and types for you, and asks before it sends, buys or deletes. In early development, built in public.",
      de: 'Die Open-Source-Alternative zu OpenAIs Skydive: ein nativer Mac-Agent, mit dem du sprichst. Er sieht deinen Bildschirm, klickt und tippt für dich und fragt nach, bevor er etwas sendet, kauft oder löscht. In früher Entwicklung, öffentlich gebaut.',
    },
    logo: '/projects/logo-gallium.png',
    image: {
      src: {
        en: '/projects/gallium-en.webp',
        de: '/projects/gallium-de.webp',
      },
      alt: {
        en: 'Staged demo of Gallium: asked by voice, it moves a call in the calendar to Friday and asks before it sends the message',
        de: 'Nachgestellte Demo von Gallium: Auf Zuruf verschiebt es ein Telefonat im Kalender auf Freitag und fragt nach, bevor es die Nachricht sendet',
      },
      width: 1920,
      height: 1080,
      video: { en: '/projects/gallium-en', de: '/projects/gallium-de' },
    },
    actions: [
      {
        label: { en: 'View on GitHub', de: 'Auf GitHub ansehen' },
        href: 'https://github.com/itslucadev/gallium',
        primary: true,
        external: true,
      },
    ],
  },
  {
    slug: 'pool-vision',
    title: 'Pool-Vision',
    kind: 'in-development',
    year: '2026',
    stack: ['React', 'TypeScript', 'Python', 'ONNX'],
    dek: {
      en: 'Camera and projector billiard trainer. Detects balls and pockets on the table and projects drills directly onto the cloth.',
      de: 'Billard-Trainer mit Kamera und Beamer. Erkennt Kugeln und Taschen am Tisch und projiziert Übungen direkt auf das Tuch.',
    },
    logo: '/projects/logo-pool-vision.svg',
    image: {
      src: { en: '/projects/pool-vision-en.webp', de: '/projects/pool-vision-de.webp' },
      alt: {
        en: 'Pool-Vision drill on a blue table: the projected light marks the balls, the pocket and the landing zone, then shows the result',
        de: 'Übung in Pool-Vision auf einem blauen Tisch: Das projizierte Licht markiert Kugeln, Tasche und Zielzone und zeigt danach das Ergebnis',
      },
      width: 1920,
      height: 1080,
      video: { en: '/projects/pool-vision-en', de: '/projects/pool-vision-de' },
    },
    actions: [],
  },
  {
    slug: 'billiard-rank',
    title: 'Billiard-Rank',
    kind: 'in-development',
    year: '2026',
    stack: ['Next.js', 'Hono', 'PostgreSQL'],
    dek: {
      en: 'Billiard tournament platform for clubs. Brackets, live table scoring on tablets and OBS stream overlays in one place.',
      de: 'Billard-Turnierplattform für Vereine. Turnierbäume, Live-Zählung auf Tablets am Tisch und OBS-Stream-Overlays an einem Ort.',
    },
    logo: '/projects/logo-billiard-rank.svg',
    image: {
      src: '/projects/billiard-rank.webp',
      alt: {
        en: 'Billiard-Rank: the stream overlay counts the semifinal live, and the winner moves on to the final in the bracket',
        de: 'Billiard-Rank: Das Stream-Overlay zählt das Halbfinale live mit, die Siegerin rückt im Turnierbaum ins Finale vor',
      },
      width: 1920,
      height: 1080,
      video: '/projects/billiard-rank',
    },
    actions: [],
  },
  {
    slug: 'minimafinance',
    title: 'MinimaFinance',
    kind: 'product',
    stack: ['React Native', 'Expo'],
    dek: {
      en: 'Track daily spending in a grid, with custom categories and bill reminders. Everything stays on the device.',
      de: 'Tägliche Ausgaben in einem Raster erfassen, mit eigenen Kategorien und Erinnerungen an Rechnungen. Alles bleibt auf dem Gerät.',
    },
    logo: '/projects/logo-minimafinance.svg',
    image: {
      src: '/projects/minimafinance-og.webp',
      alt: {
        en: 'Minima Finance, simple expense tracking app for iPhone',
        de: 'Minima Finance, eine einfache App zum Erfassen von Ausgaben für das iPhone',
      },
      width: 1200,
      height: 630,
    },
    appStore: 'https://apps.apple.com/app/minima-finance/id6504699094',
    actions: [
      {
        label: { en: 'minimafinance.app', de: 'minimafinance.app' },
        href: 'https://minimafinance.app',
        external: true,
      },
    ],
  },
];

export const clientWork: WorkEntry[] = [
  {
    slug: 'bv-q-club',
    title: 'BV Q-Club e.V.',
    kind: 'client',
    year: '2026',
    stack: ['Next.js', 'Sanity CMS', 'Cuescore API'],
    dek: {
      en: "The website and CMS for Fürth's pool billiard club. The board publishes updates itself, and tournament results sync in from Cuescore.",
      de: 'Website und CMS für den Poolbillard-Verein in Fürth. Der Vorstand veröffentlicht Neuigkeiten selbst, und die Turnierergebnisse kommen automatisch aus Cuescore.',
    },
    logo: '/clients/logo-bv-q-club.png',
    image: {
      src: '/clients/bv-q-club-hero.webp',
      alt: {
        en: 'Homepage hero of bv-q-club.de: the words Q-CLUB FÜRTH set in a large display serif behind a rendered black 8-ball',
        de: 'Startseite von bv-q-club.de: der Schriftzug Q-CLUB FÜRTH in einer großen Serifenschrift hinter einer gerenderten schwarzen 8er-Kugel',
      },
      width: 1440,
      height: 900,
    },
    actions: [
      {
        label: { en: 'Visit bv-q-club.de', de: 'bv-q-club.de besuchen' },
        href: 'https://bv-q-club.de',
        primary: true,
        external: true,
      },
      { label: { en: 'Project notes', de: 'Projektnotizen' }, href: '/work/bv-q-club' },
    ],
  },
  {
    slug: 'zeiterfassung',
    title: 'Zeiterfassung',
    kind: 'private',
    stack: ['React Native', 'Expo', 'TypeScript'],
    dek: {
      en: 'Internal time-tracking app for the on-site teams of a local cleaning business.',
      de: 'Interne Zeiterfassungs-App für die Teams eines regionalen Reinigungsunternehmens.',
    },
    actions: [],
  },
];
