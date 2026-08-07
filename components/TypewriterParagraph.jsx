'use client';

import { useEffect, useRef, useState } from 'react';

// Splits text into typing-safe chunks: whole emoji (never sliced mid-character),
// whitespace runs, and words — so the "typing" always lands on a clean boundary.
const EMOJI_RE = /(\p{Extended_Pictographic}(?:\uFE0F)?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F)?)*|\p{Emoji_Modifier})/gu;

function tokenize(text) {
  const tokens = [];
  let lastIndex = 0;
  let m;
  EMOJI_RE.lastIndex = 0;
  while ((m = EMOJI_RE.exec(text))) {
    if (m.index > lastIndex) tokens.push(...splitWords(text.slice(lastIndex, m.index)));
    tokens.push({ type: 'emoji', value: m[0] });
    lastIndex = EMOJI_RE.lastIndex;
  }
  if (lastIndex < text.length) tokens.push(...splitWords(text.slice(lastIndex)));
  return tokens;
}

function splitWords(str) {
  return str
    .split(/(\s+)/)
    .filter(Boolean)
    .map((s) => ({ type: /^\s+$/.test(s) ? 'space' : 'word', value: s }));
}

/**
 * A paragraph that only starts "typing" once `active` becomes true, and calls
 * `onDone` the moment it finishes — so a parent component can chain paragraphs
 * one after another instead of letting them all type at once.
 */
export default function TypewriterParagraph({
  text,
  active = false,
  className = '',
  style,
  as: Tag = 'p',
  onDone,
}) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);
  const tokensRef = useRef(null);
  if (!tokensRef.current) tokensRef.current = tokenize(text);
  const tokens = tokensRef.current;

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;

    const reduce =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setCount(tokens.length);
      onDone?.();
      return;
    }

    let cancelled = false;
    let i = 0;

    const step = () => {
      if (cancelled) return;
      i += 1;
      setCount(i);
      if (i < tokens.length) {
        const t = tokens[i];
        // slow, deliberate pace — like it's genuinely being typed live
        const delay =
  t.type === 'word' ? Math.min(300, 80 + t.value.length * 16) : t.type === 'emoji' ? 280 : 60;
        setTimeout(step, delay);
      } else {
        onDone?.();
      }
    };

    const startTimer = setTimeout(step, 220);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, [active]);

  const visible = tokens.slice(0, count);
  const done = count >= tokens.length;

  return (
    <Tag className={className} style={style}>
      {visible.map((t, idx) => {
        if (t.type === 'emoji') {
          return (
            <span
              key={idx}
              className="inline-block animate-wiggle will-change-transform"
              style={{ animationDelay: `${(idx % 5) * 0.15}s` }}
            >
              {t.value}
            </span>
          );
        }

        // Heartbeat effect: every "DHUKK" pulses like a little heartbeat.
        if (t.type === 'word' && t.value.toUpperCase() === 'DHUKK') {
          return (
            <span
              key={idx}
              className="inline-block animate-heartbeat font-bold text-rose will-change-transform"
              style={{ transformOrigin: 'center' }}
            >
              {t.value}
            </span>
          );
        }

        return <span key={idx}>{t.value}</span>;
      })}
      {active && !done && (
        <span
          className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] animate-pulse bg-blush/80 align-middle"
          aria-hidden="true"
        />
      )}
    </Tag>
  );
}