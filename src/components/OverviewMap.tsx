import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { SahabeEntry, TombStatus } from '../types/sahabe';

interface OverviewMapProps {
  items: SahabeEntry[];
  onSelect: (id: string) => void;
  visitedIds: string[];
  showRoute?: boolean;
}

const STATUS_COLORS: Record<TombStatus, string> = {
  kabir: '#0f5c45',
  makam: '#8a6116',
  rivayet: '#57534e',
};

export function OverviewMap({
  items,
  onSelect,
  visitedIds,
  showRoute = false,
}: OverviewMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [41.025, 28.952],
      zoom: 13,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap katkıda bulunanlar',
      maxZoom: 19,
    }).addTo(map);

    const layer = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerRef.current = layer;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    const bounds: [number, number][] = [];

    if (showRoute && items.length > 1) {
      const routePoints: [number, number][] = items.map((item) => [
        item.tombLocation.lat,
        item.tombLocation.lng,
      ]);
      L.polyline(routePoints, {
        color: '#0f5c45',
        weight: 2.2,
        dashArray: '5, 6',
        opacity: 0.78,
      }).addTo(layer);
    }

    items.forEach((item) => {
      const { lat, lng, neighborhood } = item.tombLocation;
      bounds.push([lat, lng]);
      const isVisited = visitedIds.includes(item.id);

      const marker = L.circleMarker([lat, lng], {
        radius: item.status === 'kabir' ? 8 : 7,
        fillColor: STATUS_COLORS[item.status],
        color: isVisited ? '#16a34a' : '#fbfaf7',
        weight: isVisited ? 3 : 2,
        opacity: 1,
        fillOpacity: 0.92,
      });

      const popupEl = document.createElement('div');
      popupEl.style.minWidth = '185px';
      popupEl.style.fontFamily = 'inherit';

      const titleEl = document.createElement('strong');
      titleEl.textContent = item.shortName;
      titleEl.style.display = 'block';
      titleEl.style.marginBottom = '3px';

      const metaEl = document.createElement('div');
      metaEl.textContent = `${item.district}, ${neighborhood} (${item.statusLabel})`;
      metaEl.style.fontSize = '12px';
      metaEl.style.opacity = '0.82';
      metaEl.style.marginBottom = '8px';

      const link = document.createElement('a');
      link.href = `#${item.id}`;
      link.textContent = 'Kayıt sayfasını aç';
      link.style.display = 'inline-block';
      link.style.color = '#0f5c45';
      link.style.fontSize = '13px';
      link.style.fontWeight = '600';
      link.style.textDecoration = 'underline';
      link.onclick = (e) => {
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          e.preventDefault();
          onSelect(item.id);
        }
      };

      popupEl.appendChild(titleEl);
      popupEl.appendChild(metaEl);
      popupEl.appendChild(link);

      marker.bindPopup(popupEl);
      marker.addTo(layer);
    });

    if (bounds.length > 0) {
      map.fitBounds(L.latLngBounds(bounds), { padding: [36, 36], maxZoom: 15 });
    }
  }, [items, onSelect, visitedIds, showRoute]);

  return (
    <figure className="map-figure">
      <div className="map-frame">
        <div
          ref={containerRef}
          className="leaflet-wrapper"
          aria-label="İstanbul sahabe kabir ve makamları haritası"
        />
      </div>
      <figcaption className="map-caption">
        <span>
          Haritada <strong className="tabular">{items.length}</strong> konum işaretli
          {showRoute ? ', kesikli çizgi ziyaret sırasını gösterir.' : '.'}
        </span>
        <div className="map-legend">
          <span className="legend-item">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <circle cx="6" cy="6" r="5" fill={STATUS_COLORS.kabir} />
            </svg>
            Sahih Kabir
          </span>
          <span className="legend-item">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <polygon points="6,1 11,6 6,11 1,6" fill={STATUS_COLORS.makam} />
            </svg>
            Makam
          </span>
          <span className="legend-item">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <rect x="1.5" y="1.5" width="9" height="9" fill={STATUS_COLORS.rivayet} />
            </svg>
            Tarihsel Rivayet
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
