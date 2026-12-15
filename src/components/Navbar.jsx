import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Bookmark, Briefcase, Building2, FileText, LogOut, Menu, ShieldCheck, User, Users, X } from 'lucide-react'
import { getRoleLabel, useAuth } from '../context/AuthContext'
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
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-blue-50 text-blue-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')
    : 'LN'

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Briefcase className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Loker<span className="text-blue-600">Nusa</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Beranda
          </NavLink>
          <NavLink to="/lowongan" className={navLinkClass}>
            Lowongan
          </NavLink>
          {isAuthenticated && user?.role === 'pelamar' ? (
            <>
              <NavLink to="/lamaran-saya" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-4 w-4" />
                  Lamaran Saya
                </span>
              </NavLink>
              <NavLink to="/lowongan-tersimpan" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <Bookmark className="h-4 w-4" />
                  Tersimpan
                </span>
              </NavLink>
            </>
          ) : null}
          {isAuthenticated && user?.role === 'perusahaan' ? (
            <>
              <NavLink to="/perusahaan/dasbor" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" />
                  Dasbor Perusahaan
                </span>
              </NavLink>
              <NavLink to="/perusahaan/pelamar" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  Pelamar
                </span>
              </NavLink>
            </>
          ) : null}
          {isAuthenticated && (user?.role === 'admin' || user?.role === 'super_admin') ? (
            <NavLink to="/admin/dasbor" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                Dasbor Admin
              </span>
            </NavLink>
          ) : null}
          {isAuthenticated ? (
            <NavLink to="/profil" className={navLinkClass}>
              Profil Saya
            </NavLink>
          ) : null}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <Link
                to="/profil"
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 transition hover:border-blue-200 hover:bg-blue-50/50"
              >
                {user?.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.name}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                    {initials}
                  </div>
                )}
                <div className="text-left leading-tight">
                  <p className="max-w-[140px] truncate text-sm font-semibold text-slate-900">
                    {user?.name}
                  </p>
                  <p className="text-xs text-slate-500">{getRoleLabel(user?.role)}</p>
                </div>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" />
                {loggingOut ? 'Keluar...' : 'Keluar'}
              </button>
            </>
          ) : loading ? (
            <div className="h-9 w-36 animate-pulse rounded-xl bg-slate-100" />
          ) : (
            <>
              <Link
                to="/masuk"
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
              >
                Masuk
              </Link>
              <Link
                to="/daftar"
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
              >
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
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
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
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4" />
                    Profil Saya ({user?.name})
                  </span>
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700"
                >
                  <LogOut className="h-4 w-4" />
                  {loggingOut ? 'Keluar...' : 'Keluar'}
                </button>
              </>
            ) : (
              <div className="mt-2 flex flex-col gap-2">
                <Link
                  to="/masuk"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-medium text-slate-700"
                >
                  Masuk
                </Link>
                <Link
                  to="/daftar"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
