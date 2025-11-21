import api from './api'

// Patient signup
export const patientSignup = async (userData) => {
  const response = await api.post('/auth/signup/patient', userData)
  return response.data
}

// Pharmacy signup
export const pharmacySignup = async (pharmacyData) => {
  const response = await api.post('/auth/signup/pharmacy', pharmacyData)
  return response.data
}

// Login
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  return response.data
}

// Google OAuth login
export const googleLogin = async (tokenId) => {
  const response = await api.post('/auth/google', { tokenId })
  return response.data
}

// Get current user
export const getCurrentUser = async () => {
  const response = await api.get('/auth/me')
  return response.data
}

// Logout (client-side only, clear local storage)
export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

// Update user profile
export const updateProfile = async (userData) => {
  const response = await api.put('/auth/profile', userData)
  return response.data
}

// Change password
export const changePassword = async (passwordData) => {
  const response = await api.put('/auth/password', passwordData)
  return response.data
}