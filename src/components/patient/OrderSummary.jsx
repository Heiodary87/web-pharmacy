import { formatCurrency } from '../../utils/helpers'
import Loader from '../common/Loader'

const OrderSummary = ({ drugCost, deliveryCost, totalCost, onSubmit, submitting }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Drug Cost:</span>
          <span className="font-medium text-gray-900">{formatCurrency(drugCost)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Delivery Fee:</span>
          <span className="font-medium text-gray-900">
            {deliveryCost === 0 ? 'FREE' : formatCurrency(deliveryCost)}
          </span>
        </div>
        <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold">
          <span className="text-gray-900">Total:</span>
          <span className="text-primary-600">{formatCurrency(totalCost)}</span>
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={submitting}
        className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {submitting ? <Loader size="sm" /> : 'Place Order'}
      </button>

      <p className="text-xs text-gray-500 mt-4 text-center">
        By placing this order, you agree to our terms and conditions
      </p>
    </div>
  )
}

export default OrderSummary