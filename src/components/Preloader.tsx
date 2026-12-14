import { motion, useReducedMotion } from 'motion/react';
import Logo from './Logo';

export default function Preloader() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      role="status"
      aria-label="Loading X Logica"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#101216] text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '64px 64px', maskImage: 'radial-gradient(circle at center, black, transparent 75%)' }} />
      <div aria-hidden="true" className="absolute h-[min(70vw,420px)] w-[min(70vw,420px)] rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <motion.div aria-hidden="true" initial={reduced ? false : { scale: 0.8, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.65 }} className="relative mb-8 flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
          <motion.div animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border border-white/10 border-t-blue-400 border-r-blue-400/40" />
          <motion.div animate={reduced ? undefined : { rotate: -360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} className="absolute inset-4 rounded-full border border-dashed border-blue-400/30" />
          <div className="h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_28px_8px_rgba(59,130,246,0.55)]" />
        </motion.div>
        <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}><Logo light className="scale-125" /></motion.div>
        <motion.p initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.2 }} className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300 sm:text-sm">Ideas in motion</motion.p>
        <p className="mt-3 text-sm text-gray-400">Building what comes next.</p>
        <div aria-hidden="true" className="mt-8 h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
          <motion.div initial={reduced ? { scaleX: 1 } : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.3, ease: 'easeInOut' }} className="h-full origin-left bg-blue-400" />
        </div>
      </div>
    </motion.div>
  );
}
