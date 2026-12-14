import { ArrowUp, Globe2, Compass, BookOpen, Map } from 'lucide-react';
import { ALL_MONUMENTS, SITE_COPY } from '../data';
import { EditorialDivider, MagneticButton } from './EditorialMotion';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onScrollToTop: () => void;
}

export function Footer({ onNavigate, onScrollToTop }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#EFECE4]/90 pt-8 pb-16 text-[#151412] dark:bg-[#050507] dark:text-[#F5F2EB]">
      <EditorialDivider label="COLOPHON" />

      <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Editorial Colophon */}
          <div className="lg:col-span-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onScrollToTop();
              }}
              className="font-serif text-4xl font-light tracking-[-0.02em] text-[#151412] dark:text-[#F5F2EB]"
            >
              {SITE_COPY.brand}
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#A8A49C]">
              {SITE_COPY.footer.tagline}
            </p>

            {/* Reference & Heritage Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://whc.unesco.org/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UNESCO World Heritage Centre"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-full border border-black/12 text-[#57534E] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/12 dark:text-[#A8A49C] dark:hover:text-[#F3D98B]"
              >
                <Globe2 className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.openstreetmap.org/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="OpenStreetMap Cartography"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-full border border-black/12 text-[#57534E] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/12 dark:text-[#A8A49C] dark:hover:text-[#F3D98B]"
              >
                <Map className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://commons.wikimedia.org/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Wikimedia Commons Photography Archive"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-full border border-black/12 text-[#57534E] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/12 dark:text-[#A8A49C] dark:hover:text-[#F3D98B]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#world-map"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('world-map');
                }}
                aria-label="Jump to interactive World Atlas"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-full border border-black/12 text-[#57534E] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/12 dark:text-[#A8A49C] dark:hover:text-[#F3D98B]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Monument Directory */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.26em] uppercase text-[#9A7B2C] dark:text-[#D4AF37]">
              Monograph Chapters
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {ALL_MONUMENTS.map((wonder) => (
                <li key={wonder.id}>
                  <a
                    href={`#${wonder.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(wonder.id);
                    }}
                    className="text-sm text-[#44403C] transition-colors hover:text-[#9A7B2C] dark:text-[#C5C1B8] dark:hover:text-[#F3D98B]"
                  >
                    {wonder.flag} {wonder.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Magnetic Back to Top */}
          <div className="flex flex-col items-start justify-between lg:col-span-2 lg:items-end">
            <MagneticButton
              variant="glass"
              strength={0.2}
              onClick={onScrollToTop}
              className="px-5 py-3 text-xs tracking-[0.14em] uppercase"
            >
              <ArrowUp className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{SITE_COPY.footer.backToTop}</span>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-black/10 pt-6 font-mono text-[11px] text-[#78716C] dark:border-white/10 dark:text-[#8E8B84] sm:flex-row sm:items-center">
          <p>{SITE_COPY.footer.credits}</p>
          <p>&copy; {new Date().getFullYear()} Seven Wonders Editorial Monograph</p>
        </div>
      </div>
    </footer>
  );
}
