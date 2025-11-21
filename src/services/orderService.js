import api from './api'

// Create new order
export const createOrder = async (orderData) => {
  const response = await api.post('/orders', orderData)
  return response.data
}

// Get patient orders
export const getPatientOrders = async () => {
  const response = await api.get('/orders/patient')
  return response.data
}

// Get pharmacy orders
export const getPharmacyOrders = async () => {
  const response = await api.get('/orders/pharmacy')
  return response.data
}

// Get order by ID
export const getOrderById = async (orderId) => {
  const response = await api.get(`/orders/${orderId}`)
  return response.data
}

// Update order status (pharmacy only)
export const updateOrderStatus = async (orderId, status) => {
  const response = await api.put(`/orders/${orderId}/status`, { status })
  return response.data
}

// Cancel order
export const cancelOrder = async (orderId) => {
  const response = await api.put(`/orders/${orderId}/cancel`)
  return response.data
}

// Simulate third-party delivery request
export const requestThirdPartyDelivery = async (orderData) => {
  // Mock function - simulates calling Bolt/Uber API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        deliveryId: `BOLT-${Date.now()}`,
        estimatedTime: '20-30 minutes',
        deliveryFee: 500,
        driverName: 'John Doe',
        driverPhone: '+254712345678',
      })
    }, 1000)
  })
}