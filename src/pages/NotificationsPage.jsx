import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Check, CheckCheck, ExternalLink, Trash2 } from 'lucide-react'
import { NOTIFICATION_RECEIVED_EVENT, notifyBadgeSync } from '../hooks/useNotifications'
import { notificationService } from '../services/notificationService'
import { formatIndonesianDate } from '../utils/jobFormatters'

function NotificationsPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [unreadOnly, setUnreadOnly] = useState(false)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const loadNotifications = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const data = await notificationService.getNotifications({
        unread: unreadOnly ? 'true' : '',
        page,
        per_page: 15,
      })
      setItems(data.data || [])
      const nextUnread = Number(data.unread_count || 0)
      setUnreadCount(nextUnread)
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 })
      notifyBadgeSync(nextUnread)
    } catch {
      setErrorMessage('Gagal memuat daftar notifikasi.')
    } finally {
      setLoading(false)
    }
  }, [unreadOnly, page])

  useEffect(() => {
    loadNotifications()
  }, [loadNotifications])

  useEffect(() => {
    const handleRealtimeNotification = (event) => {
      const incoming = event.detail?.notification
      const nextUnread = event.detail?.unread_count

      if (typeof nextUnread === 'number') {
        setUnreadCount(nextUnread)
      } else {
        setUnreadCount((prev) => prev + 1)
      }

      if (!incoming?.id) {
        return
      }

      if (page === 1) {
        setItems((prev) => {
          const exists = prev.some((item) => item.id === incoming.id)
          if (exists) {
            return prev
          }
          setMeta((metaPrev) => ({ ...metaPrev, total: Number(metaPrev.total || 0) + 1 }))
          return [incoming, ...prev].slice(0, 15)
        })
      } else {
        loadNotifications()
      }
    }

    window.addEventListener(NOTIFICATION_RECEIVED_EVENT, handleRealtimeNotification)
    return () => window.removeEventListener(NOTIFICATION_RECEIVED_EVENT, handleRealtimeNotification)
  }, [page, loadNotifications])

  const handleMarkRead = async (notificationId) => {
    setBusyId(notificationId)
    try {
      const data = await notificationService.markAsRead(notificationId)
      setItems((prev) =>
        prev.map((item) =>
          item.id === notificationId ? { ...item, read_at: data.notification?.read_at || new Date().toISOString() } : item
        )
      )
      const nextUnread = Number(data.unread_count || 0)
      setUnreadCount(nextUnread)
      notifyBadgeSync(nextUnread)
      if (unreadOnly) await loadNotifications()
    } finally {
      setBusyId(null)
    }
  }

  const handleOpenItem = async (item) => {
    if (!item.read_at) {
      await handleMarkRead(item.id)
    }
    if (item.action_url) {
      navigate(item.action_url)
    }
  }

  const handleMarkAll = async () => {
    setBusyId('all')
    try {
      await notificationService.markAllAsRead()
      notifyBadgeSync(0)
      await loadNotifications()
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (notificationId) => {
    setBusyId(notificationId)
    try {
      const data = await notificationService.deleteNotification(notificationId)
      notifyBadgeSync(Number(data.unread_count || 0))
      await loadNotifications()
    } finally {
      setBusyId(null)
    }
  }

  return (
    <main className="page-container-narrow">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Notifikasi</h1>
          <p className="page-subtitle">
            Pantau pembaruan lamaran, jadwal wawancara, verifikasi perusahaan, dan moderasi lowongan.
          </p>
        </div>

        {unreadCount > 0 ? (
          <button
            type="button"
            disabled={busyId === 'all'}
            onClick={handleMarkAll}
            className="ui-btn-secondary text-xs"
          >
            <CheckCheck className="size-4 text-primary" />
            Tandai Semua Dibaca ({unreadCount})
          </button>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setUnreadOnly(false)
              setPage(1)
            }}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
              !unreadOnly
                ? 'bg-primary text-primary-foreground shadow-stripe-sm'
                : 'border border-border bg-card text-body-ink hover:bg-canvas-soft'
            }`}
          >
            Semua
          </button>
          <button
            type="button"
            onClick={() => {
              setUnreadOnly(true)
              setPage(1)
            }}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
              unreadOnly
                ? 'bg-primary text-primary-foreground shadow-stripe-sm'
                : 'border border-border bg-card text-body-ink hover:bg-canvas-soft'
            }`}
          >
            Belum Dibaca ({unreadCount})
          </button>
        </div>
        <span className="text-xs text-slate-500">Total: {meta.total} notifikasi</span>
      </div>

      {errorMessage ? <div className="ui-alert-error mt-5">{errorMessage}</div> : null}

      {loading ? (
        <div className="mt-6 space-y-3">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="ui-card mt-8 py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Bell className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            {unreadOnly ? 'Tidak ada notifikasi yang belum dibaca' : 'Belum ada notifikasi'}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Semua aktivitas penting terkait akun Anda akan muncul secara otomatis di sini.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {items.map((item) => {
            const isUnread = !item.read_at
            return (
              <article
                key={item.id}
                className={`flex flex-wrap items-start justify-between gap-4 rounded-xl border p-5 shadow-stripe-sm transition ${
                  isUnread
                    ? 'border-primary/25 bg-primary-soft/50'
                    : 'border-border bg-card'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <span
                    className={`mt-1.5 size-2.5 shrink-0 rounded-full ${
                      isUnread ? 'bg-primary' : 'bg-border'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-semibold text-foreground">{item.title}</h2>
                    <p className="mt-1 text-sm text-body-ink">{item.message}</p>
                    <p className="tabular-figures mt-1.5 text-xs text-muted-foreground">
                      {formatIndonesianDate(item.created_at)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.action_url ? (
                    <button
                      type="button"
                      onClick={() => handleOpenItem(item)}
                      className="ui-btn-secondary px-3 py-1.5 text-xs"
                    >
                      <ExternalLink className="size-3.5 text-primary" />
                      Buka
                    </button>
                  ) : null}

                  {isUnread ? (
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleMarkRead(item.id)}
                      className="ui-btn-secondary px-3 py-1.5 text-xs"
                    >
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Dibaca
                    </button>
                  ) : null}

                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => handleDelete(item.id)}
                    className="ui-btn-danger-soft py-1.5"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Hapus
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {meta.last_page > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            className="ui-btn-secondary py-2"
          >
            Sebelumnya
          </button>
          <span className="text-sm text-slate-600">
            Halaman {meta.current_page} dari {meta.last_page}
          </span>
          <button
            type="button"
            disabled={page >= meta.last_page}
            onClick={() => setPage((prev) => prev + 1)}
            className="ui-btn-secondary py-2"
          >
            Berikutnya
          </button>
        </div>
      ) : null}
    </main>
  )
}

export default NotificationsPage
