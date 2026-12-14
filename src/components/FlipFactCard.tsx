import { useState } from 'react';
import { RotateCw, Sparkles } from 'lucide-react';
import type { FlipFact } from '../data';

interface FlipFactCardProps {
  fact: FlipFact;
  accentHex: string;
}

export function FlipFactCard({ fact, accentHex }: FlipFactCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      aria-pressed={flipped}
      aria-label={`${fact.prompt} — ${flipped ? 'Hide archival record' : 'Reveal archival record'}`}
      className="perspective-1000 group block h-72 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Glass Plate */}
        <div className="glass-panel backface-hidden absolute inset-0 flex flex-col justify-between rounded-[24px] border border-black/10 p-6 transition-colors group-hover:border-[#D4AF37]/60 dark:border-white/12">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p
                className="font-mono text-[10px] font-semibold tracking-[0.26em] uppercase"
                style={{ color: accentHex }}
              >
                {fact.category}
              </p>
              <Sparkles
                className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                style={{ color: accentHex }}
                aria-hidden="true"
              />
            </div>
            <h4 className="mt-4 font-serif text-2xl leading-snug font-normal text-[#151412] dark:text-[#F5F2EB]">
              {fact.prompt}
            </h4>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#57534E] dark:border-white/10 dark:text-[#A1A1AA]">
            <span>Flip to reveal</span>
            <RotateCw
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90"
              style={{ color: accentHex }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Back Obsidian Archival Plate */}
        <div
          className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[24px] border p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl"
          style={{
            borderColor: `${accentHex}75`,
            background: `linear-gradient(155deg, rgba(17,17,22,0.96) 0%, rgba(7,7,9,0.98) 100%)`,
            color: '#F5F2EB',
          }}
        >
          <div>
            <p
              className="font-mono text-[10px] font-semibold tracking-[0.26em] uppercase"
              style={{ color: accentHex }}
            >
              {fact.category} · Archival Note
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#E4E1DA]">
              {fact.detail}
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
            <span>Return to prompt</span>
            <RotateCw className="h-3.5 w-3.5" style={{ color: accentHex }} aria-hidden="true" />
          </div>
        </div>
      </div>
    </button>
  );
}
