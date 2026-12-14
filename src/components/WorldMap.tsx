import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { ALL_MONUMENTS, SITE_COPY, type Wonder } from '../data';
import {
  computeFlightArcPoints,
  formatCoordinates,
  formatYearDisplay,
} from '../utils/wondersLogic';
import { ProgressiveImage } from './ProgressiveImage';
import { MagneticButton, MaskedLineReveal } from './EditorialMotion';

interface WorldMapProps {
  isDark: boolean;
  onExploreWonder: (wonderId: string) => void;
}

const OSM_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

// Curated global expedition route connecting all 8 monuments geographically
const EXPEDITION_ROUTE_IDS = [
  'chichen-itza',
  'machu-picchu',
  'christ-redeemer',
  'colosseum',
  'great-pyramid',
  'petra',
  'taj-mahal',
  'great-wall',
];

export function WorldMap({ isDark: _isDark, onExploreWonder }: WorldMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const onExploreRef = useRef(onExploreWonder);
  onExploreRef.current = onExploreWonder;

  const [selectedWonder, setSelectedWonder] = useState<Wonder>(ALL_MONUMENTS[1]); // Petra

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [21, 16],
      zoom: 2,
      minZoom: 2,
      maxZoom: 12,
      scrollWheelZoom: false,
      worldCopyJump: true,
      zoomControl: true,
    });

    L.tileLayer(OSM_TILES, {
      attribution: TILE_ATTRIBUTION,
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Animated golden geodesic flight-path arcs linking the wonders sequentially
    const byId = new Map(ALL_MONUMENTS.map((m) => [m.id, m]));
    for (let i = 0; i < EXPEDITION_ROUTE_IDS.length - 1; i++) {
      const origin = byId.get(EXPEDITION_ROUTE_IDS[i]);
      const dest = byId.get(EXPEDITION_ROUTE_IDS[i + 1]);
      if (!origin || !dest) continue;

      const arcPoints = computeFlightArcPoints(origin.coordinates, dest.coordinates, 32);

      // Subtle base glow line
      L.polyline(arcPoints, {
        color: '#D4AF37',
        weight: 2.5,
        opacity: 0.16,
        interactive: false,
      }).addTo(map);

      // Animated flowing dashed golden flight arc
      L.polyline(arcPoints, {
        color: '#F3D98B',
        weight: 1.4,
        opacity: 0.72,
        dashArray: '5 9',
        className: 'wonder-flight-arc',
        interactive: false,
      }).addTo(map);
    }

    // Glowing pulsing gold markers + frosted glass popup cards
    ALL_MONUMENTS.forEach((wonder) => {
      const pinColor = wonder.isHonorary ? '#F3D98B' : '#D4AF37';
      const iconHtml = `
        <div class="relative flex items-center justify-center w-9 h-9" style="cursor:pointer;">
          <span class="wonder-map-pin-ring absolute inset-0 rounded-full" style="border: 1.5px solid ${pinColor}; background: ${pinColor}24;"></span>
          <span class="relative block w-3.5 h-3.5 rounded-full border-2 border-[#070709]" style="background:${pinColor}; box-shadow: 0 0 18px ${pinColor}, 0 0 6px #fff;"></span>
        </div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'wonder-custom-pin',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -16],
      });

      const marker = L.marker(wonder.coordinates, {
        icon,
        title: `${wonder.name}, ${wonder.country}`,
        alt: `${wonder.name} marker`,
      }).addTo(map);

      const popupElement = document.createElement('div');
      popupElement.className =
        'w-[272px] overflow-hidden rounded-[20px] border border-[#D4AF37]/30 bg-[#0D0D11]/90 text-[#F5F2EB] shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl';
      popupElement.innerHTML = `
        <div class="relative h-36 w-full overflow-hidden bg-[#16161B]">
          <img
            src="${wonder.heroImage}"
            alt="${wonder.name}"
            referrerpolicy="no-referrer"
            class="h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#0D0D11] via-[#0D0D11]/25 to-transparent"></div>
          <span class="absolute bottom-2.5 left-3.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F3D98B]">
            ${wonder.flag} ${wonder.country} · ${formatYearDisplay(wonder.yearBuilt)}
          </span>
        </div>
        <div class="p-4">
          <h4 class="font-serif text-xl font-medium leading-tight text-[#F5F2EB]">${wonder.name}</h4>
          <p class="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">${wonder.subtitle}</p>
          <button
            type="button"
            data-explore-id="${wonder.id}"
            class="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#C89F2E] via-[#E5C564] to-[#C89F2E] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#070709] transition-opacity hover:opacity-95"
          >
            ${SITE_COPY.map.exploreAction}
          </button>
        </div>
      `;

      const btn = popupElement.querySelector('button[data-explore-id]');
      if (btn) {
        btn.addEventListener('click', () => {
          onExploreRef.current(wonder.id);
        });
      }

      marker.bindPopup(popupElement, {
        maxWidth: 290,
        closeButton: true,
      });

      marker.on('click', () => {
        setSelectedWonder(wonder);
      });

      markersRef.current[wonder.id] = marker;
    });

    const resizeTimer = window.setTimeout(() => map.invalidateSize(), 180);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
  }, []);

  const handleFocusMonument = (wonder: Wonder) => {
    setSelectedWonder(wonder);
    const map = mapInstanceRef.current;
    const marker = markersRef.current[wonder.id];
    if (map) {
      map.flyTo(wonder.coordinates, 4, { duration: 1.15 });
      if (marker) {
        marker.openPopup();
      }
    }
  };

  return (
    <section
      id="world-map"
      aria-labelledby="world-map-heading"
      className="relative overflow-hidden py-24 lg:py-36"
    >
      {/* Subtle ambient glow behind atlas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#D4AF37]/6 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Asymmetric Editorial Header */}
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9A7B2C] dark:text-[#D4AF37]">
              ATLAS · 08 GLOBAL COORDINATES
            </p>
            <h2
              id="world-map-heading"
              className="font-serif text-[clamp(2.75rem,5.6vw,5.25rem)] leading-[0.96] font-light tracking-[-0.03em] text-[#151412] dark:text-[#F5F2EB]"
            >
              <MaskedLineReveal lines={['Chart the Global', 'Expedition']} />
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#A8A49C] lg:col-span-5 lg:justify-self-end"
          >
            {SITE_COPY.map.description}
          </motion.p>
        </div>

        {/* Map + Frosted Glass Editorial Dossier Split */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[28px] border border-black/10 bg-[#ECE8DF] shadow-[0_32px_70px_-28px_rgba(0,0,0,0.55)] dark:border-white/12 dark:bg-[#0B0C10] lg:col-span-8">
            <div
              ref={mapContainerRef}
              data-testid="world-leaflet-map"
              aria-label="Interactive world map showing locations of the Seven Wonders and the Great Pyramid of Giza"
              className="h-[440px] w-full sm:h-[520px] lg:h-full lg:min-h-[600px]"
            />
          </div>

          <aside
            aria-label="Selected monument preview"
            className="glass-panel flex flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 dark:border-white/12 lg:col-span-4"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ProgressiveImage
                  src={selectedWonder.heroImage}
                  fallbackSrc={selectedWonder.fallbackHeroImage}
                  alt={selectedWonder.heroAlt}
                  accentHex={selectedWonder.accentHex}
                  containerClassName="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <div className="absolute right-5 bottom-3.5 left-5 flex items-center justify-between font-mono text-[11px] tracking-wider text-[#F5F2EB]/90">
                  <span>
                    {selectedWonder.flag} {selectedWonder.country}
                  </span>
                  <span className="tabular-nums text-[#F3D98B]">
                    {formatYearDisplay(selectedWonder.yearBuilt)}
                  </span>
                </div>
              </div>

              <div className="p-7">
                <p
                  className="font-mono text-[10px] font-semibold tracking-[0.28em] uppercase"
                  style={{ color: selectedWonder.accentHex }}
                >
                  {selectedWonder.isHonorary
                    ? SITE_COPY.map.honoraryTag
                    : `WONDER ${selectedWonder.indexNumber} / 07`}
                </p>

                <h3 className="mt-2 font-serif text-4xl leading-none font-normal tracking-[-0.02em] text-[#151412] dark:text-[#F5F2EB]">
                  {selectedWonder.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#44403C] dark:text-[#C5C1B8]">
                  {selectedWonder.pullQuote}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-black/10 pt-5 text-xs dark:border-white/10">
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#78716C] dark:text-[#8E8B84]">
                      Coordinates
                    </dt>
                    <dd className="mt-1.5 font-mono text-[11px] text-[#151412] tabular-nums dark:text-[#F5F2EB]">
                      {formatCoordinates(
                        selectedWonder.coordinates[0],
                        selectedWonder.coordinates[1]
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#78716C] dark:text-[#8E8B84]">
                      Civilization
                    </dt>
                    <dd className="mt-1.5 text-[#151412] dark:text-[#F5F2EB]">
                      {selectedWonder.builder}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="border-t border-black/10 p-6 dark:border-white/10">
              <MagneticButton
                variant="gold"
                strength={0.18}
                onClick={() => onExploreWonder(selectedWonder.id)}
                className="w-full py-3.5 text-xs tracking-[0.16em] uppercase"
              >
                <span>Explore {selectedWonder.name}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </aside>
        </div>

        {/* Monument Coordinate Selector Rail */}
        <div
          role="group"
          aria-label="Focus map on a specific wonder"
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
        >
          {ALL_MONUMENTS.map((wonder) => {
            const isSelected = selectedWonder.id === wonder.id;
            return (
              <button
                key={wonder.id}
                type="button"
                onClick={() => handleFocusMonument(wonder)}
                aria-pressed={isSelected}
                className={`glass-panel flex cursor-pointer flex-col items-start rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  isSelected
                    ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/40 text-[#151412] dark:text-[#F5F2EB]'
                    : 'border-black/10 text-[#57534E] hover:border-[#D4AF37]/50 hover:text-[#151412] dark:border-white/10 dark:text-[#A1A1AA] dark:hover:text-[#F5F2EB]'
                }`}
              >
                <span className="flex w-full items-center justify-between text-xs">
                  <span>{wonder.flag}</span>
                  {wonder.isHonorary ? (
                    <Compass className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  ) : (
                    <MapPin
                      className="h-3.5 w-3.5"
                      style={{ color: isSelected ? '#D4AF37' : wonder.accentHex }}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="mt-2.5 w-full truncate text-xs font-medium">
                  {wonder.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
