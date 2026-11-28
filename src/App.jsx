import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'

const INITIAL_DEMO_USER = {
  name: 'Demo User',
  email: 'demo@example.com',
  password: 'Password123!',
  createdAt: 'Nov 28, 2026',
}

export default function App() {
  const [activeTab, setActiveTab] = useState('login') // 'login' | 'signup'
  const [currentUser, setCurrentUser] = useState(null)
  const [registeredUsers, setRegisteredUsers] = useState([])
  const [notification, setNotification] = useState(null)

  // Load registered users and persisted session from localStorage
  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem('auth_users')
      if (storedUsers) {
        setRegisteredUsers(JSON.parse(storedUsers))
      } else {
        // Seed default demo user
        setRegisteredUsers([INITIAL_DEMO_USER])
        localStorage.setItem('auth_users', JSON.stringify([INITIAL_DEMO_USER]))
      }

      // Check for active session
      const savedSession = localStorage.getItem('auth_active_user')
      if (savedSession) {
        setCurrentUser(JSON.parse(savedSession))
      }
    } catch (e) {
      console.error('Error loading auth from localStorage:', e)
      setRegisteredUsers([INITIAL_DEMO_USER])
    }
  }, [])

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type })
    setTimeout(() => {
      setNotification(null)
    }, 4000)
  }

  // Handle successful login
  const handleLoginSuccess = (user, rememberMe) => {
    setCurrentUser(user)
    if (rememberMe) {
      localStorage.setItem('auth_active_user', JSON.stringify(user))
    }
    showNotification(`Welcome back, ${user.name}!`, 'success')
  }

  // Handle successful sign up
  const handleSignupSuccess = (newUser) => {
    const updatedUsers = [...registeredUsers, newUser]
    setRegisteredUsers(updatedUsers)
    localStorage.setItem('auth_users', JSON.stringify(updatedUsers))

    // Automatically switch to login tab with success alert
    setActiveTab('login')
    showNotification('Account created successfully! You can now sign in.', 'success')
  }

  // Handle logout
  const handleLogout = () => {
    setCurrentUser(null)
    localStorage.removeItem('auth_active_user')
    showNotification('You have been signed out.', 'success')
  }

  return (
    <div className="app-container">
      {/* Background glowing effects */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      {currentUser ? (
        <Dashboard user={currentUser} onLogout={handleLogout} />
      ) : (
        <div className="auth-wrapper">
          <div className="auth-card">
            {/* Brand / Logo */}
            <div className="auth-header">
              <div className="brand-badge">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h1>{activeTab === 'login' ? 'Welcome Back' : 'Create an Account'}</h1>
              <p>
                {activeTab === 'login'
                  ? 'Enter your credentials to access your account'
                  : 'Get started with your free account today'}
              </p>
            </div>

            {/* Notification alert */}
            {notification && (
              <div className={`alert-banner ${notification.type}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>{notification.msg}</span>
              </div>
            )}

            {/* Tab switch */}
            <div className="tab-switch">
              <button
                type="button"
                className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => setActiveTab('login')}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
                onClick={() => setActiveTab('signup')}
              >
                Sign Up
              </button>
            </div>

            {/* Active Form */}
            {activeTab === 'login' ? (
              <Login
                onLoginSuccess={handleLoginSuccess}
                switchToSignup={() => setActiveTab('signup')}
                registeredUsers={registeredUsers}
              />
            ) : (
              <Signup
                onSignupSuccess={handleSignupSuccess}
                switchToLogin={() => setActiveTab('login')}
                registeredUsers={registeredUsers}
              />
            )}
          </div>
        </div>
      )}

      <footer className="app-footer">
        React Authentication App • Vite & React 18
      </footer>
    </div>
  )
}
