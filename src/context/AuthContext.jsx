import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { TOKEN_KEY } from '../services/api'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function getDefaultRouteByRole(role) {
  if (role === 'super_admin' || role === 'admin') return '/admin/dasbor'
  if (role === 'perusahaan') return '/perusahaan/dasbor'
  return '/'
}

export function getRoleLabel(role) {
  if (role === 'super_admin') return 'Super Admin'
  if (role === 'admin') return 'Admin'
  if (role === 'perusahaan') return 'Perusahaan'
  return 'Pelamar'
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)))
  const loadedTokenRef = useRef('')
  const meRequestRef = useRef(null)

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    loadedTokenRef.current = ''
    setToken('')
    setUser(null)
  }, [])

  const refreshUser = useCallback(async () => {
    const savedToken = localStorage.getItem(TOKEN_KEY)
    if (!savedToken) {
      loadedTokenRef.current = ''
      setUser(null)
      setLoading(false)
      return null
    }

    if (meRequestRef.current) {
      return meRequestRef.current
    }

    const request = authService
      .getMe()
      .then((data) => {
        loadedTokenRef.current = savedToken
        setUser(data.user)
        return data.user
      })
      .catch(() => {
        clearSession()
        return null
      })
      .finally(() => {
        meRequestRef.current = null
        setLoading(false)
      })

    meRequestRef.current = request
    return request
  }, [clearSession])

  useEffect(() => {
    if (token) {
      if (loadedTokenRef.current !== token) {
        refreshUser()
      } else {
        setLoading(false)
      }
    } else {
      setLoading(false)
    }
  }, [token, refreshUser])

  useEffect(() => {
    const handleUnauthorized = () => {
      loadedTokenRef.current = ''
      setToken('')
      setUser(null)
    }

    window.addEventListener('lokernusa:unauthorized', handleUnauthorized)
    return () => {
      window.removeEventListener('lokernusa:unauthorized', handleUnauthorized)
    }
  }, [])

  const login = async (credentials) => {
    const data = await authService.login(credentials)
    localStorage.setItem(TOKEN_KEY, data.token)
    loadedTokenRef.current = data.token
    setToken(data.token)
    setUser(data.user)
    return data
  }

  const register = async (payload) => {
    const data = await authService.register(payload)
    if (data.token && data.user) {
      localStorage.setItem(TOKEN_KEY, data.token)
      loadedTokenRef.current = data.token
      setToken(data.token)
      setUser(data.user)
    }
    return data
  }

  const verifyOtp = async (payload) => {
    const data = await authService.verifyOtp(payload)
    localStorage.setItem(TOKEN_KEY, data.token)
    loadedTokenRef.current = data.token
    setToken(data.token)
    setUser(data.user)
    return data
  }

  const resendOtp = async (payload) => {
    return authService.resendOtp(payload)
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch {
      // Tetap bersihkan sesi lokal walau token di server sudah tidak aktif
    } finally {
      clearSession()
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        verifyOtp,
        resendOtp,
        logout,
        refreshUser,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider')
  }
  return context
}
