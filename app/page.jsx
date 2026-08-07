'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import IntroScreen from '../components/IntroScreen';
import EnvelopeReveal from '../components/EnvelopeReveal';
import Section from '../components/Section';
import FloatingHearts from '../components/FloatingHearts';
import PulseHeart from '../components/PulseHeart';
import LetterMessage from '../components/LetterMessage';
import BackgroundMusic from '../components/BackgroundMusic';
import { HIS_NAME, NICKNAME } from '../config';

export default function Home() {
  const [phase, setPhase] = useState('intro'); // intro -> envelope -> journey
  const musicRef = useRef(null);

  return (
    <main className="grain relative min-h-screen bg-void">
      <BackgroundMusic ref={musicRef} />
      {phase === 'intro' && (
        <IntroScreen
          onEnter={() => setPhase('envelope')}
          onFirstTouch={() => musicRef.current?.play()}
        />
      )}
      {phase === 'envelope' && <EnvelopeReveal onDone={() => setPhase('journey')} />}

      {phase === 'journey' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
          {/* I — opening */}
          <Section eyebrow="I. two years">
            <FloatingHearts count={16} />
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1 }}
              className="relative z-10 max-w-3xl text-center font-display text-4xl font-bold italic text-blush text-glow sm:text-5xl md:text-6xl"
            >
              did we just complete <span className="gold-shimmer animate-shimmer not-italic">2 years</span>{' '}
              together?
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.85 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative z-10 mt-6 font-script text-2xl text-blush/90 sm:text-3xl"
            >
              a little universe, orbiting {HIS_NAME}. 🌙
            </motion.p>
            <ScrollHint />
          </Section>

          {/* II — the glue stage */}
          <Section eyebrow="II. stuck like glue" className="bg-gradient-to-b from-void via-wine/40 to-void">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1 }}
              className="relative z-10 max-w-2xl text-center font-display text-2xl italic leading-relaxed text-petal/90 sm:text-3xl"
            >
              through the fights, the “???”, the “…”, the “!!!” —<br className="hidden sm:block" /> we stayed
              some good{' '}
              <span className="not-italic font-extrabold text-rose text-glow">THICC</span> skinned couple.
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.3, delay: 0.3 }}
              className="relative z-10 mt-10 h-px w-40 origin-center bg-gradient-to-r from-transparent via-blush/60 to-transparent"
            />
          </Section>

          {/* III — still here */}
          <Section eyebrow="III. still here">
            <PulseHeart />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="relative z-10 mt-8 max-w-xl text-center font-display text-2xl text-blush sm:text-3xl"
            >
              even after all the bad, bad days — <span className="italic">we are still here.</span>
            </motion.p>
          </Section>

          {/* IV — the letter */}
          <Section eyebrow="IV. everything I actually wanted to say" className="bg-wine/20">
            <FloatingHearts count={12} />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1 }}
              className="glass-card relative z-10 w-full max-w-3xl rounded-2xl shadow-[0_0_80px_rgba(196,36,63,0.25)]"
            >
              <LetterMessage />
            </motion.div>
          </Section>

          {/* V — closing */}
          <Section eyebrow="V. happy 2 years" className="bg-gradient-to-b from-void via-crimson/10 to-void">
            <FloatingHearts count={26} />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1 }}
              className="relative z-10 text-center font-display text-3xl font-bold text-blush text-glow sm:text-5xl"
            >
              happy 2 years, {NICKNAME}. 🥺❤️
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.85 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative z-10 mt-4 font-script text-2xl text-blush/90 sm:text-3xl"
            >
              here's to always. ♡
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.7 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, delay: 0.9 }}
              onClick={() => setPhase('intro')}
              className="relative z-10 mt-14 rounded-full border border-blush/30 px-6 py-2 font-body text-xs uppercase tracking-[0.3em] text-blush/70 transition hover:border-blush/70 hover:text-blush"
            >
              relive it again
            </motion.button>
          </Section>
        </motion.div>
      )}
    </main>
  );
}

function ScrollHint() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.6 }}
      transition={{ duration: 1.5, delay: 1.5 }}
      className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-center"
    >
      <div className="mx-auto h-9 w-5 rounded-full border border-blush/40">
        <motion.div
          animate={{ y: [2, 14, 2], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mt-1.5 h-2 w-1 rounded-full bg-blush"
        />
      </div>
      <p className="mt-2 font-body text-[10px] uppercase tracking-[0.3em] text-blush/50">scroll</p>
    </motion.div>
  );
}