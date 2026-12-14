import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  Play,
  ExternalLink,
  Calendar,
  Sun,
  Users,
  CloudSun,
  Maximize2,
  Clock,
  Ruler,
  Landmark,
  Layers,
  Award,
} from 'lucide-react';
import { SITE_COPY, type Wonder } from '../data';
import { formatCoordinates } from '../utils/wondersLogic';
import { ProgressiveImage } from './ProgressiveImage';
import { AnimatedCounter } from './AnimatedCounter';
import { WonderMiniMap } from './WonderMiniMap';
import { FlipFactCard } from './FlipFactCard';
import { LightboxModal } from './LightboxModal';
import { EditorialDivider, MaskedLineReveal, SpotlightTiltCard } from './EditorialMotion';

interface WonderSectionProps {
  wonder: Wonder;
  index: number;
  isDark: boolean;
}

export function WonderSection({ wonder, index, isDark }: WonderSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ['start end', 'end start'],
  });

  // Multi-speed parallax: image translates slower + scales down subtly while title drifts up
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-70, 70]
  );
  const parallaxScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.14, 1.04, 1.0]
  );
  const bgNumberY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [50, -50]
  );

  const isReversed = index % 2 === 1;
  const chapterLabel = wonder.isHonorary
    ? `HONORARY WONDER · ANTIQUITY`
    : `WONDER ${wonder.indexNumber} / 07`;

  return (
    <article
      id={wonder.id}
      aria-labelledby={`${wonder.id}-title`}
      className="relative overflow-hidden py-8 lg:py-12"
    >
      {/* Per-wonder atmospheric ambient radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[720px] w-[1100px] -translate-x-1/2 rounded-full opacity-[0.14] blur-[160px] transition-opacity duration-1000 dark:opacity-[0.18]"
        style={{
          background: `radial-gradient(circle, ${wonder.accentHex} 0%, transparent 70%)`,
        }}
      />

      <EditorialDivider
        accentHex={wonder.accentHex}
        label={wonder.isHonorary ? 'HONORARY ANCIENT WONDER' : `CHAPTER ${wonder.indexNumber}`}
      />

      {/* Honorary Wonder Prelude Banner */}
      {wonder.isHonorary && (
        <div className="relative mx-auto max-w-4xl px-6 pt-16 pb-12 text-center lg:px-10">
          <p className="font-mono text-[11px] font-semibold tracking-[0.32em] uppercase text-[#9A7B2C] dark:text-[#F3D98B]">
            {SITE_COPY.honorary.kicker}
          </p>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-2xl leading-relaxed italic text-[#3F3C38] dark:text-[#DDD9D0] sm:text-3xl">
            {SITE_COPY.honorary.prelude}
          </p>
        </div>
      )}

      {/* Full-Bleed Monument Hero with Clip-Path Unmask Reveal & Outlined Background Numeral */}
      <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <motion.div
          ref={heroContainerRef}
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { clipPath: 'inset(8% 3% 8% 3% round 32px)', opacity: 0.7 }
          }
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 32px)', opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex min-h-[82vh] w-full items-end overflow-hidden rounded-[32px] border border-black/10 bg-[#070709] text-[#F5F2EB] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.75)] dark:border-white/12"
        >
          {/* Parallax + Scale-down Background Photo */}
          <motion.div
            style={{ y: parallaxY, scale: parallaxScale }}
            className="pointer-events-none absolute -inset-y-16 inset-x-0"
          >
            <ProgressiveImage
              src={wonder.heroImage}
              fallbackSrc={wonder.fallbackHeroImage}
              alt={wonder.heroAlt}
              accentHex={wonder.accentHex}
              containerClassName="h-full w-full"
            />
          </motion.div>

          {/* Rich cinematic dark vignette overlays */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-[#070709]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(7,7,9,0.78)_0%,transparent_65%)]"
          />

          {/* Giant decorative outlined numeral drifting in midground */}
          <motion.span
            aria-hidden="true"
            style={{ y: bgNumberY }}
            className="editorial-stroke-num pointer-events-none absolute top-6 right-6 z-[5] font-serif text-[clamp(7rem,22vw,19rem)] leading-none font-light select-none sm:top-8 sm:right-12"
          >
            {wonder.indexNumber}
          </motion.span>

          {/* Monument Hero Title Foreground */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-36 pb-14 sm:px-10 sm:pb-20">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] font-medium tracking-[0.26em] uppercase text-[#F5F2EB]/85">
                  <span style={{ color: wonder.accentHex }}>{chapterLabel}</span>
                  <span aria-hidden="true" className="text-[#D4AF37]">·</span>
                  <span>
                    {wonder.flag} {wonder.country}
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF37]">·</span>
                  <span className="tabular-nums text-[#F5F2EB]/70">
                    {formatCoordinates(wonder.coordinates[0], wonder.coordinates[1])}
                  </span>
                </div>

                <h2
                  id={`${wonder.id}-title`}
                  className="font-serif text-[clamp(3.1rem,8vw,7.4rem)] leading-[0.92] font-light tracking-[-0.03em] text-[#F5F2EB] drop-shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
                >
                  <MaskedLineReveal lines={[wonder.name]} />
                </h2>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.12 }}
                  className="mt-5 max-w-2xl font-serif text-xl italic text-[#EAE7E0]/90 sm:text-2xl"
                >
                  {wonder.subtitle}
                </motion.p>
              </div>

              {/* Overlapping editorial glass region note on desktop */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="rounded-[24px] border border-white/15 bg-[#070709]/65 p-6 backdrop-blur-xl lg:col-span-4"
              >
                <p
                  className="font-mono text-[10px] tracking-[0.26em] uppercase"
                  style={{ color: wonder.accentHex }}
                >
                  Location & Designation
                </p>
                <p className="mt-2 font-serif text-lg text-[#F5F2EB]">{wonder.region}</p>
                <p className="mt-1 text-xs text-[#B8B4AC]">{wonder.unescoStatus}</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Editorial Content Body */}
      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        {/* Quick-Facts Glass Info Cards with Icons */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="font-mono text-[11px] font-semibold tracking-[0.28em] uppercase"
                style={{ color: wonder.accentHex }}
              >
                DOSSIER · KEY METRICS
              </p>
              <h3 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-none font-light tracking-[-0.02em] text-[#151412] dark:text-[#F5F2EB]">
                {SITE_COPY.wonderSection.factsHeading}
              </h3>
            </div>
            <span className="font-mono text-xs tracking-wider text-[#57534E] dark:text-[#A8A49C]">
              {wonder.eraLabel}
            </span>
          </div>

          {/* 6 Frosted Glass Info Cards (3 Animated Numeric Counters + 3 Architectural Facts) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Fact 1: Year Built */}
            <SpotlightTiltCard accentHex={wonder.accentHex} className="p-6">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#78716C] dark:text-[#9A968E]">
                  {wonder.metrics.yearBuilt.label}
                </span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/12"
                  style={{ color: wonder.accentHex }}
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p
                className="mt-4 font-serif text-4xl font-semibold sm:text-5xl"
                style={{ color: wonder.accentHex }}
              >
                <AnimatedCounter
                  value={wonder.metrics.yearBuilt.value}
                  isYear={wonder.metrics.yearBuilt.isYear}
                />
              </p>
              <p className="mt-2 text-xs text-[#57534E] dark:text-[#A8A49C]">{wonder.eraLabel}</p>
            </SpotlightTiltCard>

            {/* Fact 2: Scale / Height / Length */}
            <SpotlightTiltCard accentHex={wonder.accentHex} className="p-6">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#78716C] dark:text-[#9A968E]">
                  {wonder.metrics.scale.label}
                </span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/12"
                  style={{ color: wonder.accentHex }}
                >
                  <Ruler className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 font-serif text-4xl font-semibold text-[#151412] dark:text-[#F5F2EB] sm:text-5xl">
                <AnimatedCounter
                  value={wonder.metrics.scale.value}
                  decimals={wonder.metrics.scale.decimals}
                  suffix={wonder.metrics.scale.suffix}
                />
              </p>
              <p className="mt-2 text-xs text-[#57534E] dark:text-[#A8A49C]">
                Verified monumental dimension
              </p>
            </SpotlightTiltCard>

            {/* Fact 3: Visitors / Masonry Units */}
            <SpotlightTiltCard accentHex={wonder.accentHex} className="p-6">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#78716C] dark:text-[#9A968E]">
                  {wonder.metrics.annualVisitors.label}
                </span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/12"
                  style={{ color: wonder.accentHex }}
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 font-serif text-4xl font-semibold text-[#151412] dark:text-[#F5F2EB] sm:text-5xl">
                <AnimatedCounter
                  value={wonder.metrics.annualVisitors.value}
                  decimals={wonder.metrics.annualVisitors.decimals}
                  suffix={wonder.metrics.annualVisitors.suffix}
                />
              </p>
              <p className="mt-2 text-xs text-[#57534E] dark:text-[#A8A49C]">
                {wonder.isHonorary ? 'Quarried stone masonry units' : 'Estimated annual visitors'}
              </p>
            </SpotlightTiltCard>

            {/* Fact 4: Builder / Civilization */}
            <SpotlightTiltCard accentHex={wonder.accentHex} className="p-6">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#78716C] dark:text-[#9A968E]">
                  Builder / Civilization
                </span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/12"
                  style={{ color: wonder.accentHex }}
                >
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 font-serif text-2xl leading-snug font-medium text-[#151412] dark:text-[#F5F2EB]">
                {wonder.builder}
              </p>
            </SpotlightTiltCard>

            {/* Fact 5: Material */}
            <SpotlightTiltCard accentHex={wonder.accentHex} className="p-6">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#78716C] dark:text-[#9A968E]">
                  Primary Materials
                </span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/12"
                  style={{ color: wonder.accentHex }}
                >
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#3F3C38] dark:text-[#D8D4CB]">
                {wonder.material}
              </p>
            </SpotlightTiltCard>

            {/* Fact 6: UNESCO Status */}
            <SpotlightTiltCard accentHex={wonder.accentHex} className="p-6">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#78716C] dark:text-[#9A968E]">
                  Heritage Status
                </span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/12"
                  style={{ color: wonder.accentHex }}
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 font-serif text-2xl leading-snug font-medium text-[#151412] dark:text-[#F5F2EB]">
                {wonder.unescoStatus}
              </p>
            </SpotlightTiltCard>
          </div>
        </div>

        {/* Asymmetric Offset Editorial Narrative + Cartography & Best Time */}
        <div className="mt-24 grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          {/* History Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75 }}
            className={`lg:col-span-7 ${isReversed ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'}`}
          >
            <p
              className="mb-3 font-mono text-[11px] font-semibold tracking-[0.28em] uppercase"
              style={{ color: wonder.accentHex }}
            >
              {SITE_COPY.wonderSection.historyHeading}
            </p>

            <blockquote className="my-7 border-y border-black/10 py-7 font-serif text-2xl leading-snug italic text-[#151412] dark:border-white/12 dark:text-[#F5F2EB] sm:text-3xl lg:text-[2.15rem]">
              “{wonder.pullQuote}”
            </blockquote>

            <div className="max-w-prose space-y-6 text-[15px] leading-[1.86] text-[#3F3C38] dark:text-[#CFCBC2]">
              {wonder.history.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    pIdx === 0
                      ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-3.5 first-letter:font-serif first-letter:text-6xl first-letter:leading-none first-letter:font-semibold first-letter:text-[#9A7B2C] dark:first-letter:text-[#D4AF37]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Offset Sidebar Column: Site Cartography + Best Time to Visit */}
          <motion.aside
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className={`space-y-8 lg:col-span-5 lg:pt-10 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <div>
              <h3 className="mb-3 font-mono text-[11px] font-semibold tracking-[0.26em] uppercase text-[#57534E] dark:text-[#A8A49C]">
                {SITE_COPY.wonderSection.mapHeading}
              </h3>
              <WonderMiniMap
                coordinates={wonder.coordinates}
                name={wonder.name}
                region={wonder.region}
                accentHex={wonder.accentHex}
                isDark={isDark}
              />
            </div>

            {/* Best Time to Visit Glass Dossier */}
            <div className="glass-panel rounded-[24px] border border-black/10 p-7 dark:border-white/12">
              <p
                className="font-mono text-[10px] font-semibold tracking-[0.28em] uppercase"
                style={{ color: wonder.accentHex }}
              >
                FIELD DISPATCH
              </p>
              <h3 className="mt-1.5 font-serif text-3xl font-normal text-[#151412] dark:text-[#F5F2EB]">
                {SITE_COPY.wonderSection.visitHeading}
              </h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: wonder.accentHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#78716C] dark:text-[#9A968E]">
                      Ideal Months
                    </dt>
                    <dd className="mt-1 font-medium text-[#151412] dark:text-[#F5F2EB]">
                      {wonder.bestTime.idealMonths}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Sun
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: wonder.accentHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#78716C] dark:text-[#9A968E]">
                      Peak Photography Light
                    </dt>
                    <dd className="mt-1 text-[#44403C] dark:text-[#CFCBC2]">
                      {wonder.bestTime.peakLight}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Users
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: wonder.accentHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#78716C] dark:text-[#9A968E]">
                      Visitor Strategy
                    </dt>
                    <dd className="mt-1 text-[#44403C] dark:text-[#CFCBC2]">
                      {wonder.bestTime.crowdAdvice}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <CloudSun
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: wonder.accentHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#78716C] dark:text-[#9A968E]">
                      Climate Note
                    </dt>
                    <dd className="mt-1 text-[#44403C] dark:text-[#CFCBC2]">
                      {wonder.bestTime.climateNote}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </motion.aside>
        </div>

        {/* Magazine-Spread Staggered Photo Gallery with Masked Unmask Reveals */}
        <div className="mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="font-mono text-[11px] font-semibold tracking-[0.28em] uppercase"
                style={{ color: wonder.accentHex }}
              >
                {SITE_COPY.wonderSection.galleryHeading}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(2rem,3.8vw,3.4rem)] leading-none font-light tracking-[-0.02em] text-[#151412] dark:text-[#F5F2EB]">
                Editorial Magazine Spread
              </h3>
            </div>
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#57534E] dark:text-[#A8A49C]">
              Select any plate to enlarge · 0{wonder.gallery.length} Plates
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {wonder.gallery.map((photo, photoIdx) => {
              // Staggered magazine layout spans
              const spanClasses =
                photoIdx === 0
                  ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2'
                  : photoIdx === 1
                    ? 'lg:col-span-5'
                    : photoIdx === 2
                      ? 'lg:col-span-5'
                      : photoIdx === 3
                        ? 'lg:col-span-6 lg:mt-4'
                        : 'lg:col-span-6';

              const aspectClasses =
                photoIdx === 0
                  ? 'aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[480px] w-full'
                  : photoIdx === 3 || photoIdx === 4
                    ? 'aspect-[16/10] w-full'
                    : 'aspect-[16/10] w-full';

              return (
                <motion.figure
                  key={photo.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, clipPath: 'inset(6% 0% 6% 0% round 24px)', y: 18 }
                  }
                  whileInView={{
                    opacity: 1,
                    clipPath: 'inset(0% 0% 0% 0% round 24px)',
                    y: 0,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.8,
                    delay: Math.min(photoIdx * 0.07, 0.28),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={spanClasses}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(photoIdx)}
                    aria-label={`Open ${wonder.name} photo ${photo.figureNumber}: ${photo.alt}`}
                    className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[24px] border border-black/10 text-left shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/12"
                  >
                    <ProgressiveImage
                      src={photo.url}
                      fallbackSrc={photo.fallbackUrl}
                      alt={photo.alt}
                      accentHex={wonder.accentHex}
                      containerClassName={aspectClasses}
                      className="transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070709]/88 via-[#070709]/18 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-[#F5F2EB] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                    <figcaption className="absolute right-5 bottom-4 left-5">
                      <span className="block font-mono text-[10px] tracking-[0.24em] uppercase text-[#F3D98B]">
                        {photo.figureNumber}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-[#F5F2EB]/92 sm:text-sm">
                        {photo.caption}
                      </span>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </div>
        </div>

        {/* Documentary Video + 3D Flip Interesting Facts */}
        <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Embedded YouTube Documentary */}
          <div className="lg:col-span-5">
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.28em] uppercase"
              style={{ color: wonder.accentHex }}
            >
              {SITE_COPY.wonderSection.videoHeading}
            </p>
            <h3 className="mt-2 mb-6 font-serif text-3xl leading-tight font-light text-[#151412] dark:text-[#F5F2EB]">
              {wonder.video.title}
            </h3>

            <div className="relative aspect-video w-full overflow-hidden rounded-[24px] border border-black/10 bg-[#070709] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] dark:border-white/15">
              {videoPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${wonder.video.youtubeId}?autoplay=1&rel=0`}
                  title={wonder.video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setVideoPlaying(true)}
                  aria-label={`Play documentary video: ${wonder.video.title}`}
                  className="group relative flex h-full w-full cursor-pointer items-center justify-center text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <ProgressiveImage
                    src={wonder.heroImage}
                    fallbackSrc={wonder.fallbackHeroImage}
                    alt={`Video poster for ${wonder.video.title}`}
                    accentHex={wonder.accentHex}
                    containerClassName="absolute inset-0 h-full w-full"
                    className="transition-transform duration-700 group-hover:scale-106"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070709]/90 via-[#070709]/45 to-[#070709]/30"
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="flex h-18 w-18 items-center justify-center rounded-full border border-[#F3D98B]/80 bg-[#070709]/65 text-[#F3D98B] shadow-[0_0_40px_rgba(212,175,55,0.35)] backdrop-blur-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#070709]">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                    <span className="mt-3.5 font-mono text-[10px] font-semibold tracking-[0.26em] uppercase text-[#F5F2EB]">
                      {SITE_COPY.wonderSection.playFilm}
                    </span>
                  </div>

                  <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#F5F2EB]/80">
                    <span>{wonder.video.credit}</span>
                    <span className="tabular-nums text-[#F3D98B]">{wonder.video.duration}</span>
                  </div>
                </button>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#57534E] dark:text-[#A8A49C]">
              <span>Embedded Documentary Stream</span>
              <a
                href={`https://www.youtube.com/watch?v=${wonder.video.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#9A7B2C] transition-colors hover:underline dark:text-[#F3D98B]"
              >
                <span>{SITE_COPY.wonderSection.watchOnYoutube}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3D Flip Curiosities */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p
                  className="font-mono text-[11px] font-semibold tracking-[0.28em] uppercase"
                  style={{ color: wonder.accentHex }}
                >
                  {SITE_COPY.wonderSection.triviaHeading}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight font-light text-[#151412] dark:text-[#F5F2EB]">
                  Interesting Facts
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#57534E] dark:text-[#A8A49C]">
                {SITE_COPY.wonderSection.triviaInstruction}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {wonder.facts.map((fact) => (
                <FlipFactCard key={fact.id} fact={fact} accentHex={wonder.accentHex} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <LightboxModal
        photos={wonder.gallery}
        currentIndex={lightboxIndex}
        wonderName={wonder.name}
        accentHex={wonder.accentHex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </article>
  );
}
