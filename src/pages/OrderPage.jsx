import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getPharmacyById } from '../services/pharmacyService'
import { getDrugById } from '../services/drugService'
import { createOrder } from '../services/orderService'
import { MapPin, Phone, Clock, Truck, AlertCircle } from 'lucide-react'
import { formatCurrency } from '../utils/helpers'
import { DELIVERY_OPTIONS, THIRD_PARTY_DELIVERY_FEE } from '../utils/constants'
import OrderSummary from '../components/patient/OrderSummary'
import Loader from '../components/common/Loader'
import toast from 'react-hot-toast'

const OrderPage = () => {
  const { pharmacyId, drugId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [pharmacy, setPharmacy] = useState(null)
  const [drug, setDrug] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [deliveryOption, setDeliveryOption] = useState(null)
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || '')

  useEffect(() => {
    fetchOrderDetails()
  }, [pharmacyId, drugId])

  const fetchOrderDetails = async () => {
    try {
      setLoading(true)
      const [pharmacyData, drugData] = await Promise.all([
        getPharmacyById(pharmacyId),
        getDrugById(drugId),
      ])
      setPharmacy(pharmacyData)
      setDrug(drugData)
      
      // Set delivery option based on pharmacy
      setDeliveryOption(
        pharmacyData.offersDelivery
          ? DELIVERY_OPTIONS.PHARMACY
          : DELIVERY_OPTIONS.THIRD_PARTY
      )
    } catch (error) {
      console.error('Failed to fetch order details:', error)
      toast.error('Failed to load order details')
      navigate('/search')
    } finally {
      setLoading(false)
    }
  }

  const calculateCosts = () => {
    const drugCost = drug.price * quantity
    const deliveryCost =
      deliveryOption === DELIVERY_OPTIONS.PHARMACY ? 0 : THIRD_PARTY_DELIVERY_FEE
    const totalCost = drugCost + deliveryCost

    return { drugCost, deliveryCost, totalCost }
  }

  const handleSubmitOrder = async () => {
    if (!deliveryAddress.trim()) {
      toast.error('Please enter a delivery address')
      return
    }

    if (quantity < 1) {
      toast.error('Quantity must be at least 1')
      return
    }

    if (quantity > drug.quantity) {
      toast.error(`Only ${drug.quantity} units available`)
      return
    }

    try {
      setSubmitting(true)
      const costs = calculateCosts()

      const orderData = {
        pharmacy: pharmacyId,
        drug: drugId,
        quantity,
        deliveryAddress,
        deliveryOption,
        drugCost: costs.drugCost,
        deliveryCost: costs.deliveryCost,
        totalCost: costs.totalCost,
      }

      const result = await createOrder(orderData)
      toast.success('Order placed successfully!')
      navigate(`/order/success/${result._id}`)
    } catch (error) {
      console.error('Order error:', error)
      toast.error(error.response?.data?.message || 'Failed to place order')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" text="Loading order details..." />
      </div>
    )
  }

  const costs = calculateCosts()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Place Your Order</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pharmacy Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Pharmacy Information</h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">{pharmacy.pharmacyName}</p>
                    <p className="text-sm text-gray-600">{pharmacy.address}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <p className="text-sm text-gray-600">{pharmacy.phone}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    {pharmacy.openingTime} - {pharmacy.closingTime}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <Truck className="h-5 w-5 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    {pharmacy.offersDelivery ? 'Free delivery available' : 'Third-party delivery (Bolt/Uber)'}
                  </p>
                </div>
              </div>
            </div>

            {/* Drug Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Drug Details</h2>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-gray-900 text-lg">{drug.name}</p>
                  <p className="text-sm text-gray-600 mt-1">{drug.description}</p>
                </div>
                <div className="flex justify-between items-center pt-3 border-t">
                  <span className="text-gray-600">Price per unit:</span>
                  <span className="font-semibold text-lg text-gray-900">
                    {formatCurrency(drug.price)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Available stock:</span>
                  <span className="font-semibold text-gray-900">{drug.quantity} units</span>
                </div>
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quantity</h2>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold transition"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(drug.quantity, parseInt(e.target.value) || 1)))}
                  className="w-20 text-center border border-gray-300 rounded-lg py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  min="1"
                  max={drug.quantity}
                />
                <button
                  onClick={() => setQuantity(Math.min(drug.quantity, quantity + 1))}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold transition"
                  disabled={quantity >= drug.quantity}
                >
                  +
                </button>
                <span className="text-sm text-gray-600">Max: {drug.quantity} units</span>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Address</h2>
              <textarea
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                rows="3"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter your delivery address"
              />
            </div>

            {/* Third-party delivery notice */}
            {!pharmacy.offersDelivery && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">Third-party delivery</p>
                  <p>
                    This pharmacy doesn't offer delivery. We'll arrange delivery through Bolt/Uber
                    for an additional fee of {formatCurrency(THIRD_PARTY_DELIVERY_FEE)}.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary
              drugCost={costs.drugCost}
              deliveryCost={costs.deliveryCost}
              totalCost={costs.totalCost}
              onSubmit={handleSubmitOrder}
              submitting={submitting}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderPage