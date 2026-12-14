import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { ALL_MONUMENTS, HONORARY_WONDER, WONDERS } from './data';
import { ambientSoundscape } from './utils/ambientAudio';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { SideNavigation } from './components/SideNavigation';
import { Hero } from './components/Hero';
import { WorldMap } from './components/WorldMap';
import { Gallery } from './components/Gallery';
import { WonderSection } from './components/WonderSection';
import { Timeline } from './components/Timeline';
import { Quiz } from './components/Quiz';
import { Footer } from './components/Footer';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  const [showLoader, setShowLoader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') !== '1';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('seven-wonders-theme');
    return saved ? saved === 'dark' : true;
  });

  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');

  // Smooth inertia scrolling via Lenis (automatically respects prefers-reduced-motion)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let frameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };
    frameId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('seven-wonders-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  // Clean up ambient soundscape on unmount
  useEffect(() => {
    return () => {
      ambientSoundscape.stop();
    };
  }, []);

  const activeAccentHex = useMemo(() => {
    const found = ALL_MONUMENTS.find((m) => m.id === activeSectionId);
    return found?.accentHex ?? '#D4AF37';
  }, [activeSectionId]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleToggleAmbient = useCallback(() => {
    const playing = ambientSoundscape.toggle();
    setAmbientPlaying(playing);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#F6F3EC] text-[#151412] transition-colors duration-500 dark:bg-[#070709] dark:text-[#F5F2EB]">
        {/* Continuous smooth ambient color glow transitioning per wonder on scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000"
        >
          <div
            className="absolute -top-40 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full opacity-[0.07] blur-[170px] transition-colors duration-1000 dark:opacity-[0.11]"
            style={{ backgroundColor: activeAccentHex }}
          />
        </div>

        {/* Subtle cinema film grain texture across viewport */}
        <div
          aria-hidden="true"
          className="film-grain-overlay pointer-events-none fixed inset-0 z-[80] opacity-[0.032] mix-blend-overlay dark:opacity-[0.045]"
        />

        <a
          href="#world-map"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#070709]"
        >
          Skip to main content
        </a>

        <LoadingScreen visible={showLoader} onComplete={() => setShowLoader(false)} />
        <CustomCursor />

        <Navbar
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          ambientPlaying={ambientPlaying}
          onToggleAmbient={handleToggleAmbient}
          onNavigate={scrollToSection}
        />

        <SideNavigation
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          ambientPlaying={ambientPlaying}
          onToggleAmbient={handleToggleAmbient}
          onNavigate={scrollToSection}
          onActiveSectionChange={setActiveSectionId}
        />

        <main className="relative z-[1]">
          <Hero onStartJourney={() => scrollToSection('world-map')} />

          <WorldMap isDark={isDark} onExploreWonder={scrollToSection} />

          <Gallery onSelectWonder={scrollToSection} />

          {/* Individual Full-Screen Wonder Sections */}
          {WONDERS.map((wonder, idx) => (
            <WonderSection key={wonder.id} wonder={wonder} index={idx} isDark={isDark} />
          ))}

          {/* Animated Horizontal Chronological Timeline */}
          <Timeline onSelectWonder={scrollToSection} />

          {/* Honorary Wonder: The Great Pyramid of Giza */}
          <WonderSection wonder={HONORARY_WONDER} index={7} isDark={isDark} />

          {/* Animated 7-Question Curator Quiz */}
          <Quiz />
        </main>

        <Footer onNavigate={scrollToSection} onScrollToTop={scrollToTop} />
      </div>
    </MotionConfig>
  );
}
