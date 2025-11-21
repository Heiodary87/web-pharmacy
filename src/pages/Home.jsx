import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Search, MapPin, Truck, Clock, Shield, Users } from 'lucide-react'

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Open Pharmacies Near You
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Emergency drug delivery anytime, anywhere in Kenya
            </p>
            {!user && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/signup/patient"
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  Get Started as Patient
                </Link>
                <Link
                  to="/signup/pharmacy"
                  className="bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-800 border-2 border-white transition"
                >
                  Register Your Pharmacy
                </Link>
              </div>
            )}
            {user && (
              <Link
                to={user.role === 'pharmacy' ? '/pharmacy/dashboard' : '/search'}
                className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                {user.role === 'pharmacy' ? 'Go to Dashboard' : 'Search for Drugs'}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Get the medication you need in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Search for Drugs</h3>
              <p className="text-gray-600">
                Enter the medication you need and we'll find pharmacies that have it in stock
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Find Nearby Pharmacies</h3>
              <p className="text-gray-600">
                See open pharmacies sorted by distance from your current location
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get It Delivered</h3>
              <p className="text-gray-600">
                Place your order and get it delivered to your doorstep quickly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose PharmFinder?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Clock className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">24/7 Availability</h3>
              <p className="text-gray-600">
                Find open pharmacies anytime, even during emergencies and late at night
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <MapPin className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Real-Time Location</h3>
              <p className="text-gray-600">
                GPS-powered search shows you the nearest available pharmacies
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <Shield className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Verified Pharmacies</h3>
              <p className="text-gray-600">
                All pharmacies are licensed and verified for your safety
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <Truck className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your medication delivered quickly through pharmacy or third-party delivery
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <Users className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Easy to Use</h3>
              <p className="text-gray-600">
                Simple, intuitive interface for both patients and pharmacies
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <Search className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Stock Availability</h3>
              <p className="text-gray-600">
                See real-time stock information before placing your order
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of Kenyans who trust PharmFinder for their medication needs
          </p>
          {!user && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup/patient"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Sign Up Now
              </Link>
              <Link
                to="/about"
                className="bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-800 border-2 border-white transition"
              >
                Learn More
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home