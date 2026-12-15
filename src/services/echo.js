import Echo from 'laravel-echo'
import Pusher from 'pusher-js'
import { TOKEN_KEY } from './api'

window.Pusher = Pusher

let echoInstance = null
let activeToken = ''
let activeChannelName = ''
let activeChannel = null
const notificationListeners = new Set()

export function getEcho(explicitToken) {
  const token = explicitToken || localStorage.getItem(TOKEN_KEY) || ''
  const appKey = import.meta.env.VITE_REVERB_APP_KEY

  if (!token || !appKey) {
    disconnectEcho()
    return null
  }

  if (echoInstance && activeToken === token) {
    return echoInstance
  }

  disconnectEcho()

  const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api').replace(
    /\/$/,
    ''
  )
  const scheme = import.meta.env.VITE_REVERB_SCHEME || 'http'
  const host = import.meta.env.VITE_REVERB_HOST || '127.0.0.1'
  const port = Number(import.meta.env.VITE_REVERB_PORT || (scheme === 'https' ? 443 : 8080))
  const forceTLS = scheme === 'https'

  echoInstance = new Echo({
    broadcaster: 'reverb',
    key: appKey,
    wsHost: host,
    wsPort: port,
    wssPort: port,
    forceTLS,
    enabledTransports: ['ws', 'wss'],
    authEndpoint: `${apiBaseUrl}/broadcasting/auth`,
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    },
  })

  activeToken = token
  return echoInstance
}

export function subscribeUserNotifications(userId, token, onNotification) {
  if (!userId || !token) {
    return () => {}
  }

  const echo = getEcho(token)
  if (!echo) {
    return () => {}
  }

  notificationListeners.add(onNotification)

  const channelName = `App.Models.User.${userId}`
  if (activeChannelName !== channelName || !activeChannel) {
    if (activeChannelName && echoInstance) {
      echoInstance.leave(activeChannelName)
    }

    const channel = echo.private(channelName)
    channel.listen('.notification.created', (payload) => {
      notificationListeners.forEach((listener) => {
        try {
          listener(payload)
        } catch {
          // Pastikan satu listener yang bermasalah tidak mengganggu listener lain
        }
      })

      window.dispatchEvent(
        new CustomEvent('lokernusa:notification-received', { detail: payload })
      )
    })

    activeChannelName = channelName
    activeChannel = channel
  }

  return () => {
    notificationListeners.delete(onNotification)
  }
}

export function disconnectEcho() {
  if (echoInstance) {
    try {
      echoInstance.disconnect()
    } catch {
      // Abaikan galat saat menutup koneksi WebSocket yang sudah tidak aktif
    }
  }

  echoInstance = null
  activeToken = ''
  activeChannelName = ''
  activeChannel = null
  notificationListeners.clear()
}
