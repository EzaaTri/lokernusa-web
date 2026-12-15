import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Save,
  Search,
  Users,
} from 'lucide-react'
import { applicationService } from '../services/applicationService'
import {
  APPLICATION_STATUS_OPTIONS,
  getApplicationStatusMeta,
} from '../utils/applicationFormatters'
import { formatIndonesianDate } from '../utils/jobFormatters'

function CompanyApplicantsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [applications, setApplications] = useState([])
  const [companyJobs, setCompanyJobs] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })

  const [jobFilter, setJobFilter] = useState(searchParams.get('job_vacancy_id') || '')
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '')
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [draftEdits, setDraftEdits] = useState({})
  const [savingId, setSavingId] = useState(null)
  const [savedId, setSavedId] = useState(null)
  const [openingCvId, setOpeningCvId] = useState(null)

  const loadApplicants = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const data = await applicationService.getCompanyApplications({
        job_vacancy_id: jobFilter,
        status: statusFilter,
        search: searchTerm.trim(),
        page,
        per_page: 10,
      })
      const list = data.data || []
      setApplications(list)
      setCompanyJobs(data.company_jobs || [])
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 })

      const initialDrafts = {}
      list.forEach((item) => {
        initialDrafts[item.id] = {
          status: item.status,
          company_notes: item.company_notes || '',
        }
      })
      setDraftEdits(initialDrafts)
    } catch {
      setErrorMessage('Gagal memuat daftar pelamar perusahaan.')
    } finally {
      setLoading(false)
    }
  }, [jobFilter, statusFilter, searchTerm, page])

  useEffect(() => {
    loadApplicants()
  }, [loadApplicants])

  const handleJobFilterChange = (value) => {
    setJobFilter(value)
    setPage(1)
    const nextParams = {}
    if (value) nextParams.job_vacancy_id = value
    if (statusFilter) nextParams.status = statusFilter
    setSearchParams(nextParams)
  }

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value)
    setPage(1)
    const nextParams = {}
    if (jobFilter) nextParams.job_vacancy_id = jobFilter
    if (value) nextParams.status = value
    setSearchParams(nextParams)
  }

  const handleDraftChange = (applicationId, field, value) => {
    setDraftEdits((prev) => ({
      ...prev,
      [applicationId]: {
        ...(prev[applicationId] || {}),
        [field]: value,
      },
    }))
    if (savedId === applicationId) {
      setSavedId(null)
    }
  }

  const handleSaveStatus = async (applicationId) => {
    const draft = draftEdits[applicationId]
    if (!draft) return

    setSavingId(applicationId)
    setErrorMessage('')
    setSavedId(null)

    try {
      const data = await applicationService.updateApplicationStatus(applicationId, {
        status: draft.status,
        company_notes: draft.company_notes || null,
      })
      setApplications((prev) =>
        prev.map((item) => (item.id === applicationId ? data.application : item))
      )
      setSavedId(applicationId)
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal memperbarui status lamaran.')
    } finally {
      setSavingId(null)
    }
  }

  const handleOpenCv = async (application) => {
    setOpeningCvId(application.id)
    setErrorMessage('')
    try {
      await applicationService.openCvPdf(application.id, application.cv_original_name)
    } catch {
      setErrorMessage('Gagal membuka file CV pelamar.')
    } finally {
      setOpeningCvId(null)
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        to="/perusahaan/dasbor"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Dasbor Perusahaan
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Kelola Pelamar Masuk
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Tinjau profil pelamar, buka berkas CV PDF, perbarui tahapan seleksi, dan kirim catatan
            kepada pelamar.
          </p>
        </div>
        <span className="rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
          Total: {meta.total} pelamar
        </span>
      </div>

      <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setPage(1)
              }}
              placeholder="Cari nama pelamar, email, atau judul lowongan..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={jobFilter}
              onChange={(event) => handleJobFilterChange(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              <option value="">Semua Lowongan</option>
              {companyJobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(event) => handleStatusFilterChange(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              <option value="">Semua Status</option>
              {APPLICATION_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {errorMessage ? (
        <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {errorMessage}
        </div>
      ) : null}

      {loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-48 animate-pulse rounded-3xl border border-slate-200 bg-white p-6" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Users className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Belum ada pelamar pada filter ini
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Pelamar yang mengirimkan CV ke lowongan Anda akan muncul secara otomatis di sini.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {applications.map((application) => {
            const applicant = application.applicant
            const job = application.job_vacancy
            const statusMeta = getApplicationStatusMeta(application.status)
            const draft = draftEdits[application.id] || {
              status: application.status,
              company_notes: application.company_notes || '',
            }
            const initials = applicant?.name
              ? applicant.name
                  .split(' ')
                  .slice(0, 2)
                  .map((p) => p[0]?.toUpperCase())
                  .join('')
              : 'PL'

            return (
              <article
                key={application.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-start gap-3.5">
                      {applicant?.avatar_url ? (
                        <img
                          src={applicant.avatar_url}
                          alt={applicant.name}
                          className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                          {initials}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-bold text-slate-900">
                            {applicant?.name || 'Pelamar'}
                          </h2>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}
                          >
                            {statusMeta.label}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-blue-700">
                          Posisi: {job?.title || '-'}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                          {applicant?.email ? (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3.5 w-3.5" />
                              {applicant.email}
                            </span>
                          ) : null}
                          {applicant?.phone ? (
                            <span className="inline-flex items-center gap-1">
                              <Phone className="h-3.5 w-3.5" />
                              {applicant.phone}
                            </span>
                          ) : null}
                          {applicant?.city ? (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {applicant.city}
                            </span>
                          ) : null}
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            Melamar: {formatIndonesianDate(application.created_at)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {applicant?.bio ? (
                      <p className="mt-4 text-sm text-slate-600">{applicant.bio}</p>
                    ) : null}

                    {application.cover_letter ? (
                      <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                        <p className="text-xs font-semibold text-slate-500">Surat Lamaran</p>
                        <p className="mt-1 whitespace-pre-line">{application.cover_letter}</p>
                      </div>
                    ) : null}

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        disabled={openingCvId === application.id}
                        onClick={() => handleOpenCv(application)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-60"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        {openingCvId === application.id
                          ? 'Membuka CV...'
                          : `Buka CV (${application.cv_original_name})`}
                      </button>

                      {application.portfolio_url ? (
                        <a
                          href={application.portfolio_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          <Globe className="h-3.5 w-3.5 text-slate-400" />
                          Portofolio
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-5">
                    <h3 className="text-sm font-bold text-slate-900">Keputusan Seleksi</h3>

                    <div className="mt-3 space-y-3">
                      <div>
                        <label
                          htmlFor={`status-${application.id}`}
                          className="block text-xs font-medium text-slate-600"
                        >
                          Tahap Status
                        </label>
                        <select
                          id={`status-${application.id}`}
                          value={draft.status}
                          onChange={(event) =>
                            handleDraftChange(application.id, 'status', event.target.value)
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        >
                          {APPLICATION_STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`notes-${application.id}`}
                          className="block text-xs font-medium text-slate-600"
                        >
                          Catatan untuk Pelamar
                        </label>
                        <textarea
                          id={`notes-${application.id}`}
                          rows={3}
                          value={draft.company_notes}
                          onChange={(event) =>
                            handleDraftChange(application.id, 'company_notes', event.target.value)
                          }
                          placeholder="Contoh: Jadwal wawancara hari Kamis pukul 10.00 WIB."
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        {savedId === application.id ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Tersimpan
                          </span>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          disabled={savingId === application.id}
                          onClick={() => handleSaveStatus(application.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
                        >
                          <Save className="h-3.5 w-3.5" />
                          {savingId === application.id ? 'Menyimpan...' : 'Simpan Status'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {meta.last_page > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-50"
          >
            Sebelumnya
          </button>
          <span className="text-sm text-slate-600">
            Halaman {meta.current_page} dari {meta.last_page}
          </span>
          <button
            type="button"
            disabled={page >= meta.last_page}
            onClick={() => setPage((prev) => prev + 1)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-50"
          >
            Berikutnya
          </button>
        </div>
      ) : null}
    </main>
  )
}

export default CompanyApplicantsPage
