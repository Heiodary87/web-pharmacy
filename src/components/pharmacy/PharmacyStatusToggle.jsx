import { useState } from 'react'
import { updatePharmacyStatus } from '../../services/pharmacyService'
import { Power } from 'lucide-react'
import toast from 'react-hot-toast'

const PharmacyStatusToggle = ({ pharmacy, onStatusUpdate }) => {
  const [updating, setUpdating] = useState(false)

  const handleToggle = async () => {
    const newStatus = pharmacy.status === 'open' ? 'closed' : 'open'
    
    try {
      setUpdating(true)
      const updated = await updatePharmacyStatus(newStatus)
      onStatusUpdate(updated)
      toast.success(`Pharmacy is now ${newStatus}`)
    } catch (error) {
      console.error('Failed to update status:', error)
      toast.error('Failed to update status')
    } finally {
      setUpdating(false)
    }
  }

  const isOpen = pharmacy?.status === 'open'

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-lg ${isOpen ? 'bg-green-100' : 'bg-red-100'}`}>
            <Power className={`h-6 w-6 ${isOpen ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Pharmacy Status</h3>
            <p className="text-sm text-gray-600">
              Currently {isOpen ? 'accepting' : 'not accepting'} orders
            </p>
          </div>
        </div>
        
        <button
          onClick={handleToggle}
          disabled={updating}
          className={`px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50 ${
            isOpen
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          {updating ? 'Updating...' : isOpen ? 'Close' : 'Open'}
        </button>
      </div>
    </div>
  )
}

export default PharmacyStatusToggle