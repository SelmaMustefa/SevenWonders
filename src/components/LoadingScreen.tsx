import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SITE_COPY } from '../data';

interface LoadingScreenProps {
  visible: boolean;
  onComplete: () => void;
}

export function LoadingScreen({ visible, onComplete }: LoadingScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const totalDuration = prefersReducedMotion ? 220 : 1250;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / totalDuration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setPercent(Math.round(eased * 100));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 180);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [visible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Loading Seven Wonders Monograph"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: prefersReducedMotion ? 0 : -24,
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070709] px-6 text-[#F5F2EB]"
        >
          {/* Soft ambient golden halo behind emblem */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#D4AF37]/10 blur-[120px]"
          />

          {/* Animated armillary meridian globe logo */}
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-8 flex h-28 w-28 items-center justify-center"
          >
            <svg
              viewBox="0 0 120 120"
              className="h-28 w-28 text-[#D4AF37]"
              fill="none"
              aria-hidden="true"
            >
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeOpacity="0.35"
                strokeDasharray="3 7"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '60px', originY: '60px' }}
              />
              <motion.circle
                cx="60"
                cy="60"
                r="40"
                stroke="currentColor"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.ellipse
                cx="60"
                cy="60"
                rx="19"
                ry="40"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.85"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, delay: 0.15, ease: 'easeOut' }}
              />
              <ellipse
                cx="60"
                cy="60"
                rx="40"
                ry="14"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeOpacity="0.55"
              />
              <line x1="20" y1="60" x2="100" y2="60" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.45" />
              <line x1="60" y1="20" x2="60" y2="100" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.45" />
              <circle cx="60" cy="60" r="3" fill="currentColor" />
            </svg>
          </motion.div>

          <p className="mb-3 font-sans text-[11px] font-medium tracking-[0.34em] uppercase text-[#D4AF37]/85">
            {SITE_COPY.loader.eyebrow}
          </p>

          <h1 className="font-serif text-5xl font-light tracking-[-0.02em] text-[#F5F2EB] sm:text-6xl">
            {SITE_COPY.loader.title}
          </h1>

          {/* Smooth percentage counter & golden progress rule */}
          <div className="mt-10 flex w-64 flex-col items-center gap-3">
            <div className="flex w-full items-center justify-between font-mono text-xs tracking-widest text-[#D4AF37] tabular-nums">
              <span className="text-[#A1A1AA] uppercase">Loading Monograph</span>
              <span>{String(percent).padStart(3, '0')}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
              <div
                className="h-full bg-gradient-to-r from-[#9A7B2C] via-[#F3D98B] to-[#D4AF37] transition-[width] duration-75"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-10 cursor-pointer rounded-full border border-white/15 px-5 py-2 text-[11px] font-medium tracking-[0.22em] uppercase text-[#F5F2EB]/70 transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            {SITE_COPY.loader.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
