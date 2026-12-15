import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Bell,
  Bookmark,
  Briefcase,
  Building2,
  ChevronDown,
  FileText,
  LogOut,
  Menu,
  PlusCircle,
  ShieldCheck,
  User,
  Users,
  X,
} from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { getRoleLabel, useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'
import NotificationBell from './NotificationBell'

function Navbar() {
  const { user, isAuthenticated, loading, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const profileMenuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleLogout = async () => {
    setLoggingOut(true)
    await logout()
    setLoggingOut(false)
    setProfileMenuOpen(false)
    setMenuOpen(false)
    navigate('/masuk')
  }

  const navLinkClass = ({ isActive }) =>
    cn(
      'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-primary-soft text-primary-deep'
        : 'text-body-ink hover:bg-canvas-soft hover:text-primary'
    )

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')
    : 'LN'

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-primary-deep text-primary-foreground shadow-stripe-sm">
            <Briefcase className="size-4" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            Loker<span className="text-primary">Nusa</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          <NavLink to="/" end className={navLinkClass}>
            Beranda
          </NavLink>
          <NavLink to="/lowongan" className={navLinkClass}>
            Lowongan
          </NavLink>
          <NavLink to="/perusahaan" end className={navLinkClass}>
            Perusahaan
          </NavLink>
          {isAuthenticated && user?.role === 'pelamar' ? (
            <>
              <NavLink to="/lamaran-saya" className={navLinkClass}>
                <FileText className="size-4" />
                <span>Lamaran</span>
              </NavLink>
              <NavLink to="/lowongan-tersimpan" className={navLinkClass}>
                <Bookmark className="size-4" />
                <span>Tersimpan</span>
              </NavLink>
            </>
          ) : null}
          {isAuthenticated && user?.role === 'perusahaan' ? (
            <>
              <NavLink to="/perusahaan/dasbor" className={navLinkClass}>
                <Building2 className="size-4" />
                <span>Dasbor</span>
              </NavLink>
              <NavLink to="/perusahaan/pelamar" className={navLinkClass}>
                <Users className="size-4" />
                <span>Pelamar</span>
              </NavLink>
            </>
          ) : null}
          {isAuthenticated && (user?.role === 'admin' || user?.role === 'super_admin') ? (
            <NavLink to="/admin/dasbor" className={navLinkClass}>
              <ShieldCheck className="size-4" />
              <span>Admin</span>
            </NavLink>
          ) : null}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <div ref={profileMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Menu akun"
                  className={cn(
                    'flex cursor-pointer items-center gap-2.5 rounded-full border bg-canvas-soft py-1 pr-3 pl-1.5 transition-colors',
                    profileMenuOpen
                      ? 'border-primary/40 bg-primary-soft/60'
                      : 'border-border hover:border-primary/30 hover:bg-primary-soft/40'
                  )}
                >
                  {user?.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt={user.name}
                      className="size-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex size-7 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                      {initials}
                    </div>
                  )}
                  <div className="text-left leading-tight">
                    <p className="max-w-[130px] truncate text-xs font-semibold text-foreground">
                      {user?.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{getRoleLabel(user?.role)}</p>
                  </div>
                  <ChevronDown
                    className={cn(
                      'size-3.5 text-muted-foreground transition-transform',
                      profileMenuOpen && 'rotate-180 text-primary'
                    )}
                  />
                </button>

                {profileMenuOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 z-40 mt-2 w-60 overflow-hidden rounded-xl border border-border bg-card shadow-stripe-md"
                  >
                    <div className="border-b border-border/80 bg-canvas-soft/80 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-foreground">{user?.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {user?.email || getRoleLabel(user?.role)}
                      </p>
                    </div>

                    <div className="flex flex-col gap-0.5 p-1.5">
                      <Link
                        role="menuitem"
                        to="/profil"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-body-ink transition-colors hover:bg-primary-soft/70 hover:text-primary-deep"
                      >
                        <User className="size-4 text-muted-foreground" />
                        <span>Profil Saya</span>
                      </Link>

                      <Link
                        role="menuitem"
                        to="/notifikasi"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-body-ink transition-colors hover:bg-primary-soft/70 hover:text-primary-deep"
                      >
                        <Bell className="size-4 text-muted-foreground" />
                        <span>Notifikasi</span>
                      </Link>

                      {user?.role === 'perusahaan' ? (
                        <Link
                          role="menuitem"
                          to="/perusahaan/lowongan/buat"
                          onClick={() => setProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-body-ink transition-colors hover:bg-primary-soft/70 hover:text-primary-deep"
                        >
                          <PlusCircle className="size-4 text-muted-foreground" />
                          <span>Pasang Lowongan</span>
                        </Link>
                      ) : null}

                      <Separator className="my-1" />

                      <button
                        role="menuitem"
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-60"
                      >
                        <LogOut className="size-4" />
                        <span>{loggingOut ? 'Keluar...' : 'Keluar'}</span>
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </>
          ) : loading ? (
            <div className="h-9 w-36 animate-pulse rounded-full bg-canvas-soft" />
          ) : (
            <>
              <Link to="/masuk" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                Masuk
              </Link>
              <Link to="/daftar" className={buttonVariants({ variant: 'default', size: 'sm' })}>
                Daftar
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {isAuthenticated ? <NotificationBell /> : null}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-canvas-soft"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Beranda
            </NavLink>
            <NavLink to="/lowongan" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Lowongan
            </NavLink>
            <NavLink to="/perusahaan" end className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Perusahaan
            </NavLink>
            {isAuthenticated && user?.role === 'pelamar' ? (
              <>
                <NavLink
                  to="/lamaran-saya"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Lamaran Saya
                </NavLink>
                <NavLink
                  to="/lowongan-tersimpan"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Lowongan Tersimpan
                </NavLink>
              </>
            ) : null}
            {isAuthenticated && user?.role === 'perusahaan' ? (
              <>
                <NavLink
                  to="/perusahaan/dasbor"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Dasbor Perusahaan
                </NavLink>
                <NavLink
                  to="/perusahaan/pelamar"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Kelola Pelamar
                </NavLink>
                <NavLink
                  to="/perusahaan/lowongan/buat"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Pasang Lowongan
                </NavLink>
              </>
            ) : null}
            {isAuthenticated && (user?.role === 'admin' || user?.role === 'super_admin') ? (
              <NavLink
                to="/admin/dasbor"
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                Dasbor Admin
              </NavLink>
            ) : null}
            {isAuthenticated ? (
              <>
                <Separator className="my-2" />
                <NavLink
                  to="/notifikasi"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  <Bell className="size-4" />
                  <span>Notifikasi</span>
                </NavLink>
                <NavLink
                  to="/profil"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  <User className="size-4" />
                  <span>Profil Saya ({user?.name})</span>
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className={cn(
                    buttonVariants({ variant: 'outline' }),
                    'mt-2 w-full border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/15'
                  )}
                >
                  <LogOut data-icon="inline-start" />
                  <span>{loggingOut ? 'Keluar...' : 'Keluar'}</span>
                </button>
              </>
            ) : (
              <>
                <Separator className="my-2" />
                <div className="flex flex-col gap-2">
                  <Link
                    to="/masuk"
                    onClick={() => setMenuOpen(false)}
                    className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/daftar"
                    onClick={() => setMenuOpen(false)}
                    className={cn(buttonVariants({ variant: 'default' }), 'w-full')}
                  >
                    Daftar
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
