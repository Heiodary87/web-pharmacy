import { useState } from 'react'
import { updatePharmacyLocation } from '../../services/pharmacyService'
import { getCurrentLocation } from '../../services/locationService'
import { MapPin, Navigation } from 'lucide-react'
import toast from 'react-hot-toast'

const LocationShareButton = ({ pharmacy, onLocationUpdate }) => {
  const [sharing, setSharing] = useState(false)
  const [locationShared, setLocationShared] = useState(false)

  const handleShareLocation = async () => {
    try {
      setSharing(true)
      const location = await getCurrentLocation()
      
      const updated = await updatePharmacyLocation(location.latitude, location.longitude)
      onLocationUpdate(updated)
      setLocationShared(true)
      toast.success('Location updated successfully')
    } catch (error) {
      console.error('Failed to share location:', error)
      toast.error(error.message || 'Failed to share location')
    } finally {
      setSharing(false)
    }
  }

  const hasLocation = pharmacy?.location?.coordinates?.length === 2

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-lg ${hasLocation ? 'bg-blue-100' : 'bg-gray-100'}`}>
            <MapPin className={`h-6 w-6 ${hasLocation ? 'text-blue-600' : 'text-gray-400'}`} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Live Location</h3>
            <p className="text-sm text-gray-600">
              {hasLocation
                ? `Lat: ${pharmacy.location.coordinates[1].toFixed(4)}, Lon: ${pharmacy.location.coordinates[0].toFixed(4)}`
                : 'Location not shared'}
            </p>
          </div>
        </div>
        
        <button
          onClick={handleShareLocation}
          disabled={sharing}
          className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition disabled:opacity-50 flex items-center space-x-2"
        >
          <Navigation className="h-4 w-4" />
          <span>{sharing ? 'Updating...' : hasLocation ? 'Update' : 'Share'}</span>
        </button>
      </div>
    </div>
  )
}

export default LocationShareButton