// Haversine formula to calculate distance between two coordinates
// Returns distance in kilometers
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371 // Earth's radius in kilometers
  
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  
  return distance
}

// Convert degrees to radians
const toRad = (degrees) => {
  return degrees * (Math.PI / 180)
}

// Format distance for display
export const formatDistance = (distanceInKm) => {
  if (distanceInKm < 1) {
    return `${Math.round(distanceInKm * 1000)} m`
  }
  return `${distanceInKm.toFixed(1)} km`
}

// Sort pharmacies by distance from user location
export const sortByDistance = (pharmacies, userLat, userLon) => {
  return pharmacies
    .map(pharmacy => ({
      ...pharmacy,
      distance: calculateDistance(
        userLat,
        userLon,
        pharmacy.location.coordinates[1],
        pharmacy.location.coordinates[0]
      ),
    }))
    .sort((a, b) => a.distance - b.distance)
}

// Filter pharmacies within a certain radius
export const filterByRadius = (pharmacies, userLat, userLon, radiusInKm) => {
  return pharmacies.filter(pharmacy => {
    const distance = calculateDistance(
      userLat,
      userLon,
      pharmacy.location.coordinates[1],
      pharmacy.location.coordinates[0]
    )
    return distance <= radiusInKm
  })
}