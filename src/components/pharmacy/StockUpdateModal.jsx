import { useState } from 'react'
import { updateDrugStock } from '../../services/drugService'
import { X, Package, Plus, Minus } from 'lucide-react'
import toast from 'react-hot-toast'
import Loader from '../common/Loader'

const StockUpdateModal = ({ drug, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false)
  const [quantity, setQuantity] = useState(drug.quantity)
  const [action, setAction] = useState('set') // 'set', 'add', 'remove'

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (quantity < 0) {
      toast.error('Quantity cannot be negative')
      return
    }

    try {
      setLoading(true)
      await updateDrugStock(drug._id, quantity)
      toast.success('Stock updated successfully')
      onSuccess()
    } catch (error) {
      console.error('Failed to update stock:', error)
      toast.error(error.response?.data?.message || 'Failed to update stock')
    } finally {
      setLoading(false)
    }
  }

  const handleActionChange = (newAction) => {
    setAction(newAction)
    if (newAction === 'set') {
      setQuantity(drug.quantity)
    } else {
      setQuantity(0)
    }
  }

  const calculateNewStock = () => {
    if (action === 'set') return quantity
    if (action === 'add') return drug.quantity + quantity
    if (action === 'remove') return Math.max(0, drug.quantity - quantity)
    return drug.quantity
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Update Stock</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Drug Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="font-medium text-gray-900">{drug.name}</p>
            <p className="text-sm text-gray-600 mt-1">
              Current stock: <span className="font-semibold">{drug.quantity} units</span>
            </p>
          </div>

          {/* Action Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Update Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleActionChange('set')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  action === 'set'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Set
              </button>
              <button
                type="button"
                onClick={() => handleActionChange('add')}
                className={`px-4 py-2 rounded-lg font-medium transition flex items-center justify-center ${
                  action === 'add'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </button>
              <button
                type="button"
                onClick={() => handleActionChange('remove')}
                className={`px-4 py-2 rounded-lg font-medium transition flex items-center justify-center ${
                  action === 'remove'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Minus className="h-4 w-4 mr-1" />
                Remove
              </button>
            </div>
          </div>

          {/* Quantity Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {action === 'set' ? 'New Stock Level' : `Quantity to ${action}`}
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(0, parseInt(e.target.value) || 0))}
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter quantity"
            />
          </div>

          {/* Preview */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <span className="font-medium">New stock level:</span>{' '}
              <span className="text-lg font-bold">{calculateNewStock()} units</span>
            </p>
          </div>

          {/* Buttons */}
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-2 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? <Loader size="sm" /> : 'Update Stock'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StockUpdateModal
