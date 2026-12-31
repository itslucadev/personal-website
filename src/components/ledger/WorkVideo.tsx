'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { cn } from '@/lib/utils';

/** Above this many device pixels the 720p file would look soft. */
const MAX_720P_WIDTH = 1280;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Framer's `useReducedMotion` differs between server and first client render, which breaks hydration of the button. */
function usePrefersStill() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
}

/**
 * Silent loop over an entry's still image. Loads once it comes near the
 * viewport and plays only while visible. Under reduced motion the still stays
 * until the visitor presses play.
 */
export function WorkVideo({ src }: { src: string }) {
  const { dict } = useI18n();
  const prefersStill = usePrefersStill();
  const video = useRef<HTMLVideoElement>(null);
  /** The visitor's own choice; null follows the motion preference. */
  const [choice, setChoice] = useState<'play' | 'pause' | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const wantsPlay = choice === null ? !prefersStill : choice === 'play';

  useEffect(() => {
    const element = video.current;
    if (!element || !wantsPlay) {
      return;
    }

    const load = () => {
      if (element.currentSrc) {
        return;
      }
      const size = element.clientWidth * window.devicePixelRatio > MAX_720P_WIDTH ? 1080 : 720;
      const type = element.canPlayType('video/webm; codecs="av01.0.08M.10"') ? 'webm' : 'mp4';
      element.src = `${src}-${size}.${type}`;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          load();
          element.play().catch((error: unknown) => {
            // Autoplay is blocked (low power mode): the still stays. Scrolling away aborts too, which is fine.
            if (error instanceof DOMException && error.name === 'NotAllowedError') {
              setChoice('pause');
            }
          });
        } else {
          element.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.pause();
    };
  }, [src, wantsPlay]);

  const Icon = wantsPlay ? Pause : Play;

  return (
    <>
      <video
        aria-hidden="true"
        className={cn(
          'absolute inset-0 size-full object-cover transition-opacity duration-300',
          hasStarted ? 'opacity-100' : 'opacity-0',
        )}
        loop
        muted
        onPlaying={() => setHasStarted(true)}
        playsInline
        preload="none"
        ref={video}
      />
      <button
        aria-label={wantsPlay ? dict.work.pauseVideo : dict.work.playVideo}
        className="absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-foreground/70 text-background transition-colors hover:bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
        onClick={() => setChoice(wantsPlay ? 'pause' : 'play')}
        type="button"
      >
        <Icon aria-hidden="true" className="size-4" fill="currentColor" strokeWidth={0} />
      </button>
    </>
  );
}
