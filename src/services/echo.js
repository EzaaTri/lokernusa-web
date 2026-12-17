import Echo from 'laravel-echo'
import Pusher from 'pusher-js'
import { TOKEN_KEY } from './api'

window.Pusher = Pusher

let echoInstance = null
let activeToken = ''
let activeChannelName = ''
let activeChannel = null
const notificationListeners = new Set()

function createEchoConfig(token) {
  const driver = (import.meta.env.VITE_BROADCAST_DRIVER || 'reverb').toLowerCase()
  const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api').replace(
    /\/$/,
    ''
  )

  const authConfig = {
    authEndpoint: `${apiBaseUrl}/broadcasting/auth`,
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    },
  }

  if (driver === 'pusher') {
    const pusherKey = import.meta.env.VITE_PUSHER_APP_KEY
    const pusherCluster = import.meta.env.VITE_PUSHER_CLUSTER || 'ap1'
    if (!pusherKey) {
      return null
    }

    return {
      broadcaster: 'pusher',
      key: pusherKey,
      cluster: pusherCluster,
      forceTLS: true,
      ...authConfig,
    }
  }

  const reverbKey = import.meta.env.VITE_REVERB_APP_KEY
  if (!reverbKey) {
    return null
  }

  const scheme = import.meta.env.VITE_REVERB_SCHEME || 'http'
  const host = import.meta.env.VITE_REVERB_HOST || '127.0.0.1'
  const port = Number(import.meta.env.VITE_REVERB_PORT || (scheme === 'https' ? 443 : 8080))
  const forceTLS = scheme === 'https'

  return {
    broadcaster: 'reverb',
    key: reverbKey,
    wsHost: host,
    wsPort: port,
    wssPort: port,
    forceTLS,
    enabledTransports: ['ws', 'wss'],
    ...authConfig,
  }
}

export function getEcho(explicitToken) {
  const token = explicitToken || localStorage.getItem(TOKEN_KEY) || ''
  if (!token) {
    disconnectEcho()
    return null
  }

  if (echoInstance && activeToken === token) {
    return echoInstance
  }

  disconnectEcho()

  const config = createEchoConfig(token)
  if (!config) {
    return null
  }

  echoInstance = new Echo(config)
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
