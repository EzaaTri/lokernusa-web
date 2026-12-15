import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileEdit,
  Plus,
  Search,
  Settings,
  Trash2,
  Users,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { jobService } from '../services/jobService'
import {
  formatIndonesianDate,
  formatSalaryRange,
  getEmploymentTypeLabel,
  getJobStatusMeta,
  getWorkModeLabel,
} from '../utils/jobFormatters'

function CompanyDashboardPage() {
  const { user } = useAuth()
  const location = useLocation()

  const [stats, setStats] = useState({
    total_jobs: 0,
    published_jobs: 0,
    draft_jobs: 0,
    closed_jobs: 0,
    total_applications: 0,
    pending_applications: 0,
  })
  const [company, setCompany] = useState(user?.company || null)
  const [jobs, setJobs] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [flashMessage, setFlashMessage] = useState(location.state?.flashMessage || '')
  const [errorMessage, setErrorMessage] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const [dashboardData, jobsData] = await Promise.all([
        jobService.getCompanyDashboard(),
        jobService.getCompanyJobs({
          status: statusFilter,
          search: searchTerm.trim(),
          per_page: 20,
        }),
      ])
      setStats(
        dashboardData.stats || {
          total_jobs: 0,
          published_jobs: 0,
          draft_jobs: 0,
          closed_jobs: 0,
          total_applications: 0,
          pending_applications: 0,
        }
      )
      if (dashboardData.company) {
        setCompany(dashboardData.company)
      }
      setJobs(jobsData.data || [])
    } catch {
      setErrorMessage('Gagal memuat data dasbor perusahaan.')
    } finally {
      setLoading(false)
    }
  }, [statusFilter, searchTerm])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleDelete = async (jobId) => {
    setDeletingId(jobId)
    setErrorMessage('')
    try {
      const data = await jobService.deleteCompanyJob(jobId)
      setFlashMessage(data.message || 'Lowongan pekerjaan berhasil dihapus.')
      setConfirmDeleteId(null)
      await loadData()
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal menghapus lowongan.')
    } finally {
      setDeletingId(null)
    }
  }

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
            Kelola lowongan pekerjaan aktif, pelamar masuk, serta profil perusahaan Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/perusahaan/pelamar"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Users className="h-4 w-4 text-blue-600" />
            Kelola Pelamar
          </Link>
          <Link
            to="/profil"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Settings className="h-4 w-4" />
            Profil & Logo
          </Link>
          <Link
            to="/perusahaan/lowongan/buat"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Buat Lowongan
          </Link>
        </div>
      </div>

      {flashMessage ? (
        <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {flashMessage}
          </span>
          <button
            type="button"
            onClick={() => setFlashMessage('')}
            className="text-xs font-semibold text-emerald-800 hover:underline"
          >
            Tutup
          </button>
        </div>
      ) : null}

      {errorMessage ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {errorMessage}
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Status Perusahaan</span>
            {company?.is_verified ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            ) : (
              <Clock className="h-5 w-5 text-amber-500" />
            )}
          </div>
          <p className="mt-3 text-lg font-bold text-slate-900">
            {company?.is_verified ? 'Terverifikasi' : 'Menunggu Verifikasi'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Lowongan Aktif</span>
            <Briefcase className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {stats.published_jobs}
            <span className="ml-1.5 text-xs font-normal text-slate-500">
              dari {stats.total_jobs} total
            </span>
          </p>
        </div>

        <Link
          to="/perusahaan/pelamar"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Total Pelamar</span>
            <Users className="h-5 w-5 text-indigo-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{stats.total_applications}</p>
        </Link>

        <Link
          to="/perusahaan/pelamar?status=submitted"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Menunggu Ditinjau</span>
            <Clock className="h-5 w-5 text-amber-500" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{stats.pending_applications}</p>
        </Link>
      </div>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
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
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Cari lowongan saya..."
                className="rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              <option value="">Semua Status</option>
              <option value="published">Aktif</option>
              <option value="draft">Draf</option>
              <option value="closed">Ditutup</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="mt-5 space-y-3">
            {[1, 2, 3].map((row) => (
              <div key={row} className="h-20 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              Belum ada lowongan pada filter ini.
            </p>
            <Link
              to="/perusahaan/lowongan/buat"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Buat Lowongan Pertama
            </Link>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-slate-100">
            {jobs.map((job) => {
              const statusMeta = getJobStatusMeta(job.status)
              return (
                <div
                  key={job.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-900">{job.title}</h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}
                      >
                        {statusMeta.label}
                      </span>
                      <Link
                        to={`/perusahaan/pelamar?job_vacancy_id=${job.id}`}
                        className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        <Users className="h-3 w-3" />
                        {job.applications_count || 0} Pelamar
                      </Link>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span>{job.category?.name || '-'}</span>
                      <span>{job.location}</span>
                      <span>{getEmploymentTypeLabel(job.employment_type)}</span>
                      <span>{getWorkModeLabel(job.work_mode)}</span>
                      <span className="font-medium text-slate-700">{formatSalaryRange(job)}</span>
                      <span>Batas: {formatIndonesianDate(job.deadline)}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {job.status === 'published' ? (
                      <Link
                        to={`/lowongan/${job.slug}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Lihat
                      </Link>
                    ) : null}

                    <Link
                      to={`/perusahaan/lowongan/${job.id}/edit`}
                      className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100"
                    >
                      <FileEdit className="h-3.5 w-3.5" />
                      Edit
                    </Link>

                    {confirmDeleteId === job.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={deletingId === job.id}
                          onClick={() => handleDelete(job.id)}
                          className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
                        >
                          {deletingId === job.id ? 'Menghapus...' : 'Ya, Hapus'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(job.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

export default CompanyDashboardPage
