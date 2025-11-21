import { useState } from 'react'
import { deleteDrug } from '../../services/drugService'
import { Package, Edit, Trash2, AlertCircle } from 'lucide-react'
import { formatCurrency } from '../../utils/helpers'
import StockUpdateModal from './StockUpdateModal'
import toast from 'react-hot-toast'

const DrugInventoryTable = ({ drugs, onUpdate }) => {
  const [selectedDrug, setSelectedDrug] = useState(null)
  const [showStockModal, setShowStockModal] = useState(false)
  const [deleting, setDeleting] = useState(null)

  const handleDelete = async (drugId) => {
    if (!window.confirm('Are you sure you want to delete this drug?')) return

    try {
      setDeleting(drugId)
      await deleteDrug(drugId)
      toast.success('Drug deleted successfully')
      onUpdate()
    } catch (error) {
      console.error('Failed to delete drug:', error)
      toast.error('Failed to delete drug')
    } finally {
      setDeleting(null)
    }
  }

  const handleStockUpdate = (drug) => {
    setSelectedDrug(drug)
    setShowStockModal(true)
  }

  const handleStockUpdated = () => {
    setShowStockModal(false)
    setSelectedDrug(null)
    onUpdate()
  }

  if (drugs.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No drugs in inventory</h3>
        <p className="text-gray-600">Add your first drug to get started</p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Drug Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {drugs.map((drug) => (
              <tr key={drug._id} className="hover:bg-gray-50">
                <td className="px-4 py-4">
                  <div>
                    <p className="font-medium text-gray-900">{drug.name}</p>
                    <p className="text-sm text-gray-500 line-clamp-1">{drug.description}</p>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">{drug.category}</td>
                <td className="px-4 py-4 text-sm font-medium text-gray-900">
                  {formatCurrency(drug.price)}
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      drug.quantity === 0
                        ? 'bg-red-100 text-red-800'
                        : drug.quantity < 10
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {drug.quantity} units
                  </span>
                </td>
                <td className="px-4 py-4">
                  {drug.quantity === 0 ? (
                    <span className="inline-flex items-center text-sm text-red-600">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      Out of stock
                    </span>
                  ) : drug.quantity < 10 ? (
                    <span className="inline-flex items-center text-sm text-yellow-600">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      Low stock
                    </span>
                  ) : (
                    <span className="text-sm text-green-600">In stock</span>
                  )}
                </td>
                <td className="px-4 py-4 text-right space-x-2">
                  <button
                    onClick={() => handleStockUpdate(drug)}
                    className="inline-flex items-center px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm font-medium transition"
                  >
                    <Edit className="h-3.5 w-3.5 mr-1" />
                    Update Stock
                  </button>
                  <button
                    onClick={() => handleDelete(drug._id)}
                    disabled={deleting === drug._id}
                    className="inline-flex items-center px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm font-medium transition disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5 mr-1" />
                    {deleting === drug._id ? 'Deleting...' : 'Delete'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showStockModal && selectedDrug && (
        <StockUpdateModal
          drug={selectedDrug}
          onClose={() => {
            setShowStockModal(false)
            setSelectedDrug(null)
          }}
          onSuccess={handleStockUpdated}
        />
      )}
    </>
  )
}

export default DrugInventoryTable