import { motion, useReducedMotion } from 'motion/react';

const words = ['XLOGICA', '—', 'Your', 'Business.', 'Smarter.'];

export default function Preloader() {
  const reduced = useReducedMotion();
  let position = 0;
  return (
    <motion.div role="status" aria-label={words.join(' ')} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
      className="fixed inset-0 z-[10000] grid place-items-center bg-black px-5 text-white">
      <div style={{ textShadow: '0 1px #bbb, 0 2px #999, 0 3px #777, 0 4px #555, 0 6px 12px #444' }} aria-hidden="true" className="flex max-w-full flex-wrap items-baseline justify-center gap-x-[0.28em] text-[clamp(2rem,6vw,6.5rem)] font-bold leading-tight tracking-tight">
        {words.map(word => (
          <span key={word} className="inline-flex [perspective:600px]">
            {Array.from(word, (letter, index) => (
              <motion.span key={index} initial={reduced ? false : { rotateX: -85, y: 10 }}
                animate={{ rotateX: 0, y: 0 }}
                transition={{ delay: reduced ? 0 : position++ * 0.022, duration: 0.55 }}>
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
