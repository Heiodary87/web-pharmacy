import { MapPin, Navigation } from 'lucide-react'

const LocationDetector = ({ location }) => {
  if (!location) return null

  return (
    <div className="max-w-3xl mx-auto mb-6">
      <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-primary-100 p-2 rounded-lg">
            <MapPin className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Your Location Detected</p>
            <p className="text-xs text-gray-600">
              Lat: {location.latitude.toFixed(4)}, Lon: {location.longitude.toFixed(4)}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-sm text-green-600">
          <Navigation className="h-4 w-4" />
          <span>Active</span>
        </div>
      </div>
    </div>
  )
}

export default LocationDetector