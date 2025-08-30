import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'demo@adspark.ai',
    subscriptionTier: 'Pro',
    createdAt: '2024-01-01'
  })

  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const login = (email, password) => {
    // Mock login - in real app would call API
    setIsAuthenticated(true)
    setUser({
      userId: '1',
      email,
      subscriptionTier: 'Pro',
      createdAt: new Date().toISOString()
    })
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}