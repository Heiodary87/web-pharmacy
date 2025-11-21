import { GoogleLogin } from '@react-oauth/google'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { googleLogin } from '../../services/authService'
import { useAuth } from '../../hooks/useAuth'

const GoogleAuthButton = () => {
  const navigate = useNavigate()
  const { loginUser } = useAuth()

  const handleSuccess = async (credentialResponse) => {
    try {
      const result = await googleLogin(credentialResponse.credential)
      loginUser(result.user, result.token)
      
      toast.success('Login successful!')
      
      // Navigate based on user role
      if (result.user.role === 'pharmacy') {
        navigate('/pharmacy/dashboard')
      } else {
        navigate('/patient/dashboard')
      }
    } catch (error) {
      console.error('Google login error:', error)
      toast.error(error.response?.data?.message || 'Google login failed')
    }
  }

  const handleError = () => {
    toast.error('Google login failed. Please try again.')
  }

  return (
    <div className="w-full">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        useOneTap
        size="large"
        width="100%"
        text="continue_with"
        shape="rectangular"
      />
    </div>
  )
}

export default GoogleAuthButton