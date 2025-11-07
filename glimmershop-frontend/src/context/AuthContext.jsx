import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('glimmershop_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on app start
    if (token) {
      // Verify token with backend
      verifyToken()
    } else {
      setLoading(false)
    }
  }, [])

  const verifyToken = async () => {
    try {
      // This would be an API call to verify the token
      // const response = await api.get('/auth/verify')
      // setUser(response.data.user)
      
      // For now, we'll simulate a successful verification
      setTimeout(() => {
        setUser({ id: 1, name: 'Demo User', email: 'demo@glimmershop.com' })
        setLoading(false)
      }, 1000)
    } catch (error) {
      logout()
    }
  }

  const login = async (credentials) => {
    try {
      setLoading(true)
      // This would be an API call to login
      // const response = await api.post('/auth/login', credentials)
      // const { user, token } = response.data
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const mockUser = { 
        id: 1, 
        name: credentials.email.split('@')[0],
        email: credentials.email 
      }
      const mockToken = 'mock_jwt_token_' + Date.now()
      
      setUser(mockUser)
      setToken(mockToken)
      localStorage.setItem('glimmershop_token', mockToken)
      setLoading(false)
      
      return { success: true }
    } catch (error) {
      setLoading(false)
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const register = async (userData) => {
    try {
      setLoading(true)
      // This would be an API call to register
      // const response = await api.post('/auth/register', userData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const mockUser = { 
        id: 1, 
        name: userData.name,
        email: userData.email 
      }
      const mockToken = 'mock_jwt_token_' + Date.now()
      
      setUser(mockUser)
      setToken(mockToken)
      localStorage.setItem('glimmershop_token', mockToken)
      setLoading(false)
      
      return { success: true }
    } catch (error) {
      setLoading(false)
      return { 
        success: false, 
        error: error.response?.data?.message || 'Registration failed' 
      }
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('glimmershop_token')
  }

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}