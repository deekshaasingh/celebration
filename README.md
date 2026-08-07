# our little universe 🌙🩷

A cinematic, scroll-driven anniversary site. Frontend only, built with Next.js + Tailwind + Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## The experience

1. **A near-black screen** — "This little universe was made for [name]." Press and hold the glowing circle.
2. **An envelope opens** — a soft chord plays (only after the interaction, so browsers allow it), and a little card slides out addressed to him.
3. **A scroll journey** — five short chapters (I–V), each its own feeling, building up to...
4. **The letter** — your full message, word for word, with the emojis gently animated.
5. **The closing** — happy 2 years, with a button to relive it from the top.

## Personalizing it

Everything you'd want to change lives in **`config.js`** at the project root:

```js
export const HIS_NAME = 'Arav';
export const NICKNAME = 'Smartest Dumbass';
```

`HIS_NAME` is used on the very first black screen. I filled it in as "Arav" because it's
actually spelled out letter by letter in the heartbeat line of your own message
("A- DHUKK DHUKK R- DHUKK DHUKK A- DHUKK DHUKK V- DHUKK DHUKK") — if that's not right, just
change it here.

The full letter text lives in `components/LetterMessage.jsx` and is reproduced exactly as
you wrote it — nothing was reworded or trimmed.

## Deploying it so he can actually open a link

The easiest free option is [Vercel](https://vercel.com):

1. Push this folder to a GitHub repo (or use `vercel` CLI directly on the folder).
2. Import it on vercel.com, click deploy — no configuration needed.
3. Share the link it gives you.

## Notes

- No backend, no database, no tracking — just static frontend.
- Respects `prefers-reduced-motion` for accessibility.
- The chime is generated in-browser (Web Audio API), so there's no audio file to swap in —
  but if you'd rather use a real song snippet, drop an mp3 in `/public` and play it the same
  way inside `IntroScreen.jsx`.
