import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { mockProviders } from '../../data/mockProviders';
import { useLanguage } from '../../context/LanguageContext';

function markerIcon(category) {
  const color = category === 'healthcare' ? '#D65A24' : category === 'legal' ? '#B76B42' : category === 'psychological' ? '#6B3FA0' : '#A83A16';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="38" viewBox="0 0 30 38"><path d="M15 0C6.7 0 0 6.4 0 14.3 0 24 15 38 15 38s15-14 15-23.7C30 6.4 23.3 0 15 0z" fill="${color}"/><circle cx="15" cy="14" r="6" fill="#FFFDFC"/></svg>`;
  return L.divIcon({
    className: 'tila-marker',
    html: svg,
    iconSize: [30, 38],
    iconAnchor: [15, 38],
    popupAnchor: [0, -38],
  });
}

function FitBounds({ points }) {
  const map = useMap();
  useEffect(() => {
    if (!points.length) return;
    if (points.length === 1) {
      map.setView(points[0], 7);
    } else {
      map.fitBounds(L.latLngBounds(points), { padding: [40, 40] });
    }
  }, [map, points]);
  return null;
}

export default function ServiceMap({ providers = mockProviders, selectedId, onSelect, height = 'h-[420px]' }) {
  const { t } = useLanguage();
  const points = useMemo(() => providers.map((p) => [p.lat, p.lng]), [providers]);
  const icons = useMemo(() => {
    const map = {};
    providers.forEach((p) => {
      map[p.id] = markerIcon(p.categories[0]);
    });
    return map;
  }, [providers]);

  if (!providers.length) {
    return <div className={`flex items-center justify-center rounded-3xl border border-dashed border-line bg-ivory/50 text-sm text-ink/50 ${height}`}>{t('map.empty')}</div>;
  }

  return (
    <div className={`relative ${height} overflow-hidden rounded-3xl border border-line`}>
      <MapContainer center={[9.0, 38.7]} zoom={6} className="h-full w-full" scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds points={points} />
        {providers.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={icons[p.id]} eventHandlers={{ click: () => onSelect?.(p) }}>
            <Popup>
              <strong>{p.name}</strong>
              <br />
              {p.categories.map((c) => t(`cat.${c}`)).join(', ')}
              <br />
              {p.location} — <em>{t('map.demoListing')}</em>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      {selectedId && (
        <div className="sr-only">Selected: {providers.find((p) => p.id === selectedId)?.name}</div>
      )}
    </div>
  );
}
