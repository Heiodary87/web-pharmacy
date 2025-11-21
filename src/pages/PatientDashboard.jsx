import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getPatientOrders } from '../services/orderService'
import { Search, Package, Clock, CheckCircle, XCircle, MapPin } from 'lucide-react'
import { formatCurrency, formatDateTime } from '../utils/helpers'
import { ORDER_STATUS } from '../utils/constants'
import Loader from '../components/common/Loader'
import toast from 'react-hot-toast'

const PatientDashboard = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, pending, completed

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const data = await getPatientOrders()
      setOrders(data)
    } catch (error) {
      console.error('Failed to fetch orders:', error)
      toast.error('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case ORDER_STATUS.PENDING:
        return 'bg-yellow-100 text-yellow-800'
      case ORDER_STATUS.CONFIRMED:
        return 'bg-blue-100 text-blue-800'
      case ORDER_STATUS.PREPARING:
        return 'bg-purple-100 text-purple-800'
      case ORDER_STATUS.OUT_FOR_DELIVERY:
        return 'bg-indigo-100 text-indigo-800'
      case ORDER_STATUS.DELIVERED:
        return 'bg-green-100 text-green-800'
      case ORDER_STATUS.CANCELLED:
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case ORDER_STATUS.DELIVERED:
        return <CheckCircle className="h-5 w-5" />
      case ORDER_STATUS.CANCELLED:
        return <XCircle className="h-5 w-5" />
      default:
        return <Clock className="h-5 w-5" />
    }
  }

  const filteredOrders = orders.filter((order) => {
    if (filter === 'all') return true
    if (filter === 'pending') {
      return [ORDER_STATUS.PENDING, ORDER_STATUS.CONFIRMED, ORDER_STATUS.PREPARING, ORDER_STATUS.OUT_FOR_DELIVERY].includes(order.status)
    }
    if (filter === 'completed') {
      return [ORDER_STATUS.DELIVERED, ORDER_STATUS.CANCELLED].includes(order.status)
    }
    return true
  })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" text="Loading your dashboard..." />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.fullName}!
          </h1>
          <p className="mt-2 text-gray-600">Find medications and track your orders</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/search"
            className="bg-primary-600 hover:bg-primary-700 text-white p-6 rounded-lg shadow-md transition group"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-lg group-hover:bg-white/30 transition">
                <Search className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Search for Drugs</h3>
                <p className="text-primary-100 mt-1">Find pharmacies with your medication</p>
              </div>
            </div>
          </Link>

          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-lg">
                <Package className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Total Orders</h3>
                <p className="text-3xl font-bold text-primary-600 mt-1">{orders.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">Your Orders</h2>
            
            {/* Filter Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'all'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'pending'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'completed'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Completed
              </button>
            </div>
          </div>

          {/* Orders List */}
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-600 mb-6">
                {filter === 'all'
                  ? "You haven't placed any orders yet"
                  : `No ${filter} orders at the moment`}
              </p>
              <Link
                to="/search"
                className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex flex-col lg:flex-row justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg">
                            {order.drug?.name || 'Drug'}
                          </h3>
                          <p className="text-sm text-gray-600 flex items-center mt-1">
                            <MapPin className="h-4 w-4 mr-1" />
                            {order.pharmacy?.pharmacyName || 'Pharmacy'}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status.replace('_', ' ')}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                        <p>
                          <span className="font-medium">Order ID:</span> #{order._id.slice(-8)}
                        </p>
                        <p>
                          <span className="font-medium">Quantity:</span> {order.quantity}
                        </p>
                        <p>
                          <span className="font-medium">Drug Cost:</span> {formatCurrency(order.drugCost)}
                        </p>
                        <p>
                          <span className="font-medium">Delivery:</span> {formatCurrency(order.deliveryCost)}
                        </p>
                      </div>
                    </div>

                    <div className="lg:ml-6 mt-4 lg:mt-0 lg:text-right">
                      <p className="text-2xl font-bold text-primary-600">
                        {formatCurrency(order.totalCost)}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {formatDateTime(order.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PatientDashboard