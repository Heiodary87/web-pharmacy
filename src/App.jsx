import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import PatientSignup from './pages/PatientSignup'
import PharmacySignup from './pages/PharmacySignup'
import PatientDashboard from './pages/PatientDashboard'
import PharmacyDashboard from './pages/PharmacyDashboard'
import DrugSearch from './pages/DrugSearch'
import OrderPage from './pages/OrderPage'
import OrderSuccess from './pages/OrderSuccess'

// Components
import ProtectedRoute from './components/common/ProtectedRoute'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route 
            path="/login" 
            element={user ? <Navigate to={user.role === 'pharmacy' ? '/pharmacy/dashboard' : '/patient/dashboard'} /> : <Login />} 
          />
          <Route 
            path="/signup/patient" 
            element={user ? <Navigate to="/patient/dashboard" /> : <PatientSignup />} 
          />
          <Route 
            path="/signup/pharmacy" 
            element={user ? <Navigate to="/pharmacy/dashboard" /> : <PharmacySignup />} 
          />

          {/* Patient Protected Routes */}
          <Route 
            path="/patient/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <PatientDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/search" 
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <DrugSearch />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/order/:pharmacyId/:drugId" 
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <OrderPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/order/success/:orderId" 
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <OrderSuccess />
              </ProtectedRoute>
            } 
          />

          {/* Pharmacy Protected Routes */}
          <Route 
            path="/pharmacy/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['pharmacy']}>
                <PharmacyDashboard />
              </ProtectedRoute>
            } 
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App