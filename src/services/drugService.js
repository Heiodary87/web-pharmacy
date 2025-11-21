import api from './api'

// Add drug to pharmacy inventory
export const addDrug = async (drugData) => {
  const response = await api.post('/drugs', drugData)
  return response.data
}

// Get all drugs in pharmacy inventory
export const getPharmacyDrugs = async () => {
  const response = await api.get('/drugs/pharmacy')
  return response.data
}

// Get drug by ID
export const getDrugById = async (drugId) => {
  const response = await api.get(`/drugs/${drugId}`)
  return response.data
}

// Update drug
export const updateDrug = async (drugId, drugData) => {
  const response = await api.put(`/drugs/${drugId}`, drugData)
  return response.data
}

// Delete drug
export const deleteDrug = async (drugId) => {
  const response = await api.delete(`/drugs/${drugId}`)
  return response.data
}

// Update drug stock
export const updateDrugStock = async (drugId, quantity) => {
  const response = await api.put(`/drugs/${drugId}/stock`, { quantity })
  return response.data
}

// Mark drug as out of stock
export const markOutOfStock = async (drugId) => {
  const response = await api.put(`/drugs/${drugId}/out-of-stock`)
  return response.data
}

// Search drugs globally
export const searchDrugs = async (searchTerm) => {
  const response = await api.get('/drugs/search', {
    params: { q: searchTerm },
  })
  return response.data
}