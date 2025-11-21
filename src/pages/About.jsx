import { Target, Eye, Heart, Users, MapPin, Shield } from 'lucide-react'

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About PharmFinder</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Connecting patients with open pharmacies during emergencies across Kenya
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Target className="h-10 w-10 text-primary-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To ensure that no one in Kenya struggles to find medication during emergencies by
                providing a reliable platform that connects patients with open pharmacies in
                real-time, enabling quick access to essential drugs when they need them most.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Eye className="h-10 w-10 text-primary-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To become the leading healthcare accessibility platform in East Africa, where
                finding and accessing medication is as easy as ordering food, ensuring that
                healthcare is available to everyone, everywhere, at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">The Problem We Solve</h2>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="mb-4">
              Medical emergencies don't follow business hours. When someone needs urgent medication
              at night or during weekends, finding an open pharmacy becomes a desperate search.
              Traditional methods involve calling multiple pharmacies, driving around hoping to find
              one open, or worse, going without essential medication.
            </p>
            <p className="mb-4">
              This challenge is particularly acute in urban areas where pharmacies may be nearby but
              their operating status is unknown, and in suburban areas where the nearest open
              pharmacy might be kilometers away.
            </p>
            <p>
              PharmFinder solves this by providing real-time information about pharmacy availability,
              stock levels, and delivery options, all in one convenient platform.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Patient First</h3>
              <p className="text-gray-600">
                Every decision we make prioritizes patient health, safety, and convenience
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Shield className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Trust & Safety</h3>
              <p className="text-gray-600">
                We verify all pharmacies and ensure secure transactions for peace of mind
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community Impact</h3>
              <p className="text-gray-600">
                Building a healthier Kenya by making healthcare accessible to all
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Started */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3 xl font-bold text-gray-900 mb-6 text-center">How It Started</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <p className="text-gray-600 leading-relaxed mb-4">
              PharmFinder was born out of a personal experience. Our founder's grandmother needed
              urgent medication late at night, and what should have been a simple task turned into
              hours of searching for an open pharmacy. That night highlighted a critical gap in
              Kenya's healthcare system.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We realized that in an era where you can order food, request a ride, or find any
              service at the tap of a button, finding open pharmacies and getting medication
              delivered shouldn't be this difficult.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Since launching in 2024, we've connected thousands of patients with pharmacies across
              Nairobi and continue to expand our network to serve all of Kenya.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-100">Registered Pharmacies</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-primary-100">Happy Patients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-primary-100">Orders Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-primary-100">Service Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Team</h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            We're a passionate team of healthcare professionals, software engineers, and
            logistics experts committed to making healthcare accessible to everyone in Kenya.
          </p>
          <div className="text-center">
            <p className="text-gray-500 italic">
              Meet our team members coming soon...
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600 mb-8">
            Have questions? Want to partner with us? We'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
             <a href="mailto:support@pharmfinder.ke"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition">Contact Us</a>
            
            
              <a href="/signup/pharmacy"
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">Register Your Pharmacy</a>
            
              
            
          </div>
        </div>
      </section>
    </div>
  )
}

export default About