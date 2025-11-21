import api from './api'

// Get pharmacy profile
export const getPharmacyProfile = async () => {
  const response = await api.get('/pharmacy/profile')
  return response.data
}

// Update pharmacy profile
export const updatePharmacyProfile = async (profileData) => {
  const response = await api.put('/pharmacy/profile', profileData)
  return response.data
}

// Update pharmacy status (open/closed)
export const updatePharmacyStatus = async (status) => {
  const response = await api.put('/pharmacy/status', { status })
  return response.data
}

// Update pharmacy location
export const updatePharmacyLocation = async (latitude, longitude) => {
  const response = await api.put('/pharmacy/location', {
    latitude,
    longitude,
  })
  return response.data
}

// Get all pharmacies (for patients searching)
export const getAllPharmacies = async (params) => {
  const response = await api.get('/pharmacy/all', { params })
  return response.data
}

// Get pharmacy by ID
export const getPharmacyById = async (pharmacyId) => {
  const response = await api.get(`/pharmacy/${pharmacyId}`)
  return response.data
}

// Get pharmacies with specific drug
export const getPharmaciesWithDrug = async (drugName, userLocation) => {
  const response = await api.post('/pharmacy/search-drug', {
    drugName,
    userLocation,
  })
  return response.data
}