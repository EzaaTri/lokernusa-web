import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { TOKEN_KEY } from '../services/api'
import { authService } from '../services/authService'

const USER_KEY = 'lokernusa_user'
const AuthContext = createContext(null)

function readCachedUser() {
  if (!localStorage.getItem(TOKEN_KEY)) {
    localStorage.removeItem(USER_KEY)
    return null
  }

  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

function writeCachedUser(nextUser) {
  if (nextUser) {
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
  } else {
    localStorage.removeItem(USER_KEY)
  }
}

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
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [user, setUserState] = useState(() => readCachedUser())
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem(TOKEN_KEY) && !readCachedUser())
  )
  const loadedTokenRef = useRef('')
  const meRequestRef = useRef(null)

  const setUser = useCallback((updater) => {
    setUserState((prev) => {
      const nextUser = typeof updater === 'function' ? updater(prev) : updater
      writeCachedUser(nextUser)
      return nextUser
    })
  }, [])

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    loadedTokenRef.current = ''
    setToken('')
    setUserState(null)
  }, [])

  const refreshUser = useCallback(async () => {
    const savedToken = localStorage.getItem(TOKEN_KEY)
    if (!savedToken) {
      clearSession()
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
        writeCachedUser(data.user)
        setUserState(data.user)
        return data.user
      })
      .catch((error) => {
        if (error?.response?.status === 401 || error?.response?.status === 403) {
          clearSession()
        }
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
      localStorage.removeItem(USER_KEY)
      loadedTokenRef.current = ''
      setToken('')
      setUserState(null)
    }

    window.addEventListener('lokernusa:unauthorized', handleUnauthorized)
    return () => {
      window.removeEventListener('lokernusa:unauthorized', handleUnauthorized)
    }
  }, [])

  const login = async (credentials) => {
    const data = await authService.login(credentials)
    localStorage.setItem(TOKEN_KEY, data.token)
    writeCachedUser(data.user)
    loadedTokenRef.current = data.token
    setToken(data.token)
    setUserState(data.user)
    setLoading(false)
    return data
  }

  const register = async (payload) => {
    const data = await authService.register(payload)
    if (data.token && data.user) {
      localStorage.setItem(TOKEN_KEY, data.token)
      writeCachedUser(data.user)
      loadedTokenRef.current = data.token
      setToken(data.token)
      setUserState(data.user)
      setLoading(false)
    }
    return data
  }

  const verifyOtp = async (payload) => {
    const data = await authService.verifyOtp(payload)
    localStorage.setItem(TOKEN_KEY, data.token)
    writeCachedUser(data.user)
    loadedTokenRef.current = data.token
    setToken(data.token)
    setUserState(data.user)
    setLoading(false)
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
