import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiMail, FiArrowRight, FiArrowLeft } from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import logo from '../../assets/logo.png'
import '../styles/App.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const navigate = useNavigate()

  const handleGoogleSignIn = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      alert('Google Sign-In would redirect here')
    }, 1000)
  }

  const handleEmailVerification = (e) => {
    e.preventDefault()
    if (!email) return
    
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setEmailSent(true)
    }, 1000)
  }

  return (
    <div className="login-page">
      <div className="login-glow login-glow-1" aria-hidden="true" />
      <div className="login-glow login-glow-2" aria-hidden="true" />
      
      <div className="login-container">
        <button className="back-button" onClick={() => navigate('/')} aria-label="Go back">
          <FiArrowLeft />
          <span>Back</span>
        </button>
        
        <div className="login-header">
          <div className="login-logo">
            <img src={logo} alt="Meetular logo" className="login-logo-image" />
          </div>
          <h1 className="login-title">Welcome to Meetular</h1>
          <p className="login-subtitle">Choose how you would like to sign in</p>
        </div>

        <div className="login-form">
          <button 
            className="google-signin-btn" 
            onClick={handleGoogleSignIn}
            disabled={isLoading}
          >
            <FcGoogle size={20} />
            <span>Continue with Google</span>
          </button>

          <div className="divider">
            <span>OR CONTINUE WITH YOUR EMAIL</span>
          </div>

          <form onSubmit={handleEmailVerification} className="email-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <div className="input-wrapper">
                <FiMail className="input-icon" />
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="email-input"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="verification-btn"
              disabled={isLoading || !email}
            >
              <span>{emailSent ? 'Code Sent!' : 'Send verification code'}</span>
              {!emailSent && <FiArrowRight />}
            </button>
          </form>

          {emailSent && (
            <div className="success-message">
              <p>We've sent a verification code to <strong>{email}</strong></p>
              <p>Please check your inbox and click the link to continue.</p>
            </div>
          )}
        </div>

        <div className="login-footer">
          <p>Don't have an account? <button onClick={() => navigate('/signup')} className="signup-link">Sign up</button></p>
        </div>
      </div>
    </div>
  )
}