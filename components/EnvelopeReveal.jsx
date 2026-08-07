'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NICKNAME } from '../config';

export default function EnvelopeReveal({ onDone }) {
  const [stage, setStage] = useState('closed'); // closed -> flap -> open -> gone

  useEffect(() => {
    const t1 = setTimeout(() => setStage('flap'), 250);
    const t2 = setTimeout(() => setStage('open'), 1500);
    const t3 = setTimeout(() => setStage('gone'), 2900);
    const t4 = setTimeout(() => onDone?.(), 3500);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [onDone]);

  return (
    <AnimatePresence>
      {stage !== 'gone' && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-void"
          style={{ perspective: '1400px' }}
        >
          <motion.div
            animate={stage === 'open' ? { scale: 1.4, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="relative h-52 w-72 sm:h-64 sm:w-96"
          >
            {/* envelope body */}
            <div className="absolute inset-0 rounded-sm bg-gradient-to-b from-wine to-crimson shadow-[0_0_60px_rgba(196,36,63,0.45)]" />
            {/* side + bottom seam lines to suggest an envelope */}
            <div className="absolute inset-0 overflow-hidden rounded-sm">
              <div className="absolute left-0 top-0 h-full w-1/2 origin-left border-r border-blush/10" />
            </div>

            {/* the letter card sliding up out of the envelope */}
            <motion.div
              animate={
                stage === 'open' || stage === 'flap'
                  ? { y: stage === 'open' ? -140 : -18, opacity: 1 }
                  : { y: 40, opacity: 0 }
              }
              transition={{ duration: 1.1, ease: 'easeOut', delay: stage === 'open' ? 0 : 0.9 }}
              className="absolute left-1/2 top-2 flex h-40 w-60 -translate-x-1/2 flex-col items-center justify-center rounded-sm bg-petal px-4 text-center shadow-xl sm:h-48 sm:w-80"
              style={{ zIndex: 5 }}
            >
              <p className="font-script text-2xl text-crimson sm:text-3xl">for my</p>
              <p className="font-display text-xl font-bold text-crimson sm:text-2xl">{NICKNAME}</p>
            </motion.div>

            {/* top flap, opens like a real envelope */}
            <motion.div
              animate={{ rotateX: stage === 'closed' ? 0 : -178 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              className="absolute left-0 top-0 h-1/2 w-full origin-top"
              style={{ transformStyle: 'preserve-3d', zIndex: 10 }}
            >
              <div
                className="h-full w-full bg-gradient-to-b from-rose to-crimson shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
