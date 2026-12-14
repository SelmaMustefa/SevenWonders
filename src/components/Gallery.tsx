import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { WONDERS, SITE_COPY } from '../data';
import { formatYearDisplay } from '../utils/wondersLogic';
import { ProgressiveImage } from './ProgressiveImage';
import { MaskedLineReveal, SpotlightTiltCard } from './EditorialMotion';

interface GalleryProps {
  onSelectWonder: (wonderId: string) => void;
}

export function Gallery({ onSelectWonder }: GalleryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 410, behavior: 'smooth' });
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9A7B2C] dark:text-[#D4AF37]">
              CURATED FOLIO · 07 MONUMENTS
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-[clamp(2.75rem,5.6vw,5.25rem)] leading-[0.96] font-light tracking-[-0.03em] text-[#151412] dark:text-[#F5F2EB]"
            >
              <MaskedLineReveal lines={['Seven Monuments', 'in Perspective']} />
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A49C]"
            >
              {SITE_COPY.gallery.description}
            </motion.p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll gallery left"
              className="glass-panel flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-black/15 text-[#151412] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/15 dark:text-[#F5F2EB] dark:hover:text-[#D4AF37]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll gallery right"
              className="glass-panel flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-black/15 text-[#151412] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/15 dark:text-[#F5F2EB] dark:hover:text-[#D4AF37]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Editorial Glass Carousel with 3D Tilt & Cursor Specular Sheen */}
        <div
          ref={scrollRef}
          className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pt-3 pb-8 lg:-mx-2 lg:px-2"
        >
          {WONDERS.map((wonder) => (
            <SpotlightTiltCard
              key={wonder.id}
              asButton
              onClick={() => onSelectWonder(wonder.id)}
              accentHex={wonder.accentHex}
              ariaLabel={`Read chapter for ${wonder.name}, ${wonder.country}`}
              className="group flex w-[310px] shrink-0 snap-start flex-col rounded-[28px] sm:w-[376px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <ProgressiveImage
                  src={wonder.heroImage}
                  fallbackSrc={wonder.fallbackHeroImage}
                  alt={wonder.heroAlt}
                  accentHex={wonder.accentHex}
                  containerClassName="h-full w-full"
                  className="transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3.5 left-5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#F3D98B] tabular-nums"
                >
                  WONDER {wonder.indexNumber} · {formatYearDisplay(wonder.yearBuilt)}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col justify-between p-7">
                {/* Decorative outlined numeral */}
                <span
                  aria-hidden="true"
                  className="editorial-stroke-num pointer-events-none absolute top-3 right-5 font-serif text-6xl leading-none font-light select-none"
                >
                  {wonder.indexNumber}
                </span>

                <div className="relative z-[1]">
                  <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#57534E] dark:text-[#A8A49C]">
                    <span>{wonder.flag}</span>{' '}
                    <span>{wonder.country}</span>
                    <span aria-hidden="true"> · </span>
                    <span style={{ color: wonder.accentHex }}>{wonder.unescoYear} UNESCO</span>
                  </p>
                  <h3 className="mt-2.5 font-serif text-3xl leading-tight font-medium tracking-[-0.02em] text-[#151412] transition-colors group-hover:text-[#9A7B2C] dark:text-[#F5F2EB] dark:group-hover:text-[#F3D98B]">
                    {wonder.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A8A49C]">
                    {wonder.subtitle}
                  </p>
                </div>

                <div className="relative z-[1] mt-6 flex items-center justify-between border-t border-black/10 pt-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#151412] dark:border-white/10 dark:text-[#F5F2EB]">
                  <span>{SITE_COPY.gallery.viewChapter}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </SpotlightTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
