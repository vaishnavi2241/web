import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapPin, ArrowUpRight, AlertTriangle } from 'lucide-react';
import type { Property } from '@/types';
import { formatIndianPrice } from '@/lib/utils';
import { gsap, MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from '@/lib/motion';

interface InteractiveMapProps {
  properties: Property[];
  selectedId?: string | null;
  onSelectProperty?: (property: Property) => void;
  heightClass?: string;
}

const OSM_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '&copy; OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'osm-tiles',
      type: 'raster',
      source: 'osm',
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

export function InteractiveMap({
  properties,
  selectedId,
  onSelectProperty,
  heightClass = 'h-[540px]',
}: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const [mapError, setMapError] = useState(false);
  const [activeProperty, setActiveProperty] = useState<Property | null>(
    properties.find((p) => p.id === selectedId) || properties[0] || null
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    try {
      const map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: OSM_STYLE,
        center: [78.9629, 20.5937], // India center
        zoom: 4.3,
        dragPan: true,
        touchZoomRotate: true,
      });

      map.addControl(new maplibregl.NavigationControl(), 'top-right');

      map.on('error', () => {
        // Only trigger fallback if style fails completely on initial load
      });

      mapRef.current = map;
    } catch {
      setMapError(true);
    }

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    properties.forEach((prop) => {
      const isSelected = prop.id === (selectedId || activeProperty?.id);
      const el = document.createElement('button');
      el.type = 'button';
      el.setAttribute('aria-label', `${prop.title} - ${formatIndianPrice(prop.price, prop.listingType)}`);
      el.className = `px-2.5 py-1 rounded-full text-xs font-bold shadow-md border transition-transform cursor-pointer ${
        isSelected
          ? 'bg-[#D7B98E] text-[#142B35] border-[#142B35] scale-110 z-10'
          : 'bg-[#142B35] text-white border-white/80 hover:scale-105'
      }`;
      el.textContent = formatIndianPrice(prop.price, prop.listingType);

      el.addEventListener('click', () => {
        setActiveProperty(prop);
        onSelectProperty?.(prop);
        if (!prefersReducedMotion()) {
          gsap.fromTo(
            el,
            { scale: 0.88 },
            { scale: 1.1, duration: MOTION_DURATION.feedback, ease: 'back.out(2)' }
          );
        }
        map.flyTo({ center: prop.coordinates, zoom: Math.max(map.getZoom(), 11), duration: 700 });
      });

      if (!prefersReducedMotion()) {
        gsap.fromTo(
          el,
          { opacity: 0, y: -6 },
          { opacity: 1, y: 0, duration: MOTION_DURATION.ui, ease: MOTION_EASE.main, clearProps: 'transform,opacity' }
        );
      }

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(prop.coordinates)
        .addTo(map);
      markersRef.current.push(marker);
    });
  }, [properties, selectedId, activeProperty?.id, onSelectProperty]);

  useEffect(() => {
    if (selectedId && mapRef.current) {
      const target = properties.find((p) => p.id === selectedId);
      if (target) {
        setActiveProperty(target);
        mapRef.current.flyTo({ center: target.coordinates, zoom: 11.5, duration: 700 });
      }
    }
  }, [selectedId, properties]);

  if (mapError) {
    return (
      <div className={`rounded-2xl border border-[#142B35]/15 bg-white p-6 flex flex-col justify-between ${heightClass}`}>
        <div className="flex items-start gap-3 rounded-xl bg-[#F7F6F2] p-4">
          <AlertTriangle className="h-5 w-5 text-[#D7B98E] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#142B35]">
              Interactive Map Fallback Mode
            </p>
            <p className="text-xs text-[#263B43]/75 mt-1">
              WebGL or map tiles could not be initialized in this browser environment. Browse properties by coordinates below.
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto">
          {properties.slice(0, 8).map((p) => (
            <Link
              key={p.id}
              to={`/property/${p.id}`}
              className="flex items-center justify-between rounded-xl border border-[#142B35]/10 p-3 hover:bg-[#F7F6F2]"
            >
              <div>
                <p className="text-sm font-semibold text-[#142B35]">{p.title}</p>
                <p className="text-xs text-[#263B43]/70">
                  {p.locality}, {p.city}
                </p>
              </div>
              <span className="text-xs font-bold text-[#142B35]">
                {formatIndianPrice(p.price, p.listingType)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-[#142B35]/12 bg-[#e8ecea] ${heightClass}`}>
      <div ref={mapContainerRef} className="h-full w-full" />

      {/* Selected Property Preview Card */}
      {activeProperty && (
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 z-20 rounded-2xl border border-[#142B35]/10 bg-white/95 p-3.5 shadow-xl backdrop-blur-md">
          <div className="flex gap-3">
            <img
              src={activeProperty.images[0]}
              alt={activeProperty.title}
              className="h-20 w-20 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#77968B]">
                {activeProperty.listingType} &bull; Demo
              </span>
              <h4 className="font-display text-sm font-semibold text-[#142B35] truncate">
                {activeProperty.title}
              </h4>
              <p className="flex items-center gap-1 text-[11px] text-[#263B43]/70 truncate">
                <MapPin className="h-3 w-3 text-[#D7B98E] shrink-0" />
                {activeProperty.locality}, {activeProperty.city}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-bold text-[#142B35]">
                  {formatIndianPrice(activeProperty.price, activeProperty.listingType)}
                </span>
                <Link
                  to={`/property/${activeProperty.id}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#142B35] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1e3d4b]"
                >
                  View <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
