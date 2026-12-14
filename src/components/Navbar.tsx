import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { SITE_COPY } from '../data';
import { MagneticButton } from './EditorialMotion';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  ambientPlaying: boolean;
  onToggleAmbient: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'world-map', label: SITE_COPY.nav.map },
  { id: 'gallery', label: SITE_COPY.nav.gallery },
  { id: 'great-wall', label: SITE_COPY.nav.wonders },
  { id: 'timeline', label: SITE_COPY.nav.timeline },
  { id: 'quiz', label: SITE_COPY.nav.quiz },
];

export function Navbar({
  isDark,
  onToggleTheme,
  ambientPlaying,
  onToggleAmbient,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      {/* Fixed ultra-fine gold scroll progress rail at top viewport edge */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-[75] h-[2px] bg-transparent"
      >
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#9A7B2C] via-[#F3D98B] to-[#D4AF37]"
        />
      </div>

      {/* Floating Pill-Shaped Frosted Glass Navbar centered at top */}
      <header className="pointer-events-none fixed top-4 right-0 left-0 z-[60] flex justify-center px-4 sm:top-5 sm:px-6">
        <div
          className={`pointer-events-auto flex h-14 w-full max-w-4xl items-center justify-between gap-6 rounded-full border px-5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border-black/12 bg-[#F6F3EC]/82 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:border-white/14 dark:bg-[#0D0D11]/82 dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.8)]'
              : 'border-white/18 bg-[#070709]/45 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.55)] backdrop-blur-lg'
          }`}
        >
          {/* Zone 1: Single-line Serif Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            className={`font-serif text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] sm:text-2xl ${
              scrolled
                ? 'text-[#151412] dark:text-[#F5F2EB]'
                : 'text-[#F5F2EB]'
            }`}
          >
            {SITE_COPY.brand}
          </a>

          {/* Zone 2: 5 Single-line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`group relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                  scrolled
                    ? 'text-[#151412]/75 hover:text-[#151412] dark:text-[#F5F2EB]/75 dark:hover:text-[#F5F2EB]'
                    : 'text-[#F5F2EB]/85 hover:text-[#F5F2EB]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Magnetic Gold Primary CTA (desktop) / Menu Trigger (mobile) */}
          <div className="flex items-center shrink-0">
            <MagneticButton
              variant="gold"
              strength={0.2}
              onClick={() => handleLinkClick('world-map')}
              className="hidden px-4 py-2 text-xs whitespace-nowrap shrink-0 md:inline-flex"
            >
              {SITE_COPY.nav.cta}
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] md:hidden ${
                scrolled
                  ? 'text-[#151412] hover:bg-black/5 dark:text-[#F5F2EB] dark:hover:bg-white/10'
                  : 'text-[#F5F2EB] hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 right-4 left-4 z-[58] overflow-hidden rounded-[28px] border border-black/12 bg-[#F6F3EC]/96 p-6 shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-[#0D0D11]/96 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="flex items-center justify-between border-b border-black/8 py-3 font-serif text-2xl text-[#151412] transition-colors last:border-b-0 hover:text-[#9A7B2C] dark:border-white/8 dark:text-[#F5F2EB] dark:hover:text-[#D4AF37]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-[#D4AF37]">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="mt-5 flex items-center gap-3 border-t border-black/10 pt-5 dark:border-white/10">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/15 px-4 text-xs font-semibold tracking-wide text-[#151412] dark:border-white/15 dark:text-[#F5F2EB]"
              >
                {isDark ? <Sun className="h-4 w-4 text-[#D4AF37]" /> : <Moon className="h-4 w-4 text-[#9A7B2C]" />}
                <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleAmbient}
                aria-label={ambientPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
                aria-pressed={ambientPlaying}
                className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/15 px-4 text-xs font-semibold tracking-wide text-[#151412] dark:border-white/15 dark:text-[#F5F2EB]"
              >
                {ambientPlaying ? (
                  <Volume2 className="h-4 w-4 text-[#D4AF37]" />
                ) : (
                  <VolumeX className="h-4 w-4 opacity-70" />
                )}
                <span>{ambientPlaying ? 'Sound On' : 'Ambient'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
