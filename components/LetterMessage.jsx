'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import TypewriterParagraph from './TypewriterParagraph';
import { NICKNAME } from '../config';

// The message, exactly as written — do not edit the wording below.
const PARAGRAPHS = [
  `DID WE JUST COMPLETE FUCKING 2 YEARS TOGETHER? 😳😳`,
  `Hello, Hi, Hallo ${NICKNAME}, did we just complete 2 years together? Did we really stuck like glue together all this time? I am so … rn, not in a bad way 💀 but like, DAMN BROOOOOOOOO way. This has to be so hilarious to write, but all of our fights are coming in my head rn and this is indicating to me that, woah, even after all the bad bad days we had, we are still here, we are some good THICC skinned couple. My lil sweet baby cakes I love you so much 🥺🥺🥺❤️❤️❤️ after all this time we are like together, OMG I SOUND LIKE THIS WAS THE MOST IMPOSSIBLE SHIT EVER but no, I am WOAH-ed.`,
  `All because I wrote a hbd btw 🥸🥸 19 year old smarty and 18 year old shasha would be so proud to see where we have reached, the amount of days we have spent happily, the amount of days we both have fought like two opposing parties 🥰🤚🏻and the days where we just had very “???” “…” “!!!” moments, ykwim, this is where we have come so far, still here and I am so grateful to have a beautiful cute lil baby with me, I am so happy to have you in my life 🥺❤️❤️❤️ you are so freaking important to me 🥺🥺 you are like the water to my fishie now, thank you for always being there for me at all times, I really can’t express my love to you in just words, or even like irl for that matter, but my heart will only beat for you always and ONLY ALWAYS. I genuinely mean it when I say that you were the biggest blessing on 2024. 🥺🥺❤️❤️ You hold so much importance to me YOU NASTY BOY!!!!!!!!!`,
  `And oh well 😏😏 I did a 2 in 1 hamper combo of a bestfriend and a boyfriend altogether, I am so glad we can do anything we want together, as “just friends” or 😳😳🤚🏻🤚🏻 so yeah, thank you being such an amazing person who is a badass and a DIVA altogether. I love you so much 🥺🥺❤️❤️❤️ and please, I am not much of an expressor typa person 😭😭 but I swear my heart beats in A- DHUKK DHUKK  A- DHUKK DHUKK R- DHUKK DHUKK A- DHUKK DHUKK V- DHUKK DHUKK`,
  `I love you so much pyaaru bachchu 🥺🥺❤️❤️❤️please talk to me if anything bothers you or whatever you wanna share, I would be more than happy to listen to whatever you gotta say 🥺🥺 (gym and diet lectures excluded) 🤪🤪 lol just kidding, so yeah cutu putu, that’s the end of my message, and I hope you get well soon 🥺🥺❤️❤️❤️❤️`,
];

export default function LetterMessage() {
  const wrapperRef = useRef(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.25 });

  // -1 = nothing has started yet. Once the letter scrolls into view,
  // paragraph 0 starts. Each paragraph only starts after the one before
  // it has fully finished typing (see onDone below).
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (inView && activeIndex === -1) setActiveIndex(0);
  }, [inView, activeIndex]);

  return (
    <div ref={wrapperRef} className="relative z-10 mx-auto max-w-3xl px-6 py-10 sm:px-10 sm:py-14">
      <TypewriterParagraph
        text={PARAGRAPHS[0]}
        active={activeIndex === 0}
        onDone={() => setActiveIndex(1)}
        className="mb-8 text-center font-display text-2xl font-bold tracking-wide text-blush text-glow sm:text-3xl md:text-4xl"
      />

      {PARAGRAPHS.slice(1).map((para, i) => {
        const idx = i + 1; // real index within PARAGRAPHS
        return (
          <TypewriterParagraph
            key={idx}
            text={para}
            active={activeIndex === idx}
            onDone={() => setActiveIndex(idx + 1)}
            className="mb-7 text-[1.05rem] leading-[1.9] text-petal/95 sm:text-[1.2rem]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          />
        );
      })}
    </div>
  );
}
