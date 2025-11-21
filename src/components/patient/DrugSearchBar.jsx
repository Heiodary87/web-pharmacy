import { Search } from 'lucide-react'

const DrugSearchBar = ({ value, onChange, onSearch, loading }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) {
      onSearch(value)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search for drugs (e.g., Paracetamol, Aspirin)..."
          className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
          disabled={loading}
        />
        {loading && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
          </div>
        )}
      </div>
      <p className="text-sm text-gray-500 mt-2 ml-1">
        Start typing to search for medications available nearby
      </p>
    </form>
  )
}

export default DrugSearchBar