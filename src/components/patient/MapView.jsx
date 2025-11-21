import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const MapView = ({ center, pharmacies }) => {
  return (
    <div className="h-96 w-full rounded-lg overflow-hidden shadow-md">
      <MapContainer center={[center.latitude, center.longitude]} zoom={13} className="h-full w-full">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* User location marker */}
        <Marker position={[center.latitude, center.longitude]}>
          <Popup>Your Location</Popup>
        </Marker>

        {/* Pharmacy markers */}
        {pharmacies.map((pharmacy) => (
          <Marker
            key={pharmacy._id}
            position={[
              pharmacy.location.coordinates[1],
              pharmacy.location.coordinates[0],
            ]}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">{pharmacy.pharmacyName}</p>
                <p className="text-xs text-gray-600">{pharmacy.address}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default MapView