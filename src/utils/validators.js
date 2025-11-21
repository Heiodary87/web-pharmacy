// Validate patient signup data
export const validatePatientSignup = (data) => {
  const errors = {}

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters'
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!data.phone || !/^(\+254|0)[17]\d{8}$/.test(data.phone)) {
    errors.phone = 'Please enter a valid Kenyan phone number (e.g., 0712345678)'
  }

  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  if (!data.address || data.address.trim().length < 5) {
    errors.address = 'Please enter a valid address'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

// Validate pharmacy signup data
export const validatePharmacySignup = (data) => {
  const errors = {}

  if (!data.pharmacyName || data.pharmacyName.trim().length < 2) {
    errors.pharmacyName = 'Pharmacy name must be at least 2 characters'
  }

  if (!data.licenseNumber || data.licenseNumber.trim().length < 3) {
    errors.licenseNumber = 'Please enter a valid license number'
  }

  if (!data.ownerName || data.ownerName.trim().length < 2) {
    errors.ownerName = 'Owner name must be at least 2 characters'
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!data.phone || !/^(\+254|0)[17]\d{8}$/.test(data.phone)) {
    errors.phone = 'Please enter a valid Kenyan phone number'
  }

  if (!data.address || data.address.trim().length < 5) {
    errors.address = 'Please enter a valid address'
  }

  if (!data.openingTime) {
    errors.openingTime = 'Please select opening time'
  }

  if (!data.closingTime) {
    errors.closingTime = 'Please select closing time'
  }

  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

// Validate login data
export const validateLogin = (data) => {
  const errors = {}

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

// Validate drug data
export const validateDrugData = (data) => {
  const errors = {}

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Drug name must be at least 2 characters'
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters'
  }

  if (!data.price || data.price <= 0) {
    errors.price = 'Price must be greater than 0'
  }

  if (!data.quantity || data.quantity < 0) {
    errors.quantity = 'Quantity cannot be negative'
  }

  if (!data.category || data.category.trim().length < 2) {
    errors.category = 'Please select a category'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}