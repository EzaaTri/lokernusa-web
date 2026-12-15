import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  MapPin,
  MessageSquare,
  Trash2,
} from 'lucide-react'
import { applicationService } from '../services/applicationService'
import {
  APPLICATION_STATUS_OPTIONS,
  getApplicationStatusMeta,
} from '../utils/applicationFormatters'
import { formatIndonesianDate, getCompanyInitials } from '../utils/jobFormatters'

function MyApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [flashMessage, setFlashMessage] = useState('')
  const [confirmCancelId, setConfirmCancelId] = useState(null)
  const [cancelingId, setCancelingId] = useState(null)
  const [openingCvId, setOpeningCvId] = useState(null)

  const loadApplications = useCallback(async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const data = await applicationService.getMyApplications({
        status: statusFilter,
        page,
        per_page: 10,
      })
      setApplications(data.data || [])
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 })
    } catch {
      setErrorMessage('Gagal memuat daftar lamaran Anda.')
    } finally {
      setLoading(false)
    }
  }, [statusFilter, page])

  useEffect(() => {
    loadApplications()
  }, [loadApplications])

  const handleOpenCv = async (application) => {
    setOpeningCvId(application.id)
    setErrorMessage('')
    try {
      await applicationService.openCvPdf(application.id, application.cv_original_name)
    } catch {
      setErrorMessage('Gagal membuka file CV. Pastikan Anda masih masuk dan file tersedia.')
    } finally {
      setOpeningCvId(null)
    }
  }

  const handleCancel = async (applicationId) => {
    setCancelingId(applicationId)
    setErrorMessage('')
    setFlashMessage('')
    try {
      const data = await applicationService.cancelApplication(applicationId)
      setFlashMessage(data.message || 'Lamaran berhasil dibatalkan.')
      setConfirmCancelId(null)
      await loadApplications()
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Gagal membatalkan lamaran.')
    } finally {
      setCancelingId(null)
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Lamaran Saya
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pantau perkembangan status lamaran, catatan dari perusahaan, dan berkas CV yang Anda
            kirimkan.
          </p>
        </div>

        <Link
          to="/lowongan"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Briefcase className="h-4 w-4" />
          Cari Lowongan Lain
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setStatusFilter('')
              setPage(1)
            }}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              statusFilter === ''
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            Semua
          </button>
          {APPLICATION_STATUS_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setStatusFilter(option.value)
                setPage(1)
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                statusFilter === option.value
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500">Total: {meta.total} lamaran</span>
      </div>

      {flashMessage ? (
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {flashMessage}
          </span>
          <button
            type="button"
            onClick={() => setFlashMessage('')}
            className="text-xs font-semibold hover:underline"
          >
            Tutup
          </button>
        </div>
      ) : null}

      {errorMessage ? (
        <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {errorMessage}
        </div>
      ) : null}

      {loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white p-6" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <FileText className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Belum ada lamaran pada filter ini
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Jelajahi lowongan aktif dan kirimkan CV terbaik Anda sekarang.
          </p>
          <Link
            to="/lowongan"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Lihat Lowongan Pekerjaan
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {applications.map((application) => {
            const job = application.job_vacancy
            const company = job?.company
            const statusMeta = getApplicationStatusMeta(application.status)

            return (
              <article
                key={application.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    {company?.logo_url ? (
                      <img
                        src={company.logo_url}
                        alt={company.name}
                        className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-1"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                        {getCompanyInitials(company?.name)}
                      </div>
                    )}

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {job?.slug ? (
                          <Link
                            to={`/lowongan/${job.slug}`}
                            className="text-base font-bold text-slate-900 hover:text-blue-600"
                          >
                            {job.title}
                          </Link>
                        ) : (
                          <span className="text-base font-bold text-slate-900">
                            {job?.title || 'Lowongan'}
                          </span>
                        )}
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}
                        >
                          {statusMeta.label}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-slate-600">{company?.name || '-'}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        {job?.location ? (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {job.location}
                          </span>
                        ) : null}
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          Dikirim: {formatIndonesianDate(application.created_at)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={openingCvId === application.id}
                      onClick={() => handleOpenCv(application)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      <FileText className="h-3.5 w-3.5 text-blue-600" />
                      {openingCvId === application.id ? 'Membuka...' : 'Lihat CV'}
                    </button>

                    {application.status === 'submitted' ? (
                      confirmCancelId === application.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={cancelingId === application.id}
                            onClick={() => handleCancel(application.id)}
                            className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
                          >
                            {cancelingId === application.id ? 'Membatalkan...' : 'Ya, Batalkan'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmCancelId(null)}
                            className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                          >
                            Tidak
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(application.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Batalkan
                        </button>
                      )
                    ) : null}
                  </div>
                </div>

                {application.cover_letter ? (
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                    <p className="text-xs font-semibold text-slate-500">Surat Lamaran Anda</p>
                    <p className="mt-1 whitespace-pre-line">{application.cover_letter}</p>
                  </div>
                ) : null}

                {application.portfolio_url ? (
                  <div className="mt-3 flex items-center gap-2 text-xs">
                    <Globe className="h-3.5 w-3.5 text-slate-400" />
                    <a
                      href={application.portfolio_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline"
                    >
                      {application.portfolio_url}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ) : null}

                {application.company_notes ? (
                  <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-900">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Catatan dari Perusahaan</span>
                    </div>
                    <p className="mt-1 whitespace-pre-line">{application.company_notes}</p>
                  </div>
                ) : null}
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

export default MyApplicationsPage
