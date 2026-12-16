import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Briefcase, ExternalLink, LogOut, Menu, X } from 'lucide-react'
import NotificationBell from '@/components/NotificationBell'
import { Separator } from '@/components/ui/separator'
import { getRoleLabel, useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

function DashboardShell({
  areaLabel,
  title,
  subtitle,
  navItems = [],
  secondaryItems = [],
  headerActions = null,
  children,
}) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLogout = async () => {
    setLoggingOut(true)
    await logout()
    setLoggingOut(false)
    setMobileOpen(false)
    navigate('/masuk')
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')
    : 'LN'

  const renderNavItem = (item) => {
    const Icon = item.icon
    const itemClass = cn(
      'flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      item.active
        ? 'bg-primary-soft text-primary-deep font-semibold'
        : 'text-body-ink hover:bg-canvas-soft hover:text-primary'
    )

    const content = (
      <>
        <span className="inline-flex min-w-0 items-center gap-2.5">
          {Icon ? (
            <Icon
              className={cn(
                'size-4 shrink-0',
                item.active ? 'text-primary' : 'text-muted-foreground'
              )}
            />
          ) : null}
          <span className="truncate">{item.label}</span>
        </span>
        {item.badge !== undefined && item.badge !== null ? (
          <span className="tabular-figures rounded-full bg-background px-2 py-0.5 text-[11px] font-semibold text-foreground shadow-2xs">
            {item.badge}
          </span>
        ) : null}
      </>
    )

    if (item.to) {
      return (
        <Link
          key={item.id || item.to}
          to={item.to}
          onClick={() => setMobileOpen(false)}
          className={itemClass}
        >
          {content}
        </Link>
      )
    }

    return (
      <button
        key={item.id || item.label}
        type="button"
        onClick={() => {
          item.onClick?.()
          setMobileOpen(false)
        }}
        className={itemClass}
      >
        {content}
      </button>
    )
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-background">
      <div className="flex items-center justify-between gap-2 border-b border-border/80 px-5 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-primary-deep text-primary-foreground shadow-stripe-sm">
            <Briefcase className="size-4" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              Loker<span className="text-primary">Nusa</span>
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">{areaLabel}</span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Tutup menu sidebar"
          className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-canvas-soft hover:text-foreground lg:hidden"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-3.5 py-5">
        <div className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Menu Utama
          </p>
          <nav className="flex flex-col gap-1" aria-label={`Navigasi ${areaLabel}`}>
            {navItems.map(renderNavItem)}
          </nav>
        </div>

        {secondaryItems.length > 0 ? (
          <div className="flex flex-col gap-1">
            <Separator className="mb-3" />
            <p className="px-3 pb-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              Akun & Pengaturan
            </p>
            <nav className="flex flex-col gap-1" aria-label="Tautan tambahan">
              {secondaryItems.map(renderNavItem)}
            </nav>
          </div>
        ) : null}

        <div className="mt-auto flex flex-col gap-2 pt-4">
          <Link
            to="/lowongan"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between gap-2 rounded-lg border border-border bg-canvas-soft px-3 py-2 text-xs font-medium text-body-ink transition-colors hover:border-primary/30 hover:bg-primary-soft/50 hover:text-primary-deep"
          >
            <span>Lihat Situs Publik</span>
            <ExternalLink className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="border-t border-border/80 p-3.5">
        <div className="flex items-center gap-2.5 rounded-lg bg-canvas-soft p-2.5">
          {user?.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.name}
              className="size-9 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {initials}
            </div>
          )}
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-xs font-semibold text-foreground">{user?.name}</p>
            <p className="truncate text-[11px] text-muted-foreground">{getRoleLabel(user?.role)}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title="Keluar"
            aria-label="Keluar dari akun"
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-60"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-canvas-soft text-foreground">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border lg:block">
        {sidebarContent}
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/25 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-border bg-background shadow-stripe-lg">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-md">
          <div className="flex w-full items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka menu dasbor"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground hover:bg-canvas-soft lg:hidden"
              >
                <Menu className="size-4" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {title}
                </h1>
                {subtitle ? (
                  <p className="hidden truncate text-xs text-muted-foreground sm:block">{subtitle}</p>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {headerActions}
              <NotificationBell />
            </div>
          </div>
        </header>

        <main className="w-full flex-1 px-5 py-7 sm:px-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardShell
