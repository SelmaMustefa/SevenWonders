import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryPhoto } from '../data';
import { getWrappedIndex } from '../utils/wondersLogic';
import { ProgressiveImage } from './ProgressiveImage';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  wonderName: string;
  accentHex: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  wonderName,
  accentHex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex(getWrappedIndex(currentIndex, 1, photos.length));
      if (e.key === 'ArrowLeft') onChangeIndex(getWrappedIndex(currentIndex, -1, photos.length));
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onChangeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || currentIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      onChangeIndex(getWrappedIndex(currentIndex, diff > 0 ? 1 : -1, photos.length));
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && activePhoto && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${wonderName} photo lightbox`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#09090B]/95 p-4 text-[#F4F1EA] backdrop-blur-lg sm:p-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs text-[#A1A1AA]">
              <span className="font-serif text-base text-[#F4F1EA]">{wonderName}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono tabular-nums">
                {currentIndex + 1} / {photos.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Image Viewer */}
          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={() => onChangeIndex(getWrappedIndex(currentIndex, -1, photos.length))}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:left-2"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-[74vh] w-full max-w-5xl overflow-hidden rounded-lg border border-white/10"
            >
              <ProgressiveImage
                src={activePhoto.url}
                fallbackSrc={activePhoto.fallbackUrl}
                alt={activePhoto.alt}
                accentHex={accentHex}
                priority
                containerClassName="aspect-[16/10] max-h-[74vh] w-full"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => onChangeIndex(getWrappedIndex(currentIndex, 1, photos.length))}
              aria-label="Next photograph"
              className="absolute right-0 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:right-2"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Editorial Figure Caption */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-sm italic text-[#D4AF37]">{activePhoto.figureNumber}</p>
            <p className="mt-1 text-sm text-[#E4E1DA]">{activePhoto.caption}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
