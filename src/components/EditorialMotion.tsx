import {
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
  type ButtonHTMLAttributes,
} from 'react';
import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
  variant?: 'gold' | 'glass';
}

export function MagneticButton({
  children,
  strength = 0.24,
  variant = 'gold',
  className = '',
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(dx);
    y.set(dy);
  };

  const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    variant === 'gold'
      ? 'btn-gold-shimmer relative overflow-hidden rounded-full bg-gradient-to-r from-[#C89F2E] via-[#E5C564] to-[#C89F2E] text-[#070709] shadow-[0_12px_36px_-10px_rgba(212,175,55,0.55)] ring-1 ring-[#F3D98B]/50 hover:shadow-[0_18px_44px_-8px_rgba(212,175,55,0.75)]'
      : 'glass-panel relative overflow-hidden rounded-full border border-black/15 text-[#151412] hover:border-[#D4AF37]/70 dark:border-white/15 dark:text-[#F5F2EB]';

  return (
    <motion.button
      ref={ref}
      type={props.type ?? 'button'}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex cursor-pointer items-center justify-center gap-2.5 font-sans font-semibold tracking-wide transition-[box-shadow,border-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${baseStyles} ${className}`}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}

interface SpotlightTiltCardProps {
  children: ReactNode;
  accentHex?: string;
  className?: string;
  asButton?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  tiltMax?: number;
}

export function SpotlightTiltCard({
  children,
  accentHex = '#D4AF37',
  className = '',
  asButton = false,
  onClick,
  ariaLabel,
  tiltMax = 6,
}: SpotlightTiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - py) * tiltMax,
      ry: (px - 0.5) * tiltMax,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setState((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const dynamicStyle = {
    transform: prefersReducedMotion
      ? undefined
      : `perspective(1000px) rotateX(${state.rx}deg) rotateY(${state.ry}deg)`,
    boxShadow: state.active ? `0 28px 64px -22px ${accentHex}55` : undefined,
  };

  const innerContent = (
    <>
      {/* Dynamic cursor-following specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: state.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${state.gx}% ${state.gy}%, ${accentHex}26, rgba(255,255,255,0.08) 38%, transparent 72%)`,
        }}
      />
      {children}
    </>
  );

  if (asButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={dynamicStyle}
        className={`glass-panel relative overflow-hidden rounded-[24px] border border-black/10 text-left transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-[#D4AF37]/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] dark:border-white/10 ${className}`}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={dynamicStyle}
      className={`glass-panel relative overflow-hidden rounded-[24px] border border-black/10 transition-[transform,border-color,box-shadow] duration-200 ease-out dark:border-white/10 ${className}`}
    >
      {innerContent}
    </div>
  );
}

interface MaskedLineRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

export function MaskedLineReveal({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
}: MaskedLineRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const shouldReveal = prefersReducedMotion || isInView;

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, idx) => (
        <div key={idx} className="overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span
            initial={prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.78,
              delay: prefersReducedMotion ? 0 : delay + idx * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`block ${lineClassName}`}
          >
            {line}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

interface EditorialDividerProps {
  accentHex?: string;
  label?: string;
}

export function EditorialDivider({ accentHex = '#D4AF37', label }: EditorialDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-7xl items-center gap-4 px-6 py-4 lg:px-10"
    >
      <div
        className="h-px flex-1 opacity-30"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accentHex} 100%)`,
        }}
      />
      <div className="flex items-center gap-3">
        <span
          className="h-1.5 w-1.5 rotate-45"
          style={{ backgroundColor: accentHex, opacity: 0.85 }}
        />
        {label && (
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#78716C] dark:text-[#8E8B84]">
            {label}
          </span>
        )}
        <span
          className="h-1.5 w-1.5 rotate-45"
          style={{ backgroundColor: accentHex, opacity: 0.85 }}
        />
      </div>
      <div
        className="h-px flex-1 opacity-30"
        style={{
          background: `linear-gradient(90deg, ${accentHex} 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}

const HERO_PARTICLE_SEEDS = [
  { id: 1, left: '8%', top: '24%', size: 2.5, duration: 13, delay: 0 },
  { id: 2, left: '16%', top: '72%', size: 2, duration: 17, delay: 1.5 },
  { id: 3, left: '24%', top: '40%', size: 3, duration: 15, delay: 0.8 },
  { id: 4, left: '33%', top: '82%', size: 2, duration: 19, delay: 2.1 },
  { id: 5, left: '42%', top: '18%', size: 2.5, duration: 14, delay: 0.4 },
  { id: 6, left: '54%', top: '65%', size: 3.5, duration: 16, delay: 1.1 },
  { id: 7, left: '63%', top: '28%', size: 2, duration: 18, delay: 2.4 },
  { id: 8, left: '72%', top: '76%', size: 2.5, duration: 15, delay: 0.7 },
  { id: 9, left: '81%', top: '34%', size: 3, duration: 20, delay: 1.8 },
  { id: 10, left: '89%', top: '62%', size: 2, duration: 14, delay: 0.3 },
  { id: 11, left: '12%', top: '52%', size: 2, duration: 21, delay: 2.8 },
  { id: 12, left: '48%', top: '88%', size: 2.5, duration: 16, delay: 1.2 },
  { id: 13, left: '67%', top: '14%', size: 2, duration: 18, delay: 0.6 },
  { id: 14, left: '93%', top: '22%', size: 2.5, duration: 17, delay: 1.9 },
];

export function HeroParticles() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      {HERO_PARTICLE_SEEDS.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: [0, 0.55, 0.2, 0.65, 0],
            y: [-18, -75, -135],
            x: [0, p.id % 2 === 0 ? 18 : -18, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          className="absolute rounded-full bg-[#F3D98B] shadow-[0_0_12px_rgba(243,217,139,0.85)]"
        />
      ))}
    </div>
  );
}
