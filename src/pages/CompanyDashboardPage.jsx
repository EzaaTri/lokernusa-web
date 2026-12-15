import { Link } from 'react-router-dom'
import { Briefcase, Building2, CheckCircle2, Clock, FileText, Settings } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function CompanyDashboardPage() {
  const { user } = useAuth()
  const company = user?.company

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Building2 className="h-3.5 w-3.5" />
            Dasbor Perusahaan
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {company?.name || user?.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola profil perusahaan, lowongan pekerjaan, dan daftar pelamar dari satu tempat.
          </p>
        </div>

        <Link
          to="/profil"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <Settings className="h-4 w-4" />
          Edit Profil Perusahaan
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Status Verifikasi</span>
            {company?.is_verified ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            ) : (
              <Clock className="h-5 w-5 text-amber-500" />
            )}
          </div>
          <p className="mt-3 text-lg font-bold text-slate-900">
            {company?.is_verified ? 'Terverifikasi' : 'Menunggu Verifikasi'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Lengkapi profil perusahaan agar proses verifikasi Admin lebih cepat.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Lowongan Aktif</span>
            <Briefcase className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-lg font-bold text-slate-900">0</p>
          <p className="mt-1 text-xs text-slate-500">
            Fitur pembuatan dan pengelolaan lowongan akan hadir pada Tahap 3.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Pelamar Masuk</span>
            <FileText className="h-5 w-5 text-indigo-600" />
          </div>
          <p className="mt-3 text-lg font-bold text-slate-900">0</p>
          <p className="mt-1 text-xs text-slate-500">
            Seleksi pelamar dan ulas CV akan tersedia pada Tahap 4.
          </p>
        </div>
      </div>
    </main>
  )
}

export default CompanyDashboardPage
