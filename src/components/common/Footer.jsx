import { Link } from 'react-router-dom'
import { Pill, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Pill className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-white">PharmFinder</span>
            </div>
            <p className="text-sm text-gray-400">
              Find open pharmacies nearby and order drugs during emergencies, anytime, anywhere.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-primary-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-primary-500 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-sm hover:text-primary-500 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup/patient" className="text-sm hover:text-primary-500 transition">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* For Pharmacies */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Pharmacies</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/signup/pharmacy" className="text-sm hover:text-primary-500 transition">
                  Register Your Pharmacy
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-sm hover:text-primary-500 transition">
                  Pharmacy Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4 text-primary-500" />
                <span>support@pharmfinder.ke</span>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-primary-500" />
                <span>+254 712 345 678</span>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-primary-500" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} PharmFinder. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer