import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getOrderById } from '../services/orderService'
import { CheckCircle, Package, MapPin, Clock } from 'lucide-react'
import { formatCurrency, formatDateTime } from '../utils/helpers'
import Loader from '../components/common/Loader'

const OrderSuccess = () => {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrder()
  }, [orderId])

  const fetchOrder = async () => {
    try {
      setLoading(true)
      const data = await getOrderById(orderId)
      setOrder(data)
    } catch (error) {
      console.error('Failed to fetch order:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" text="Loading order details..." />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Order not found</p>
          <Link to="/patient/dashboard" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
            Go to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-600">Your order has been confirmed and is being processed</p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Details</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Order ID</p>
                <p className="font-medium text-gray-900">#{order._id.slice(-8)}</p>
              </div>
              <div>
                <p className="text-gray-600">Order Date</p>
                <p className="font-medium text-gray-900">{formatDateTime(order.createdAt)}</p>
              </div>
              <div>
                <p className="text-gray-600">Status</p>
                <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium capitalize">
                  {order.status}
                </span>
              </div>
            </div>
          </div>

          {/* Drug Information */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Package className="h-5 w-5 mr-2 text-primary-600" />
              Drug Information
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">{order.drug?.name}</span>
                <span className="font-medium">{formatCurrency(order.drug?.price)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Quantity</span>
                <span className="font-medium">{order.quantity} units</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatCurrency(order.drugCost)}</span>
              </div>
            </div>
          </div>

          {/* Pharmacy Information */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-primary-600" />
              Pharmacy Information
            </h3>
            <div className="space-y-2 text-sm">
              <p className="font-medium text-gray-900">{order.pharmacy?.pharmacyName}</p>
              <p className="text-gray-600">{order.pharmacy?.address}</p>
              <p className="text-gray-600">{order.pharmacy?.phone}</p>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-primary-600" />
              Delivery Information
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-gray-600 mb-1">Delivery Address:</p>
                <p className="font-medium text-gray-900">{order.deliveryAddress}</p>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-600">Delivery Method:</span>
                <span className="font-medium text-gray-900">
                  {order.deliveryOption === 'pharmacy_delivery'
                    ? 'Pharmacy Delivery'
                    : 'Third-party Delivery (Bolt/Uber)'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Delivery Fee:</span>
                <span className="font-medium text-gray-900">
                  {order.deliveryCost === 0 ? 'FREE' : formatCurrency(order.deliveryCost)}
                </span>
              </div>
            </div>
          </div>

          {/* Total Cost */}
          <div className="pt-4">
            <div className="flex justify-between items-center text-xl font-bold">
              <span className="text-gray-900">Total Amount:</span>
              <span className="text-primary-600">{formatCurrency(order.totalCost)}</span>
            </div>
          </div>
        </div>

        {/* What's Next Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-semibold text-blue-900 mb-3">What happens next?</h3>
          <ol className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="font-semibold mr-2">1.</span>
              <span>The pharmacy will confirm your order and prepare your medication</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">2.</span>
              <span>
                {order.deliveryOption === 'pharmacy_delivery'
                  ? 'Their delivery team will contact you for delivery'
                  : 'A Bolt/Uber driver will be assigned to deliver your order'}
              </span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">3.</span>
              <span>You'll receive your medication at your specified address</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">4.</span>
              <span>Track your order status from your dashboard</span>
            </li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/patient/dashboard"
            className="flex-1 bg-primary-600 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            View My Orders
          </Link>
          <Link
            to="/search"
            className="flex-1 bg-gray-200 text-gray-800 text-center px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccess