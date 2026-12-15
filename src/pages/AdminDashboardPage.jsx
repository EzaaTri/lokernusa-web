import { Link } from 'react-router-dom'
import { Building2, FolderKanban, Settings, ShieldCheck, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function AdminDashboardPage() {
  const { user } = useAuth()

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Dasbor Admin
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Halo, {user?.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Panel kendali utama untuk mengelola kategori, verifikasi perusahaan, dan pengguna.
          </p>
        </div>

        <Link
          to="/profil"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <Settings className="h-4 w-4" />
          Pengaturan Profil
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Master Kategori</span>
            <FolderKanban className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-base font-bold text-slate-900">Siap di Tahap 3 dan 6</p>
          <p className="mt-1 text-xs text-slate-500">
            Kelola daftar kategori pekerjaan agar pencarian lowongan rapi.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Moderasi Perusahaan</span>
            <Building2 className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-base font-bold text-slate-900">Siap di Tahap 6</p>
          <p className="mt-1 text-xs text-slate-500">
            Verifikasi akun perusahaan dan tinjau lowongan yang dipublikasikan.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Manajemen Pengguna</span>
            <Users className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-base font-bold text-slate-900">Siap di Tahap 6</p>
          <p className="mt-1 text-xs text-slate-500">
            Pantau seluruh akun pelamar dan perusahaan yang terdaftar di LokerNusa.
          </p>
        </div>
      </div>
    </main>
  )
}

export default AdminDashboardPage
