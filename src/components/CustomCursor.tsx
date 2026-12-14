import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"], .leaflet-interactive')
      );
      setHoveringInteractive(interactive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Ambient golden light glow */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (hoveringInteractive ? 0.3 : 0.14) : 0,
          scale: hoveringInteractive ? 1.55 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 h-28 w-28 rounded-full bg-[#D4AF37] blur-2xl"
      />

      {/* Outer precision ring that smoothly expands on interactive hover */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 0.9 : 0,
          scale: hoveringInteractive ? 1.8 : 1,
          borderColor: hoveringInteractive
            ? 'rgba(243, 217, 139, 0.95)'
            : 'rgba(212, 175, 55, 0.65)',
          backgroundColor: hoveringInteractive
            ? 'rgba(212, 175, 55, 0.10)'
            : 'rgba(212, 175, 55, 0)',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border"
      />

      {/* Crisp inner center dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (hoveringInteractive ? 0 : 0.95) : 0,
          scale: hoveringInteractive ? 0.4 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#F3D98B]"
      />
    </div>
  );
}
