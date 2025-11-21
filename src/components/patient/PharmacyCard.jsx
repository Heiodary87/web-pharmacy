import { MapPin, Clock, Truck, Package } from 'lucide-react'
import { formatDistance } from '../../utils/distanceCalculator'
import { formatCurrency } from '../../utils/helpers'

const PharmacyCard = ({ pharmacy, onOrderClick }) => {
  const drug = pharmacy.availableDrug || {}

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      {/* Header */}
      <div className="bg-primary-600 text-white p-4">
        <h3 className="font-semibold text-lg mb-1">{pharmacy.pharmacyName}</h3>
        <div className="flex items-center text-sm text-primary-100">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{formatDistance(pharmacy.distance)} away</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-3">
        {/* Address */}
        <div className="text-sm text-gray-600">
          <p>{pharmacy.address}</p>
        </div>

        {/* Operating Hours */}
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="h-4 w-4 mr-2 text-gray-400" />
          <span>
            {pharmacy.openingTime} - {pharmacy.closingTime}
          </span>
        </div>

        {/* Delivery Option */}
        <div className="flex items-center text-sm">
          <Truck className="h-4 w-4 mr-2 text-gray-400" />
          <span className={pharmacy.offersDelivery ? 'text-green-600' : 'text-gray-600'}>
            {pharmacy.offersDelivery ? 'Free delivery' : 'Third-party delivery'}
          </span>
        </div>

        {/* Status */}
        <div>
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              pharmacy.status === 'open'
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {pharmacy.status === 'open' ? 'Open Now' : 'Closed'}
          </span>
        </div>

        {/* Drug Info */}
        {drug && (
          <div className="pt-3 border-t border-gray-200">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="font-medium text-gray-900">{drug.name}</p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{drug.description}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-sm text-gray-600">
                <Package className="h-4 w-4 mr-1" />
                <span>{drug.quantity} in stock</span>
              </div>
              <p className="text-lg font-bold text-primary-600">{formatCurrency(drug.price)}</p>
            </div>
          </div>
        )}

        {/* Order Button */}
        <button
          onClick={() => onOrderClick(pharmacy, drug)}
          disabled={pharmacy.status !== 'open'}
          className={`w-full py-2 rounded-lg font-semibold transition ${
            pharmacy.status === 'open'
              ? 'bg-primary-600 text-white hover:bg-primary-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {pharmacy.status === 'open' ? 'Order Now' : 'Currently Closed'}
        </button>
      </div>
    </div>
  )
}

export default PharmacyCard