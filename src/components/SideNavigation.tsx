import { useEffect, useState } from 'react';
import { Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { WONDERS } from '../data';

interface SideNavigationProps {
  isDark: boolean;
  onToggleTheme: () => void;
  ambientPlaying: boolean;
  onToggleAmbient: () => void;
  onNavigate: (sectionId: string) => void;
  onActiveSectionChange?: (sectionId: string) => void;
}

const SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'world-map', label: 'World Atlas' },
  { id: 'gallery', label: 'Gallery' },
  ...WONDERS.map((w) => ({ id: w.id, label: w.name })),
  { id: 'timeline', label: 'Timeline' },
  { id: 'great-pyramid', label: 'Great Pyramid of Giza' },
  { id: 'quiz', label: 'Curator Quiz' },
];

export function SideNavigation({
  isDark,
  onToggleTheme,
  ambientPlaying,
  onToggleAmbient,
  onNavigate,
  onActiveSectionChange,
}: SideNavigationProps) {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(sec.id);
              onActiveSectionChange?.(sec.id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [onActiveSectionChange]);

  return (
    <>
      {/* Refined Side Dot Navigation with Hover Frosted Label */}
      <nav
        aria-label="Section jump navigation"
        className="fixed top-1/2 right-5 z-50 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onNavigate(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group flex cursor-pointer items-center gap-3 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <span
                className={`pointer-events-none rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-all duration-200 ${
                  isActive
                    ? 'translate-x-0 bg-[#070709]/70 text-[#F3D98B] opacity-100 backdrop-blur-md dark:bg-[#0D0D11]/85'
                    : 'translate-x-2 bg-[#070709]/70 text-[#F5F2EB]/90 opacity-0 backdrop-blur-md group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-250 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.85)] ring-4 ring-[#D4AF37]/25'
                    : 'h-1.5 w-1.5 bg-[#151412]/35 group-hover:scale-135 group-hover:bg-[#D4AF37] dark:bg-[#F5F2EB]/35'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Discreet Floating Frosted Glass Utility Rail (Theme + Ambient Audio) */}
      <div
        role="region"
        aria-label="Display and audio preferences"
        className="fixed right-5 bottom-6 z-50 hidden flex-col gap-2.5 md:flex"
      >
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="glass-panel flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/15 text-[#151412] transition-colors hover:border-[#D4AF37] hover:text-[#9A7B2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/15 dark:text-[#F5F2EB] dark:hover:text-[#F3D98B]"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={onToggleAmbient}
          aria-label={ambientPlaying ? 'Mute ambient music' : 'Play ambient music'}
          aria-pressed={ambientPlaying}
          title={ambientPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
          className={`glass-panel flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
            ambientPlaying
              ? 'border-[#D4AF37] text-[#9A7B2C] shadow-[0_0_24px_rgba(212,175,55,0.28)] dark:text-[#F3D98B]'
              : 'border-black/15 text-[#151412] hover:border-[#D4AF37] hover:text-[#9A7B2C] dark:border-white/15 dark:text-[#F5F2EB] dark:hover:text-[#F3D98B]'
          }`}
        >
          {ambientPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>
    </>
  );
}
