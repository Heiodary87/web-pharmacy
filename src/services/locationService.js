import { GEOLOCATION_OPTIONS } from '../utils/constants'

// Get user's current location
export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        })
      },
      (error) => {
        let errorMessage = 'Unable to retrieve your location'
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location permission denied. Please enable location access.'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.'
            break
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.'
            break
          default:
            errorMessage = 'An unknown error occurred while getting location.'
        }
        
        reject(new Error(errorMessage))
      },
      GEOLOCATION_OPTIONS
    )
  })
}

// Watch user's location (for continuous tracking)
export const watchLocation = (onSuccess, onError) => {
  if (!navigator.geolocation) {
    onError(new Error('Geolocation is not supported by your browser'))
    return null
  }

  const watchId = navigator.geolocation.watchPosition(
    (position) => {
      onSuccess({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      })
    },
    (error) => {
      onError(error)
    },
    GEOLOCATION_OPTIONS
  )

  return watchId
}

// Stop watching location
export const clearLocationWatch = (watchId) => {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId)
  }
}

// Reverse geocode (get address from coordinates) - mock function
export const reverseGeocode = async (latitude, longitude) => {
  // In production, you'd use Google Maps Geocoding API or similar
  // For now, returning a mock address
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        address: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
        city: 'Nairobi',
        country: 'Kenya',
      })
    }, 500)
  })
}