'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

interface AuthContextType {
  user: any
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error?: any }>
  signUp: (email: string, password: string, userData: any) => Promise<{ error?: any }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users storage for development
const mockUsers = new Map<string, any>()

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session in localStorage
    const savedUser = localStorage.getItem('mockUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const signIn = async (email: string, password: string) => {
    // Mock authentication - in development, accept any email/password
    await new Promise(resolve => setTimeout(resolve, 500)) // Simulate API call
    
    const mockUser = {
      id: 'mock-user-' + Date.now(),
      email,
      full_name: mockUsers.get(email)?.full_name || 'משתמש דמו',
      phone: mockUsers.get(email)?.phone || '050-1234567',
      address: mockUsers.get(email)?.address || 'תל אביב'
    }
    
    setUser(mockUser)
    localStorage.setItem('mockUser', JSON.stringify(mockUser))
    
    return { error: null }
  }

  const signUp = async (email: string, password: string, userData: any) => {
    // Mock registration
    await new Promise(resolve => setTimeout(resolve, 500)) // Simulate API call
    
    // Store user data
    mockUsers.set(email, userData)
    
    const mockUser = {
      id: 'mock-user-' + Date.now(),
      email,
      full_name: userData.fullName,
      phone: userData.phone,
      address: userData.address
    }
    
    setUser(mockUser)
    localStorage.setItem('mockUser', JSON.stringify(mockUser))
    
    return { error: null }
  }

  const signOut = async () => {
    setUser(null)
    localStorage.removeItem('mockUser')
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      signIn,
      signUp,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}