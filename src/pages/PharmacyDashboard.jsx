import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getPharmacyProfile } from '../services/pharmacyService'
import { getPharmacyDrugs } from '../services/drugService'
import { getPharmacyOrders } from '../services/orderService'
import { Package, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react'
import { formatCurrency } from '../utils/helpers'
import Loader from '../components/common/Loader'
import PharmacyStatusToggle from '../components/pharmacy/PharmacyStatusToggle'
import LocationShareButton from '../components/pharmacy/LocationShareButton'
import DrugInventoryTable from '../components/pharmacy/DrugInventoryTable'
import AddDrugModal from '../components/pharmacy/AddDrugModal'
import toast from 'react-hot-toast'

const PharmacyDashboard = () => {
  const { user } = useAuth()
  const [pharmacy, setPharmacy] = useState(null)
  const [drugs, setDrugs] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddDrugModal, setShowAddDrugModal] = useState(false)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [pharmacyData, drugsData, ordersData] = await Promise.all([
        getPharmacyProfile(),
        getPharmacyDrugs(),
        getPharmacyOrders(),
      ])
      setPharmacy(pharmacyData)
      setDrugs(drugsData)
      setOrders(ordersData)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const handleDrugAdded = () => {
    fetchDashboardData()
    setShowAddDrugModal(false)
  }

  const calculateStats = () => {
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalCost, 0)
    const pendingOrders = orders.filter(o => o.status === 'pending').length
    const completedOrders = orders.filter(o => o.status === 'delivered').length

    return {
      totalRevenue,
      totalOrders: orders.length,
      pendingOrders,
      completedOrders,
      totalDrugs: drugs.length,
      inStock: drugs.filter(d => d.quantity > 0).length,
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" text="Loading your dashboard..." />
      </div>
    )
  }

  const stats = calculateStats()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {pharmacy?.pharmacyName || 'Pharmacy Dashboard'}
          </h1>
          <p className="mt-2 text-gray-600">Manage your inventory and orders</p>
        </div>

        {/* Pharmacy Status & Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <PharmacyStatusToggle 
            pharmacy={pharmacy}
            onStatusUpdate={(updatedPharmacy) => setPharmacy(updatedPharmacy)}
          />
          <LocationShareButton 
            pharmacy={pharmacy}
            onLocationUpdate={(updatedPharmacy) => setPharmacy(updatedPharmacy)}
          />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {formatCurrency(stats.totalRevenue)}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalOrders}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Orders</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.pendingOrders}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Drugs in Stock</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stats.inStock} / {stats.totalDrugs}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Inventory Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Drug Inventory</h2>
            <button
              onClick={() => setShowAddDrugModal(true)}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              Add New Drug
            </button>
          </div>

          <DrugInventoryTable 
            drugs={drugs} 
            onUpdate={fetchDashboardData}
          />
        </div>

        {/* Add Drug Modal */}
        {showAddDrugModal && (
          <AddDrugModal
            onClose={() => setShowAddDrugModal(false)}
            onSuccess={handleDrugAdded}
          />
        )}
      </div>
    </div>
  )
}

export default PharmacyDashboard