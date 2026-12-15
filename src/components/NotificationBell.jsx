import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, CheckCheck } from 'lucide-react'
import { useNotifications } from '@/hooks/useNotifications'
import { cn } from '@/lib/utils'
import { formatIndonesianDate } from '@/utils/jobFormatters'

function NotificationBell() {
  const { unreadCount, items, loadingList, fetchPreviewList, markAsRead, markAllAsRead } =
    useNotifications()
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleToggle = () => {
    const nextOpen = !open
    setOpen(nextOpen)
    if (nextOpen) {
      fetchPreviewList()
    }
  }

  const handleItemClick = async (item) => {
    if (!item.read_at) {
      await markAsRead(item.id)
    }
    setOpen(false)
    if (item.action_url) {
      navigate(item.action_url)
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label={unreadCount > 0 ? `Notifikasi, ${unreadCount} belum dibaca` : 'Notifikasi'}
        className={cn(
          'relative inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-background text-body-ink transition-colors',
          open
            ? 'border-primary/40 bg-primary-soft/60 text-primary-deep'
            : 'border-border hover:border-primary/35 hover:bg-primary-soft/40 hover:text-primary'
        )}
      >
        <Bell className="size-4" aria-hidden="true" />
        {unreadCount > 0 ? (
          <span
            aria-hidden="true"
            className="tabular-figures absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground shadow-stripe-sm"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-card shadow-stripe-md sm:w-96">
          <div className="flex items-center justify-between border-b border-border/80 bg-canvas-soft/80 px-4 py-3">
            <span className="text-sm font-semibold text-foreground">Notifikasi</span>
            {unreadCount > 0 ? (
              <button
                type="button"
                onClick={markAllAsRead}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:text-primary-deep hover:underline"
              >
                <CheckCheck className="size-3.5" />
                Tandai semua dibaca
              </button>
            ) : null}
          </div>

          <div className="max-h-80 divide-y divide-border/70 overflow-y-auto">
            {loadingList ? (
              <div className="p-6 text-center text-xs text-muted-foreground">Memuat notifikasi...</div>
            ) : items.length === 0 ? (
              <div className="p-6 text-center text-xs text-muted-foreground">
                Belum ada notifikasi untuk akun Anda.
              </div>
            ) : (
              items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-canvas-soft',
                    !item.read_at && 'bg-primary-soft/40'
                  )}
                >
                  <span
                    className={cn(
                      'mt-1.5 size-2 shrink-0 rounded-full',
                      !item.read_at ? 'bg-primary' : 'bg-transparent'
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-foreground">{item.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-body-ink">{item.message}</p>
                    <p className="tabular-figures mt-1 text-[11px] text-muted-foreground">
                      {formatIndonesianDate(item.created_at)}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="border-t border-border/80 bg-canvas-soft/80 px-4 py-2.5 text-center">
            <Link
              to="/notifikasi"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-primary hover:text-primary-deep hover:underline"
            >
              Lihat Semua Notifikasi
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default NotificationBell
