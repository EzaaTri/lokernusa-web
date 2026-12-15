import { Link } from 'react-router-dom'
import { Briefcase, Building2, CheckCircle2, Clock, Plus, Search, Settings, Users } from 'lucide-react'
import CompanyJobRow from '../components/company/CompanyJobRow'
import { useCompanyDashboard } from '../hooks/useCompanyDashboard'

function CompanyDashboardPage() {
  const state = useCompanyDashboard()
  const { company, user, stats } = state

  return (
    <main className="page-container">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Building2 className="h-3.5 w-3.5" />
            Dasbor Perusahaan
          </span>
          <h1 className="page-title mt-3">{company?.name || user?.name}</h1>
          <p className="page-subtitle">
            Kelola lowongan pekerjaan aktif, pelamar masuk, serta profil perusahaan Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/perusahaan/pelamar" className="ui-btn-secondary shadow-sm">
            <Users className="h-4 w-4 text-blue-600" />
            Kelola Pelamar
          </Link>
          <Link to="/profil" className="ui-btn-secondary shadow-sm">
            <Settings className="h-4 w-4" />
            Profil & Logo
          </Link>
          <Link to="/perusahaan/lowongan/buat" className="ui-btn-primary">
            <Plus className="h-4 w-4" />
            Buat Lowongan
          </Link>
        </div>
      </div>

      {state.flashMessage ? (
        <div className="ui-alert-success mt-6">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {state.flashMessage}
          </span>
          <button type="button" onClick={() => state.setFlashMessage('')} className="text-xs font-semibold hover:underline">
            Tutup
          </button>
        </div>
      ) : null}

      {state.errorMessage ? <div className="ui-alert-error mt-6">{state.errorMessage}</div> : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="ui-stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Status Perusahaan</span>
            {company?.is_verified ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <Clock className="h-5 w-5 text-amber-500" />}
          </div>
          <p className="mt-3 text-lg font-bold text-slate-900">
            {company?.is_verified ? 'Terverifikasi' : 'Menunggu Verifikasi'}
          </p>
        </div>

        <div className="ui-stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Lowongan Aktif</span>
            <Briefcase className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {stats.published_jobs}
            <span className="ml-1.5 text-xs font-normal text-slate-500">dari {stats.total_jobs} total</span>
          </p>
        </div>

        <Link to="/perusahaan/pelamar" className="ui-stat-card transition hover:border-blue-300">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Total Pelamar</span>
            <Users className="h-5 w-5 text-indigo-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{stats.total_applications}</p>
        </Link>

        <Link to="/perusahaan/pelamar?status=submitted" className="ui-stat-card transition hover:border-blue-300">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Menunggu Ditinjau</span>
            <Clock className="h-5 w-5 text-amber-500" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{stats.pending_applications}</p>
        </Link>
      </div>

      <section className="ui-card mt-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Daftar Lowongan Perusahaan</h2>
            <p className="text-xs text-slate-500">
              Pantau jumlah pelamar, ubah status, perbarui informasi, atau hapus lowongan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={state.searchTerm}
                onChange={(e) => state.setSearchTerm(e.target.value)}
                placeholder="Cari lowongan saya..."
                className="ui-input-icon py-2 pl-9"
              />
            </div>

            <select
              value={state.statusFilter}
              onChange={(e) => state.setStatusFilter(e.target.value)}
              className="ui-input w-auto py-2"
            >
              <option value="">Semua Status</option>
              <option value="published">Aktif</option>
              <option value="draft">Draf</option>
              <option value="closed">Ditutup</option>
            </select>
          </div>
        </div>

        {state.loading ? (
          <div className="mt-5 space-y-3">
            {[1, 2, 3].map((row) => (
              <div key={row} className="h-20 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        ) : state.jobs.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium text-slate-700">Belum ada lowongan pada filter ini.</p>
            <Link to="/perusahaan/lowongan/buat" className="ui-btn-primary mt-4">
              <Plus className="h-4 w-4" />
              Buat Lowongan Pertama
            </Link>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-slate-100">
            {state.jobs.map((job) => (
              <CompanyJobRow
                key={job.id}
                job={job}
                confirmDelete={state.confirmDeleteId === job.id}
                deleting={state.deletingId === job.id}
                onRequestDelete={state.setConfirmDeleteId}
                onCancelDelete={() => state.setConfirmDeleteId(null)}
                onConfirmDelete={state.handleDelete}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default CompanyDashboardPage
