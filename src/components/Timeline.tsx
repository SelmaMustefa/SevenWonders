import { useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { ALL_MONUMENTS, SITE_COPY } from '../data';
import {
  computeAgeInYears,
  formatYearDisplay,
  sortWondersChronologically,
} from '../utils/wondersLogic';
import { ProgressiveImage } from './ProgressiveImage';
import { EditorialDivider, MaskedLineReveal, SpotlightTiltCard } from './EditorialMotion';

interface TimelineProps {
  onSelectWonder: (wonderId: string) => void;
}

export function Timeline({ onSelectWonder }: TimelineProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const chronological = useMemo(() => sortWondersChronologically(ALL_MONUMENTS), []);

  const scrollTrack = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * 380, behavior: 'smooth' });
  };

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative overflow-hidden py-24 lg:py-36"
    >
      <EditorialDivider label="CHRONOLOGICAL ARCHIVE" />

      <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9A7B2C] dark:text-[#D4AF37]">
              CHRONOLOGY · 2560 BCE TO 1931 CE
            </p>
            <h2
              id="timeline-heading"
              className="font-serif text-[clamp(2.75rem,5.6vw,5.25rem)] leading-[0.96] font-light tracking-[-0.03em] text-[#151412] dark:text-[#F5F2EB]"
            >
              <MaskedLineReveal lines={['Across Four and a', 'Half Millennia']} />
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A49C]">
              {SITE_COPY.timeline.description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll timeline earlier"
              className="glass-panel flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-black/15 text-[#151412] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/15 dark:text-[#F5F2EB] dark:hover:text-[#D4AF37]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll timeline later"
              className="glass-panel flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-black/15 text-[#151412] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/15 dark:text-[#F5F2EB] dark:hover:text-[#D4AF37]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Animated SVG Line Drawing Ribbon */}
        <div aria-hidden="true" className="mb-8 w-full overflow-hidden">
          <svg
            viewBox="0 0 1200 44"
            fill="none"
            className="h-11 w-full text-[#D4AF37]"
            preserveAspectRatio="none"
          >
            <path
              d="M 0 22 C 150 6, 300 38, 450 22 C 600 6, 750 38, 900 22 C 1020 10, 1110 30, 1200 22"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <motion.path
              d="M 0 22 C 150 6, 300 38, 450 22 C 600 6, 750 38, 900 22 C 1020 10, 1110 30, 1200 22"
              stroke="url(#timelineGoldGrad)"
              strokeWidth="1.75"
              strokeLinecap="round"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <defs>
              <linearGradient id="timelineGoldGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D99B26" />
                <stop offset="50%" stopColor="#F3D98B" />
                <stop offset="100%" stopColor="#38988A" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Horizontal Chronological Track */}
        <div className="relative">
          <div
            ref={trackRef}
            className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pt-2 pb-8 lg:-mx-2 lg:px-2"
          >
            {chronological.map((wonder, idx) => {
              const approxAge = computeAgeInYears(wonder.yearBuilt);
              return (
                <motion.div
                  key={wonder.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: Math.min(idx * 0.06, 0.36) }}
                  className="relative flex w-[300px] shrink-0 snap-start flex-col sm:w-[336px]"
                >
                  {/* Axis Date Header */}
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="h-3 w-3 rounded-full shadow-[0_0_12px_currentColor]"
                      style={{ backgroundColor: wonder.accentHex, color: wonder.accentHex }}
                    />
                    <div
                      aria-hidden="true"
                      className="h-px flex-1 bg-black/15 dark:bg-white/15"
                    />
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#151412] tabular-nums dark:text-[#F3D98B]">
                      {formatYearDisplay(wonder.yearBuilt)}
                    </span>
                  </div>

                  {/* Frosted Glass Spotlight Card */}
                  <SpotlightTiltCard
                    accentHex={wonder.accentHex}
                    className="flex flex-1 flex-col rounded-[24px]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <ProgressiveImage
                        src={wonder.heroImage}
                        fallbackSrc={wonder.fallbackHeroImage}
                        alt={wonder.heroAlt}
                        accentHex={wonder.accentHex}
                        containerClassName="h-full w-full"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#070709]/70 via-transparent to-transparent"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#57534E] dark:text-[#A8A49C]">
                          {wonder.flag} {wonder.country}
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">
                            ~{approxAge.toLocaleString('en-US')} yrs old
                          </span>
                        </p>
                        <h3 className="mt-2 font-serif text-2xl font-medium text-[#151412] dark:text-[#F5F2EB]">
                          {wonder.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] dark:text-[#A8A49C]">
                          {wonder.builder}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectWonder(wonder.id)}
                        className="mt-5 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A7B2C] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:text-[#F3D98B]"
                      >
                        <span>Visit {wonder.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </SpotlightTiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
