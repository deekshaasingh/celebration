'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HIS_NAME } from '../config';

const HOLD_MS = 1100;

function playChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const now = ctx.currentTime;
    const notes = [659.25, 830.61, 987.77]; // E5, G#5, B5 — a soft, warm little chord
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.15 + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4 + i * 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.12);
      osc.stop(now + 2.6 + i * 0.12);
    });
    setTimeout(() => ctx.close(), 3200);
  } catch (e) {
    // audio isn't essential to the experience — fail silently
  }
}

export default function IntroScreen({ onEnter, onFirstTouch }) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);

  const cancelHold = useCallback(() => {
    setHolding(false);
    setProgress(0);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const tick = useCallback(() => {
    const elapsed = performance.now() - startRef.current;
    const pct = Math.min(1, elapsed / HOLD_MS);
    setProgress(pct);
    if (pct >= 1) {
      playChime();
      setLeaving(true);
      setTimeout(() => onEnter?.(), 650);
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  }, [onEnter]);

  const startHold = useCallback(
    (e) => {
      e.preventDefault();
      // Start the music here, synchronously, inside the real tap — this is
      // the one spot mobile browsers reliably treat as "user initiated".
      onFirstTouch?.();
      if (leaving) return;
      setHolding(true);
      startRef.current = performance.now();
      rafRef.current = requestAnimationFrame(tick);
    },
    [tick, leaving, onFirstTouch]
  );

  const circumference = 2 * Math.PI * 46;

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void"
        >
          {/* faint drifting stars */}
          <div className="pointer-events-none absolute inset-0 opacity-70">
            {STARS.map((s, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-blush animate-flicker"
                style={{
                  top: `${s.top}%`,
                  left: `${s.left}%`,
                  width: s.size,
                  height: s.size,
                  animationDelay: `${s.delay}s`,
                  opacity: s.opacity,
                }}
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            animate={{ opacity: 1, letterSpacing: '0.08em' }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="relative z-10 px-8 text-center font-display text-xl italic text-blush/90 text-glow sm:text-2xl md:text-3xl"
          >
            This little universe was made for {HIS_NAME}.
          </motion.p>

          <motion.button
            aria-label="Press and hold to enter"
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: holding ? 1.06 : 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="relative z-10 mt-14 flex h-28 w-28 select-none items-center justify-center rounded-full outline-none sm:h-32 sm:w-32"
          >
            <span
              className="absolute inset-0 rounded-full bg-rose/30 blur-xl animate-pulse"
              aria-hidden="true"
            />
            <svg width="112" height="112" viewBox="0 0 100 100" className="absolute -rotate-90">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,201,212,0.15)" strokeWidth="2.5" />
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="#e6516b"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
                style={{ transition: 'stroke-dashoffset 0.05s linear' }}
              />
            </svg>
            <span className="relative rounded-full border border-blush/40 bg-wine/60 px-5 py-2 font-display text-sm tracking-[0.25em] text-petal text-glow sm:text-base">
              ENTER
            </span>
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.5, delay: 2.1 }}
            className="relative z-10 mt-6 font-body text-xs tracking-[0.2em] text-blush/70"
          >
            press and hold
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const STARS = Array.from({ length: 40 }).map((_, i) => ({
  top: (i * 37) % 100,
  left: (i * 53) % 100,
  size: 1 + (i % 3),
  delay: (i % 10) * 0.3,
  opacity: 0.3 + ((i % 5) * 0.12),
}));