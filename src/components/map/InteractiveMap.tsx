import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AlertTriangle } from 'lucide-react';
import type { Property } from '@/types';
import { formatIndianPrice } from '@/lib/utils';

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
  heightClass = 'h-[520px]',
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
        center: [78.9629, 20.5937],
        zoom: 4.3,
        dragPan: true,
        touchZoomRotate: true,
      });

      map.addControl(new maplibregl.NavigationControl(), 'top-right');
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
      el.className = `px-2.5 py-1 rounded-[4px] text-[13px] font-semibold border cursor-pointer ${
        isSelected
          ? 'bg-[#A8481F] text-white border-[#1C1C1C] z-10'
          : 'bg-[#1C1C1C] text-white border-white/80'
      }`;
      el.textContent = formatIndianPrice(prop.price, prop.listingType);

      el.addEventListener('click', () => {
        setActiveProperty(prop);
        onSelectProperty?.(prop);
        map.flyTo({ center: prop.coordinates, zoom: Math.max(map.getZoom(), 11), duration: 600 });
      });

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
        mapRef.current.flyTo({ center: target.coordinates, zoom: 11.5, duration: 600 });
      }
    }
  }, [selectedId, properties]);

  if (mapError) {
    return (
      <div className={`rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-4 flex flex-col justify-between ${heightClass}`}>
        <div className="flex items-start gap-3 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-3">
          <AlertTriangle className="h-5 w-5 text-[var(--pv-accent)] shrink-0 mt-0.5" />
          <div>
            <p className="text-[15px] font-semibold text-[var(--pv-text)]">Map unavailable</p>
            <p className="text-[13px] text-[var(--pv-muted)] mt-0.5">
              Select a property below to view details.
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto">
          {properties.slice(0, 8).map((p) => (
            <Link
              key={p.id}
              to={`/property/${p.id}`}
              className="flex items-center justify-between rounded-[4px] border border-[var(--pv-border)] p-3 hover:border-[var(--pv-text)]"
            >
              <div>
                <p className="text-[15px] font-medium text-[var(--pv-text)]">{p.title}</p>
                <p className="text-[13px] text-[var(--pv-muted)]">
                  {p.locality}, {p.city}
                </p>
              </div>
              <span className="text-[13px] font-semibold text-[var(--pv-text)]">
                {formatIndianPrice(p.price, p.listingType)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] ${heightClass}`}>
      <div ref={mapContainerRef} className="h-full w-full" />

      {activeProperty && (
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:w-80 z-20 rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-3 shadow-lg">
          <div className="flex gap-3">
            <img
              src={activeProperty.images[0]}
              alt={activeProperty.title}
              className="h-20 w-20 rounded-[4px] object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold text-[var(--pv-text)] truncate">
                {activeProperty.title}
              </p>
              <p className="text-[13px] text-[var(--pv-muted)] truncate">
                {activeProperty.locality}, {activeProperty.city}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[15px] font-semibold text-[var(--pv-text)]">
                  {formatIndianPrice(activeProperty.price, activeProperty.listingType)}
                </span>
                <Link
                  to={`/property/${activeProperty.id}`}
                  className="text-[13px] font-medium text-[var(--pv-accent)] hover:underline"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
