import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const icon = (color) =>
  new L.Icon({
    iconUrl: `https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png`,
    shadowUrl: `https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
    className: color === 'blue' ? '' : 'hue-rotate'
  });

const pickupIcon = icon('green');
const dropIcon = icon('red');
const driverIcon = icon('blue');

function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick && onMapClick(e.latlng);
    }
  });
  return null;
}

export default function RideMap({ center = [28.6139, 77.209], pickup, drop, driverLocation, onMapClick, height = 320 }) {
  return (
    <div style={{ height }} className="rounded-xl overflow-hidden border border-ink/10">
      <MapContainer center={center} zoom={12} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {onMapClick && <ClickHandler onMapClick={onMapClick} />}
        {pickup && (
          <Marker position={[pickup.lat, pickup.lng]} icon={pickupIcon}>
            <Popup>Pickup</Popup>
          </Marker>
        )}
        {drop && (
          <Marker position={[drop.lat, drop.lng]} icon={dropIcon}>
            <Popup>Drop-off</Popup>
          </Marker>
        )}
        {driverLocation && (
          <Marker position={[driverLocation.latitude, driverLocation.longitude]} icon={driverIcon}>
            <Popup>Your driver</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
