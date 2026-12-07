import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { store } from "../../data/store";

// Corrige el ícono del marcador (problema conocido de Leaflet con Vite)
const icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function LocationMap() {
  const main = store.branches[0];

  return (
    <div className="map-wrap">
      <MapContainer
        center={[main.lat, main.lng]}
        zoom={17}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {store.branches.map((b) => (
          <Marker key={b.id} position={[b.lat, b.lng]} icon={icon}>
            <Popup>
              <strong>{b.name}</strong>
              <br />
              {b.address}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}