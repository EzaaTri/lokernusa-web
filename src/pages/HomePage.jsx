import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  RefreshCw,
  Server,
  ShieldCheck,
  UserCheck,
  XCircle,
} from 'lucide-react'
import { getDefaultRouteByRole, getRoleLabel, useAuth } from '../context/AuthContext'
import api from '../services/api'

function HomePage() {
  const { user, isAuthenticated } = useAuth()
  const [health, setHealth] = useState(null)
  const [loadingHealth, setLoadingHealth] = useState(true)
  const [healthError, setHealthError] = useState('')

  const checkConnection = useCallback(async () => {
    setLoadingHealth(true)
    setHealthError('')
    try {
      const response = await api.get('/health')
      setHealth(response.data)
    } catch {
      setHealth(null)
      setHealthError(
        'Gagal terhubung ke API Laravel. Pastikan php artisan serve berjalan di http://127.0.0.1:8000.'
      )
    } finally {
      setLoadingHealth(false)
    }
  }, [])

  useEffect(() => {
    checkConnection()
  }, [checkConnection])

  const apiConnected = health?.status === 'ok'
  const dbConnected = Boolean(health?.database?.connected)

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            Tahap 2: Autentikasi, Peran Pengguna, dan Profil
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isAuthenticated
              ? `Selamat datang kembali, ${user.name}`
              : 'Temukan karier terbaik di seluruh Nusantara'}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {isAuthenticated
              ? `Anda sedang masuk sebagai ${getRoleLabel(user.role)}. Kelola profil Anda atau akses dasbor sesuai peran untuk melanjutkan.`
              : 'LokerNusa menghubungkan pelamar kerja berbakat dengan perusahaan terpercaya. Buat akun untuk melengkapi profil atau mulai merekrut kandidat terbaik.'}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {isAuthenticated ? (
              <>
                {user.role !== 'pelamar' ? (
                  <Link
                    to={getDefaultRouteByRole(user.role)}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
                  >
                    Buka Dasbor {getRoleLabel(user.role)}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : null}
                <Link
                  to="/profil"
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition ${
                    user.role === 'pelamar'
                      ? 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Kelola Profil
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/daftar"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
                >
                  Daftar Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/masuk"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Masuk Akun
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-4 border-t border-slate-100 pt-8 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <UserCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-semibold text-slate-900">Untuk Pelamar</h2>
            <p className="mt-1 text-sm text-slate-600">
              Lengkapi biodata, foto profil, dan siapkan lamaran pekerjaan dengan mudah.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Building2 className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-semibold text-slate-900">Untuk Perusahaan</h2>
            <p className="mt-1 text-sm text-slate-600">
              Kelola profil perusahaan dan bersiap mempublikasikan lowongan di tahap berikutnya.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-semibold text-slate-900">Terverifikasi Admin</h2>
            <p className="mt-1 text-sm text-slate-600">
              Akses terpisah dengan proteksi peran demi menjaga kualitas lowongan di platform.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Status Koneksi Backend</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              API: {import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'}
            </p>
          </div>
          <button
            type="button"
            onClick={checkConnection}
            disabled={loadingHealth}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingHealth ? 'animate-spin' : ''}`} />
            {loadingHealth ? 'Memeriksa...' : 'Uji Ulang'}
          </button>
        </div>

        {healthError ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{healthError}</span>
          </div>
        ) : null}

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Server className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">
                API {health?.app || 'Laravel'}
              </span>
            </div>
            {loadingHealth ? (
              <span className="text-xs text-slate-500">Memeriksa...</span>
            ) : apiConnected ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Terhubung
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                <XCircle className="h-3.5 w-3.5" />
                Terputus
              </span>
            )}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Database className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">
                Database {health?.database?.name || 'loker_nusa'}
              </span>
            </div>
            {loadingHealth ? (
              <span className="text-xs text-slate-500">Memeriksa...</span>
            ) : dbConnected ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Terhubung
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                <XCircle className="h-3.5 w-3.5" />
                Terputus
              </span>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage
