import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Bookmark,
  Briefcase,
  Building2,
  FileText,
  LogOut,
  Menu,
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
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    await logout()
    setLoggingOut(false)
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
          {isAuthenticated ? (
            <NavLink to="/profil" className={navLinkClass}>
              Profil
            </NavLink>
          ) : null}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <Link
                to="/profil"
                className="flex items-center gap-2.5 rounded-full border border-border bg-canvas-soft py-1 pr-3.5 pl-1.5 transition-colors hover:border-primary/30 hover:bg-primary-soft/60"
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
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'sm' }),
                  'hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive'
                )}
              >
                <LogOut data-icon="inline-start" />
                <span>{loggingOut ? 'Keluar...' : 'Keluar'}</span>
              </button>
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
                <NavLink
                  to="/notifikasi"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Notifikasi
                </NavLink>
                <NavLink
                  to="/profil"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  <User className="size-4" />
                  <span>Profil Saya ({user?.name})</span>
                </NavLink>
                <Separator className="my-2" />
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className={cn(
                    buttonVariants({ variant: 'outline' }),
                    'w-full hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive'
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
