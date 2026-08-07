'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

/**
 * Plays the anniversary song in the background.
 *
 * Browsers block audio-with-sound from autoplaying until the visitor has
 * interacted with the page — this is a browser rule, not something a
 * website can override, and mobile browsers (iOS Safari especially) are
 * strict about it: play() only "counts" if it's called synchronously,
 * directly inside a real gesture handler (a tap/click), not from a
 * window-level listener added separately or after any delay.
 *
 * So this component exposes a `play()` method via ref. The actual call to
 * that method happens inside the ENTER button's own onPointerDown handler
 * in IntroScreen — the real native tap — which is the most reliable place
 * across both desktop and mobile browsers.
 *
 * It also tries to play immediately on mount as a bonus (works in some
 * contexts, e.g. already-installed PWAs), and falls back to window-level
 * listeners as a second safety net, but the ref-based call from the
 * button is what actually makes it work reliably on phones.
 *
 * Mounted once in app/page.jsx and never unmounts as the page moves
 * between phases (intro -> envelope -> journey), so the song is never
 * restarted or interrupted by navigation within the page.
 */
const BackgroundMusic = forwardRef(function BackgroundMusic(_props, ref) {
  const audioRef = useRef(null);
  const startedRef = useRef(false);

  const play = () => {
    const audio = audioRef.current;
    if (!audio || startedRef.current) return;
    audio
      .play()
      .then(() => {
        startedRef.current = true;
      })
      .catch(() => {
        // Still blocked — will retry on the next interaction.
      });
  };

  useImperativeHandle(ref, () => ({ play }));

  useEffect(() => {
    // Bonus attempt on mount (works in some contexts).
    play();

    // Fallback safety net for interactions that don't go through the
    // exposed play() ref (e.g. if someone lands past the intro screen).
    const onFirstInteraction = () => play();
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
      playsInline
      // no `loop` — plays once, all the way through
    />
  );
});

export default BackgroundMusic;