import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, Compass } from 'lucide-react';
import { SITE_COPY, WONDERS } from '../data';
import { HeroParticles, MagneticButton } from './EditorialMotion';

interface HeroProps {
  onStartJourney: () => void;
}

export function Hero({ onStartJourney }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Multi-speed parallax layers: background slowest, particles mid, text subtle upward drift
  const backgroundY = useTransform(scrollY, [0, 1000], [0, prefersReducedMotion ? 0 : 210]);
  const particleY = useTransform(scrollY, [0, 1000], [0, prefersReducedMotion ? 0 : 120]);
  const textY = useTransform(scrollY, [0, 800], [0, prefersReducedMotion ? 0 : -45]);
  const contentOpacity = useTransform(scrollY, [0, 620], [1, 0.12]);

  const titleLines = ['The Seven Wonders', 'of the World'];
  const heroBg = WONDERS[1].heroImage; // Petra Treasury dramatic golden dusk frame

  let runningCharIndex = 0;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#070709] text-[#F5F2EB]"
    >
      {/* Background Layer: Slow Ken Burns + Parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 overflow-hidden"
      >
        <img
          src={heroBg}
          alt="Al-Khazneh Treasury carved into rose-red canyon cliffs of Petra at golden dusk"
          className="animate-ken-burns h-full w-full object-cover object-center"
        />
        {/* Multi-layered cinematic vignette scrim for effortless contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#070709]/80 via-[#070709]/45 to-[#070709]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_22%,rgba(7,7,9,0.82)_100%)]"
        />
        {/* Soft warm golden zenith glow */}
        <div
          aria-hidden="true"
          className="absolute top-1/3 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/12 blur-[140px]"
        />
      </motion.div>

      {/* Midground Layer: Floating Golden Dust Particles */}
      <motion.div style={{ y: particleY }} className="pointer-events-none absolute inset-0">
        <HeroParticles />
      </motion.div>

      {/* Foreground Editorial Layer */}
      <motion.div
        style={{ opacity: contentOpacity, y: textY }}
        className="relative z-10 mx-auto flex max-w-[1340px] flex-col items-center px-6 pt-28 pb-32 text-center sm:pt-32 sm:pb-28 lg:px-10"
      >
        {/* Uppercase wide-tracked documentary kicker */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-4"
        >
          <span aria-hidden="true" className="hidden h-px w-10 bg-[#D4AF37]/60 sm:block" />
          <p className="max-w-xs font-sans text-[11px] leading-relaxed font-semibold tracking-[0.28em] uppercase text-[#F3D98B] sm:max-w-none sm:tracking-[0.32em]">
            {SITE_COPY.hero.kicker}
          </p>
          <span aria-hidden="true" className="hidden h-px w-10 bg-[#D4AF37]/60 sm:block" />
        </motion.div>

        {/* Monumental clamp-based fluid serif headline (up to ~8.5vw) with masked staggered slide-up */}
        <h1
          aria-label={SITE_COPY.hero.title}
          className="font-serif text-[clamp(3.1rem,8.4vw,8.25rem)] leading-[0.94] font-light tracking-[-0.03em] text-[#F5F2EB] drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
        >
          {titleLines.map((line, lineIdx) => (
            <span key={lineIdx} className="block overflow-hidden py-1">
              {line.split(' ').map((word, wordIdx) => (
                <span
                  key={`${lineIdx}-${wordIdx}`}
                  className="mr-[0.22em] inline-block whitespace-nowrap last:mr-0"
                >
                  {word.split('').map((char, charIdx) => {
                    const idx = runningCharIndex++;
                    return (
                      <motion.span
                        key={`${lineIdx}-${wordIdx}-${charIdx}`}
                        aria-hidden="true"
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: '105%' }}
                        animate={{ opacity: 1, y: '0%' }}
                        transition={{
                          duration: 0.65,
                          delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.02,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`inline-block ${lineIdx === 1 ? 'italic font-normal text-[#F3D98B]' : ''}`}
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="my-8 h-px w-28 origin-center bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl font-sans text-base leading-relaxed font-light text-[#ECE9E2]/90 sm:text-lg"
        >
          {SITE_COPY.hero.tagline}
        </motion.p>

        {/* Magnetic Shimmer Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.76, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <MagneticButton
            variant="gold"
            onClick={onStartJourney}
            className="group px-9 py-4 text-xs tracking-[0.18em] uppercase"
          >
            <Compass
              className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
            <span>{SITE_COPY.hero.cta}</span>
          </MagneticButton>
        </motion.div>

        {/* Quiet archival edition coordinates */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[#F5F2EB]/65 sm:mt-14"
        >
          <span>7 New Wonders</span>
          <span aria-hidden="true" className="hidden text-[#D4AF37] sm:inline">·</span>
          <span>1 Honorary Ancient Wonder</span>
          <span aria-hidden="true" className="hidden text-[#D4AF37] sm:inline">·</span>
          <span className="tabular-nums">2560 BCE – 1931 CE</span>
        </motion.div>
      </motion.div>

      {/* Bouncing scroll indicator */}
      <motion.button
        type="button"
        onClick={onStartJourney}
        aria-label={SITE_COPY.hero.scrollLabel}
        animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#F5F2EB]/70 transition-colors hover:text-[#F3D98B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
      >
        <span>{SITE_COPY.hero.scrollLabel}</span>
        <ArrowDown className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
      </motion.button>
    </section>
  );
}
