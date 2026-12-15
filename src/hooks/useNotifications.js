import {
  NOTIFICATION_RECEIVED_EVENT,
  notifyBadgeSync,
  useNotificationContext,
} from '../context/NotificationContext'

export { NOTIFICATION_RECEIVED_EVENT, notifyBadgeSync }

export function useNotifications() {
  return useNotificationContext()
}
