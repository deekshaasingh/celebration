// Splits a line of text into an array of React-renderable tokens,
// wrapping emoji characters individually so they can be animated,
// while leaving every other character exactly as written.
const EMOJI_RE = /(\p{Extended_Pictographic}(?:\uFE0F)?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F)?)*|\p{Emoji_Modifier})/gu;

let keySeed = 0;

export function renderLineWithEmojis(line) {
  const parts = line.split(EMOJI_RE).filter((p) => p !== '');
  return parts.map((part) => {
    keySeed += 1;
    if (EMOJI_RE.test(part)) {
      // reset lastIndex since the regex has the global flag
      EMOJI_RE.lastIndex = 0;
      const rand = (keySeed % 5) * 0.15;
      return (
        <span
          key={`e-${keySeed}`}
          className="inline-block animate-wiggle will-change-transform"
          style={{ animationDelay: `${rand}s`, animationDuration: `${1.6 + rand}s` }}
        >
          {part}
        </span>
      );
    }
    EMOJI_RE.lastIndex = 0;
    return <span key={`t-${keySeed}`}>{part}</span>;
  });
}
