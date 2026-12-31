import type { Locale } from '@/i18n/config';

export interface BlogPost {
  slug: string;
  date: string;
  readingTime: Record<Locale, string>;
  tags: string[];
  cover?: string;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  body: Record<Locale, string>;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'speed-read',
    date: '2026-12-31',
    readingTime: { en: '4 min read', de: '4 Min. Lesezeit' },
    tags: ['iOS', 'Rust', 'BookOrbit', 'Liquid Glass', 'Open Source'],
    cover: '/speed-read/hero.png',
    title: {
      en: 'Building Speed Read: an iOS RSVP reader for BookOrbit',
      de: 'Speed Read: ein iOS-RSVP-Reader für BookOrbit',
    },
    excerpt: {
      en: 'How I built a native iOS speed reader for my self-hosted BookOrbit EPUB library using Exact, Rust, and iOS 26 Liquid Glass.',
      de: 'Wie ich für meine selbst gehostete BookOrbit-Bibliothek einen nativen iOS-Speed-Reader mit Exact, Rust und iOS 26 Liquid Glass gebaut habe.',
    },
    body: {
      en: `I self-host my books and articles with [BookOrbit](https://github.com/bookorbit/bookorbit). Reading long-form text on an iPhone usually means endless scrolling and losing my place whenever I switch devices. I wanted an RSVP (Rapid Serial Visual Presentation) reader that connects straight to my BookOrbit library, flashes one word at a time around a fixed red anchor letter, and syncs my exact reading position back to the server.

### Why ordinary RSVP readers break on real books

Naive speed readers just split text on whitespace and flash every token at a fixed interval. On real EPUBs, that breaks fast:

- **Long compound words** shrink to unreadable font sizes.
- **Brackets and parentheticals** flash an opening \`(\` on one word and leave you wondering whether you are still inside the aside.
- **Numbers and units** like \`10 %\`, \`§ 12\`, or \`1914–1918\` split across separate flashes.
- **Pictures and tables** either disappear or turn into garbled text.
- **Abbreviations** like \`z. B.\` trigger false end-of-sentence pauses.

In Speed Read, the EPUB parser, EPUB CFI position converter, and tokenizer live in a dedicated Rust crate (\`speed-read-data\`). Long words split at hyphenation boundaries, numbers stay grouped with their units, brackets stay faintly visible around every word inside an aside, and images or HTML tables pause playback cleanly until you tap to continue.

### Native iOS 26 Liquid Glass + warm Folio paper

For the UI I wanted two things that rarely sit together: the warmth of a printed book (parchment paper, Cinzel headings, EB Garamond body text, a dotted gold wax-seal play button) and the crisp tactility of native iOS 26 Liquid Glass on the chrome controls - floating glass toolbar buttons, native \`UISegmentedControl\` lens refraction, and a compact glass tab bar with a direct \`+\` upload button straight to BookOrbit.

The app is built with [Exact](https://github.com/expo/exact) and Rust, ships in English and German, includes a built-in offline demo library (*Alice's Adventures in Wonderland* and *Moby-Dick*) so anyone can try it before connecting a server, and supports offline downloads with automatic progress sync.

### Open source and on the App Store

The source code is public under GPL-3.0 on [GitHub](https://github.com/itslucadev/speed-read), and the App Store release is available via [speedread.lucabecker.dev](https://speedread.lucabecker.dev) with monthly, yearly (including a 7-day free trial), and lifetime options.`,
      de: `Meine Bücher und langen Artikel hoste ich selbst mit [BookOrbit](https://github.com/bookorbit/bookorbit). Auf dem iPhone endet längeres Lesen aber oft im endlosen Scrollen - und beim Gerätewechsel verliert man die Stelle. Ich wollte einen RSVP-Reader (Rapid Serial Visual Presentation), der direkt an meiner BookOrbit-Bibliothek hängt, ein Wort nach dem anderen an einem festen roten Ankerbuchstaben einblendet und meinen Lesestand sauber zurücksynchronisiert.

### Warum simple Speed-Reader an echten Büchern scheitern

Einfache RSVP-Tools trennen Text nur an Leerzeichen und blitzen jedes Token im selben Takt auf. Bei echten EPUBs hakt das sofort:

- **Lange zusammengesetzte Wörter** werden winzig klein statt lesbar getrennt.
- **Klammern** blitzen nur am ersten Wort auf - mitten im Einschub weiß man nicht mehr, ob man noch in der Klammer ist.
- **Zahlen und Einheiten** wie \`10 %\`, \`§ 12\` oder \`1914–1918\` werden auseinandergerissen.
- **Bilder und Tabellen** verschwinden oder zerfallen in Wortfetzen.
- **Abkürzungen** wie \`z. B.\` lösen fälschlich Satzend-Pausen aus.

In Speed Read laufen EPUB-Parser, EPUB-CFI-Positionsabgleich und Tokenizer in einer eigenen Rust-Crate (\`speed-read-data\`). Lange Wörter werden an der Wortfuge geteilt, Zahlen bleiben bei ihrer Einheit, blasse Klammern bleiben um jedes Wort eines Einschubs sichtbar, und bei Bildern oder Tabellen pausiert die App automatisch und zeigt sie im Ganzen, bis man weitertippt.

### Natives iOS 26 Liquid Glass + warmes Folio-Papier

Visuell wollte ich zwei Welten verbinden: die Ruhe eines gedruckten Buchs (warmes Pergament, Cinzel-Überschriften, EB Garamond im Fließtext, rotes Siegel mit gepunktetem Goldring) und die Präzision von nativem iOS 26 Liquid Glass auf den Bedienelementen - schwebende Glass-Buttons, echtes \`UISegmentedControl\`-Lens-Morphing und eine kompakte Glass-Tabbar mit direktem \`+\`-Upload nach BookOrbit.

Gebaut ist die App mit [Exact](https://github.com/expo/exact) und Rust. Sie spricht Deutsch und Englisch, bringt eine eingebaute Offline-Demo-Bibliothek (*Alice im Wunderland* und *Moby-Dick*) zum sofortigen Ausprobieren mit und synchronisiert Offline-Lesestände automatisch zurück.

### Open Source & im App Store

Der Code liegt unter GPL-3.0 auf [GitHub](https://github.com/itslucadev/speed-read), alle Infos zur App-Store-Version (Monatlich, Jährlich mit 7-Tage-Testphase oder Lifetime) findest du unter [speedread.lucabecker.dev](https://speedread.lucabecker.dev).`,
    },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
