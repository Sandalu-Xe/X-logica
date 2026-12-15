import { motion, useReducedMotion } from 'motion/react';

const words = ['XLOGICA', '—', 'Your', 'Business.', 'Smarter.'];

export default function Preloader() {
  const reduced = useReducedMotion();
  let position = 0;
  return (
    <motion.div role="status" aria-label={words.join(' ')} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
      className="fixed inset-0 z-[10000] grid place-items-center bg-black px-5 text-white">
      <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif', textShadow: '0 1px #ddd, 0 2px #aaa, 0 3px #777' }} aria-hidden="true" className="flex max-w-full flex-wrap items-baseline justify-center gap-x-[0.28em] text-[clamp(2rem,6vw,6.5rem)] font-bold leading-[1.35] tracking-normal">
        {words.map(word => (
          <span key={word} className="inline-flex">
            {Array.from(word, (letter, index) => !/[a-z]/i.test(letter) || reduced ? (
              <span key={index}>{letter}</span>
            ) : (
              <span key={index} className="relative inline-block overflow-hidden align-bottom">
                <span className="invisible">{letter}</span>
                <motion.span className="absolute inset-x-0 top-0 flex flex-col items-center"
                  initial={reduced ? false : { y: '0%' }} animate={{ y: '-75%' }}
                  transition={{ duration: reduced ? 0 : 1.65, delay: reduced ? 0 : position++ * 0.025, ease: [0.22, 0.65, 0.2, 1] }}>
                  {[-3, -2, -1, 0].map(offset => {
                    const base = letter === letter.toUpperCase() ? 65 : 97;
                    return String.fromCharCode(base + (letter.charCodeAt(0) - base + offset + 26) % 26);
                  }).map((glyph, row) => <span key={row}>{glyph}</span>)}
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
