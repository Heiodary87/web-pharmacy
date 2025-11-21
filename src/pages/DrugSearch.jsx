import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGeolocation } from '../hooks/useGeolocation'
import { useDebounce } from '../hooks/useDebounce'
import { getPharmaciesWithDrug } from '../services/pharmacyService'
import { Search, MapPin, AlertCircle } from 'lucide-react'
import { sortByDistance } from '../utils/distanceCalculator'
import DrugSearchBar from '../components/patient/DrugSearchBar'
import PharmacyCard from '../components/patient/PharmacyCard'
import LocationDetector from '../components/patient/LocationDetector'
import Loader from '../components/common/Loader'
import toast from 'react-hot-toast'

const DrugSearch = () => {
  const navigate = useNavigate()
  const { location, loading: locationLoading, error: locationError } = useGeolocation()
  const [searchTerm, setSearchTerm] = useState('')
  const [pharmacies, setPharmacies] = useState([])
  const [searching, setSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const debouncedSearch = useDebounce(searchTerm, 500)

  useEffect(() => {
    if (debouncedSearch && debouncedSearch.length >= 2 && location) {
      handleSearch(debouncedSearch)
    }
  }, [debouncedSearch, location])

  const handleSearch = async (term) => {
    if (!location) {
      toast.error('Please enable location services to search')
      return
    }

    try {
      setSearching(true)
      setHasSearched(true)
      
      const result = await getPharmaciesWithDrug(term, {
        latitude: location.latitude,
        longitude: location.longitude,
      })

      // Sort pharmacies by distance
      const sortedPharmacies = sortByDistance(
        result,
        location.latitude,
        location.longitude
      )

      setPharmacies(sortedPharmacies)
    } catch (error) {
      console.error('Search error:', error)
      toast.error('Failed to search. Please try again.')
    } finally {
      setSearching(false)
    }
  }

  const handleOrderClick = (pharmacy, drug) => {
    navigate(`/order/${pharmacy._id}/${drug._id}`)
  }

  if (locationLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader size="lg" text="Getting your location..." />
      </div>
    )
  }

  if (locationError) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-900 mb-2">Location Access Required</h3>
            <p className="text-red-700 mb-4">{locationError}</p>
            <p className="text-sm text-red-600">
              Please enable location services in your browser to search for nearby pharmacies.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Medication</h1>
          <p className="text-gray-600">Search for drugs and find nearby pharmacies</p>
        </div>

        {/* Location Detector */}
        <LocationDetector location={location} />

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-8">
          <DrugSearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            onSearch={handleSearch}
            loading={searching}
          />
        </div>

        {/* Search Results */}
        <div>
          {searching && (
            <div className="flex justify-center py-12">
              <Loader size="lg" text="Searching pharmacies..." />
            </div>
          )}

          {!searching && hasSearched && pharmacies.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Results Found</h3>
              <p className="text-gray-600 mb-4">
                We couldn't find any pharmacies with "{searchTerm}" in stock.
              </p>
              <p className="text-sm text-gray-500">
                Try searching with a different name or check back later.
              </p>
            </div>
          )}

          {!searching && !hasSearched && (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Search className="h-16 w-16 text-primary-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Your Search</h3>
              <p className="text-gray-600">
                Enter the name of the medication you're looking for above.
              </p>
            </div>
          )}

          {!searching && pharmacies.length > 0 && (
            <div>
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Found {pharmacies.length} {pharmacies.length === 1 ? 'pharmacy' : 'pharmacies'}
                </h2>
                <p className="text-sm text-gray-600 mt-1">Sorted by distance from your location</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pharmacies.map((pharmacy) => (
                  <PharmacyCard
                    key={pharmacy._id}
                    pharmacy={pharmacy}
                    onOrderClick={handleOrderClick}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DrugSearch