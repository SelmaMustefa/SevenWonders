import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { formatCoordinates } from '../utils/wondersLogic';

interface WonderMiniMapProps {
  coordinates: [number, number];
  name: string;
  region: string;
  accentHex: string;
  isDark: boolean;
}

const OSM_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

export function WonderMiniMap({
  coordinates,
  name,
  region,
  accentHex,
  isDark: _isDark,
}: WonderMiniMapProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapElRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [shouldMountMap, setShouldMountMap] = useState(false);

  useEffect(() => {
    const target = wrapperRef.current;
    if (!target || shouldMountMap) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldMountMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [shouldMountMap]);

  useEffect(() => {
    if (!shouldMountMap || !mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: coordinates,
      zoom: 12,
      minZoom: 4,
      maxZoom: 16,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    L.tileLayer(OSM_TILES, {
      maxZoom: 18,
    }).addTo(map);

    const pinIcon = L.divIcon({
      html: `
        <div class="relative flex items-center justify-center w-9 h-9">
          <span class="wonder-map-pin-ring absolute inset-0 rounded-full" style="border: 1.5px solid #D4AF37; background: rgba(212,175,55,0.22);"></span>
          <span class="relative block w-3.5 h-3.5 rounded-full border-2 border-[#070709]" style="background:${accentHex}; box-shadow: 0 0 14px ${accentHex};"></span>
        </div>
      `,
      className: 'wonder-mini-pin',
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    L.marker(coordinates, { icon: pinIcon, title: name }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldMountMap]);

  return (
    <div
      ref={wrapperRef}
      className="glass-panel overflow-hidden rounded-[24px] border border-black/10 dark:border-white/12"
    >
      <div
        ref={mapElRef}
        aria-label={`Zoomed cartographic map of ${name}`}
        className="h-72 w-full bg-[#ECE8DF] dark:bg-[#0A0B0E]"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/10 px-5 py-4 text-xs dark:border-white/10">
        <span className="text-[#57534E] dark:text-[#A8A49C]">{region}</span>
        <span className="font-mono text-[#151412] tabular-nums dark:text-[#F3D98B]">
          {formatCoordinates(coordinates[0], coordinates[1])}
        </span>
      </div>
    </div>
  );
}
