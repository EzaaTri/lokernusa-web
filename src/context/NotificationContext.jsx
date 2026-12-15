import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useAuth } from './AuthContext'
import { disconnectEcho, subscribeUserNotifications } from '../services/echo'
import { notificationService } from '../services/notificationService'

const FALLBACK_POLL_INTERVAL_MS = 60000
const SYNC_EVENT = 'lokernusa:notifications-updated'
export const NOTIFICATION_RECEIVED_EVENT = 'lokernusa:notification-received'

const NotificationContext = createContext(null)

export function notifyBadgeSync(unreadCount) {
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { unreadCount } }))
}

export function NotificationProvider({ children }) {
  const { user, token, isAuthenticated } = useAuth()

  const [unreadCount, setUnreadCount] = useState(0)
  const [items, setItems] = useState([])
  const [loadingList, setLoadingList] = useState(false)
  const inFlightUnreadRef = useRef(null)

  const fetchUnreadCount = useCallback(async () => {
    if (!isAuthenticated) {
      setUnreadCount(0)
      return
    }

    if (inFlightUnreadRef.current) {
      return inFlightUnreadRef.current
    }

    const request = notificationService
      .getUnreadCount()
      .then((data) => {
        setUnreadCount(Number(data.unread_count || 0))
      })
      .catch(() => {
        // Abaikan jika sesi sedang dimuat atau terputus sementara
      })
      .finally(() => {
        inFlightUnreadRef.current = null
      })

    inFlightUnreadRef.current = request
    return request
  }, [isAuthenticated])

  const fetchPreviewList = useCallback(async () => {
    if (!isAuthenticated) return
    setLoadingList(true)
    try {
      const data = await notificationService.getNotifications({ per_page: 6 })
      setItems(data.data || [])
      setUnreadCount(Number(data.unread_count || 0))
    } catch {
      // Abaikan diam-diam pada pratinjau dropdown
    } finally {
      setLoadingList(false)
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (!isAuthenticated) {
      setUnreadCount(0)
      setItems([])
      disconnectEcho()
      return undefined
    }

    fetchUnreadCount()
    const timer = setInterval(fetchUnreadCount, FALLBACK_POLL_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [isAuthenticated, user?.id, fetchUnreadCount])

  useEffect(() => {
    if (!isAuthenticated || !user?.id || !token) {
      return undefined
    }

    const handleRealtimeNotification = (payload) => {
      const incoming = payload?.notification
      if (typeof payload?.unread_count === 'number') {
        setUnreadCount(payload.unread_count)
      } else {
        setUnreadCount((prev) => prev + 1)
      }

      if (incoming?.id) {
        setItems((prev) =>
          [incoming, ...prev.filter((item) => item.id !== incoming.id)].slice(0, 6)
        )
      }
    }

    return subscribeUserNotifications(user.id, token, handleRealtimeNotification)
  }, [isAuthenticated, user?.id, token])

  useEffect(() => {
    const handleSync = (event) => {
      if (typeof event.detail?.unreadCount === 'number') {
        setUnreadCount(event.detail.unreadCount)
      } else {
        fetchUnreadCount()
      }
    }
    window.addEventListener(SYNC_EVENT, handleSync)
    return () => window.removeEventListener(SYNC_EVENT, handleSync)
  }, [fetchUnreadCount])

  const markAsRead = useCallback(async (notificationId) => {
    try {
      const data = await notificationService.markAsRead(notificationId)
      setItems((prev) =>
        prev.map((item) =>
          item.id === notificationId
            ? { ...item, read_at: data.notification?.read_at || new Date().toISOString() }
            : item
        )
      )
      setUnreadCount(Number(data.unread_count || 0))
    } catch {
      // Tetap lanjutkan navigasi bila pengguna mengklik item
    }
  }, [])

  const markAllAsRead = useCallback(async () => {
    try {
      await notificationService.markAllAsRead()
      const nowIso = new Date().toISOString()
      setItems((prev) => prev.map((item) => ({ ...item, read_at: item.read_at || nowIso })))
      setUnreadCount(0)
    } catch {
      // Abaikan diam-diam
    }
  }, [])

  return (
    <NotificationContext.Provider
      value={{
        unreadCount,
        items,
        loadingList,
        fetchPreviewList,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotificationContext() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications harus digunakan di dalam NotificationProvider')
  }
  return context
}
