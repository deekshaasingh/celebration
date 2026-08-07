'use client';

import { useEffect, useRef } from 'react';

/**
 * Plays the anniversary song in the background.
 *
 * Browsers block audio with sound from autoplaying until the visitor has
 * interacted with the page at least once — this is a browser rule, not
 * something a website can override. So this component:
 *   1. Tries to start the song the instant it mounts (works in some
 *      browsers / PWA contexts).
 *   2. If that's blocked, it starts the song on the very first interaction
 *      anywhere on the page — which, on this site, is the "press and hold
 *      to enter" button. So in practice the song starts the moment someone
 *      starts pressing ENTER, and then plays straight through.
 *
 * It's mounted once in app/page.jsx and never unmounts as the page moves
 * between phases (intro -> envelope -> journey), so the song is never
 * restarted or interrupted by navigation within the page.
 */
export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const tryPlay = () => {
      if (startedRef.current) return;
      audio
        .play()
        .then(() => {
          startedRef.current = true;
        })
        .catch(() => {
          // Autoplay was blocked — we'll retry on the first user interaction.
        });
    };

    // Attempt immediately on load.
    tryPlay();

    // Fallback: start on the first interaction anywhere on the page.
    const onFirstInteraction = () => tryPlay();
    const events = ['pointerdown', 'keydown', 'touchstart'];
    events.forEach((evt) =>
      window.addEventListener(evt, onFirstInteraction, { once: true, passive: true })
    );

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, onFirstInteraction));
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/audio/something-stupid.mp3"
      preload="auto"
      // no `loop` — plays once, all the way through
    />
  );
}