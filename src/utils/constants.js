// API Base URL
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Google Client ID
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

// User Roles
export const USER_ROLES = {
  PATIENT: 'patient',
  PHARMACY: 'pharmacy',
}

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
}

// Pharmacy Status
export const PHARMACY_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
}

// Delivery Options
export const DELIVERY_OPTIONS = {
  PHARMACY: 'pharmacy_delivery',
  THIRD_PARTY: 'third_party_delivery',
}

// Mock delivery fee (simulating Bolt/Uber)
export const THIRD_PARTY_DELIVERY_FEE = 500 // KES

// Maximum search radius in kilometers
export const MAX_SEARCH_RADIUS = 50

// Geolocation options
export const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0,
}

// Toast messages
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGOUT_SUCCESS: 'Logged out successfully',
  SIGNUP_SUCCESS: 'Account created successfully!',
  ORDER_SUCCESS: 'Order placed successfully!',
  UPDATE_SUCCESS: 'Updated successfully!',
  DELETE_SUCCESS: 'Deleted successfully!',
  ERROR: 'Something went wrong. Please try again.',
  LOCATION_ERROR: 'Unable to get your location. Please enable location services.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
}