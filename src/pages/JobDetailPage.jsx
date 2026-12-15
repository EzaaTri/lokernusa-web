import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  MapPin,
  Send,
  Upload,
  Wallet,
} from 'lucide-react'
import JobCard from '../components/JobCard'
import { useAuth } from '../context/AuthContext'
import { applicationService } from '../services/applicationService'
import { jobService } from '../services/jobService'
import { getApplicationStatusMeta } from '../utils/applicationFormatters'
import {
  formatIndonesianDate,
  formatSalaryRange,
  getCompanyInitials,
  getEmploymentTypeLabel,
  getWorkModeLabel,
} from '../utils/jobFormatters'

function JobDetailPage() {
  const { slug } = useParams()
  const { user, isAuthenticated } = useAuth()
  const cvInputRef = useRef(null)

  const [job, setJob] = useState(null)
  const [relatedJobs, setRelatedJobs] = useState([])
  const [myApplication, setMyApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [cvFile, setCvFile] = useState(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [portfolioUrl, setPortfolioUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [applySuccess, setApplySuccess] = useState('')
  const [applyError, setApplyError] = useState('')
  const [applyFieldErrors, setApplyFieldErrors] = useState({})
  const [openingCv, setOpeningCv] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    setApplySuccess('')
    setApplyError('')
    setApplyFieldErrors({})
    setCvFile(null)
    setCoverLetter('')
    setPortfolioUrl('')

    jobService
      .getPublicJobDetail(slug)
      .then((data) => {
        if (!active) return
        setJob(data.job)
        setRelatedJobs(data.related_jobs || [])
        setMyApplication(data.my_application || null)
      })
      .catch((err) => {
        if (!active) return
        setJob(null)
        setError(
          err.response?.data?.message || 'Lowongan pekerjaan tidak ditemukan atau sudah ditutup.'
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  const handleCvSelect = (event) => {
    const file = event.target.files?.[0] || null
    setCvFile(file)
    setApplyFieldErrors((prev) => ({ ...prev, cv: undefined }))
    setApplyError('')
  }

  const handleApplySubmit = async (event) => {
    event.preventDefault()
    if (!cvFile) {
      setApplyFieldErrors({ cv: ['Silakan pilih file CV berformat PDF terlebih dahulu.'] })
      return
    }

    setSubmitting(true)
    setApplySuccess('')
    setApplyError('')
    setApplyFieldErrors({})

    const formData = new FormData()
    formData.append('cv', cvFile)
    if (coverLetter.trim()) {
      formData.append('cover_letter', coverLetter.trim())
    }
    if (portfolioUrl.trim()) {
      formData.append('portfolio_url', portfolioUrl.trim())
    }

    try {
      const data = await applicationService.applyJob(slug, formData)
      setMyApplication(data.application)
      setApplySuccess(data.message || 'Lamaran pekerjaan berhasil dikirim.')
      setCvFile(null)
      setCoverLetter('')
      setPortfolioUrl('')
      if (cvInputRef.current) {
        cvInputRef.current.value = ''
      }
    } catch (err) {
      const responseData = err.response?.data
      setApplyFieldErrors(responseData?.errors || {})
      setApplyError(responseData?.message || 'Gagal mengirim lamaran pekerjaan.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleOpenMyCv = async () => {
    if (!myApplication) return
    setOpeningCv(true)
    setApplyError('')
    try {
      await applicationService.openCvPdf(myApplication.id, myApplication.cv_original_name)
    } catch {
      setApplyError('Gagal membuka file CV.')
    } finally {
      setOpeningCv(false)
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="h-80 animate-pulse rounded-3xl border border-slate-200 bg-white p-8" />
      </main>
    )
  }

  if (error || !job) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">Lowongan Tidak Tersedia</h1>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
          <Link
            to="/lowongan"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Lowongan
          </Link>
        </div>
      </main>
    )
  }

  const company = job.company
  const appliedStatusMeta = myApplication ? getApplicationStatusMeta(myApplication.status) : null

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        to="/lowongan"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Daftar Lowongan
      </Link>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start gap-4">
              {company?.logo_url ? (
                <img
                  src={company.logo_url}
                  alt={company.name}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-slate-200 bg-white object-contain p-1.5"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-lg font-bold text-blue-700">
                  {getCompanyInitials(company?.name)}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {job.category?.name ? (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {job.category.name}
                    </span>
                  ) : null}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {getEmploymentTypeLabel(job.employment_type)}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    {getWorkModeLabel(job.work_mode)}
                  </span>
                </div>

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {job.title}
                </h1>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                  <span className="font-medium text-slate-800">{company?.name}</span>
                  {company?.is_verified ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Terverifikasi
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <MapPin className="h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs text-slate-500">Lokasi Kerja</p>
                  <p className="text-sm font-semibold text-slate-900">{job.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <Wallet className="h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs text-slate-500">Estimasi Gaji</p>
                  <p className="text-sm font-semibold text-slate-900">{formatSalaryRange(job)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <Calendar className="h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs text-slate-500">Batas Lamaran</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatIndonesianDate(job.deadline)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <Clock className="h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs text-slate-500">Ditayangkan</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatIndonesianDate(job.published_at || job.created_at)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-lg font-bold text-slate-900">Deskripsi Pekerjaan</h2>
            <div className="mt-3 text-sm leading-relaxed whitespace-pre-line text-slate-700">
              {job.description}
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <h2 className="text-lg font-bold text-slate-900">Kualifikasi dan Persyaratan</h2>
              <div className="mt-3 text-sm leading-relaxed whitespace-pre-line text-slate-700">
                {job.requirements}
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Lamar Posisi Ini</h2>

            {!isAuthenticated ? (
              <div className="mt-3 space-y-2.5">
                <p className="text-sm text-slate-600">
                  Masuk sebagai Pelamar untuk mengunggah CV dan melamar posisi ini.
                </p>
                <Link
                  to="/masuk"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <Send className="h-4 w-4" />
                  Masuk untuk Melamar
                </Link>
                <Link
                  to="/daftar"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Daftar Akun Pelamar
                </Link>
              </div>
            ) : user?.role !== 'pelamar' ? (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
                Fitur mengirim lamaran hanya tersedia untuk akun dengan peran Pelamar.
              </div>
            ) : myApplication ? (
              <div className="mt-4 space-y-3">
                {applySuccess ? (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{applySuccess}</span>
                  </div>
                ) : null}

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-600">Status Lamaran Anda</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${appliedStatusMeta?.badgeClass}`}
                    >
                      {appliedStatusMeta?.label}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    CV terunggah: {myApplication.cv_original_name}
                  </p>
                  {myApplication.company_notes ? (
                    <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-900">
                      <p className="font-semibold text-blue-700">Catatan Perusahaan</p>
                      <p className="mt-1 whitespace-pre-line">{myApplication.company_notes}</p>
                    </div>
                  ) : null}
                </div>

                {applyError ? (
                  <p className="text-xs text-rose-600">{applyError}</p>
                ) : null}

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    disabled={openingCv}
                    onClick={handleOpenMyCv}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                  >
                    <FileText className="h-4 w-4 text-blue-600" />
                    {openingCv ? 'Membuka CV...' : 'Lihat CV Saya'}
                  </button>
                  <Link
                    to="/lamaran-saya"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                  >
                    Kelola di Lamaran Saya
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="mt-4 space-y-4">
                {applyError ? (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                    {applyError}
                  </div>
                ) : null}

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Unggah CV berformat PDF maksimal 5 MB
                  </label>
                  <input
                    ref={cvInputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleCvSelect}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => cvInputRef.current?.click()}
                    className="mt-1.5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/40"
                  >
                    <Upload className="h-4 w-4 text-blue-600" />
                    <span className="truncate">
                      {cvFile ? cvFile.name : 'Pilih file CV PDF'}
                    </span>
                  </button>
                  {applyFieldErrors.cv ? (
                    <p className="mt-1 text-xs text-rose-600">{applyFieldErrors.cv[0]}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="cover_letter"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Surat Lamaran Singkat
                  </label>
                  <textarea
                    id="cover_letter"
                    rows={4}
                    value={coverLetter}
                    onChange={(event) => setCoverLetter(event.target.value)}
                    placeholder="Perkenalkan diri Anda dan alasan cocok untuk posisi ini."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  />
                  {applyFieldErrors.cover_letter ? (
                    <p className="mt-1 text-xs text-rose-600">{applyFieldErrors.cover_letter[0]}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="portfolio_url"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Tautan Portofolio atau GitHub
                  </label>
                  <input
                    id="portfolio_url"
                    type="url"
                    value={portfolioUrl}
                    onChange={(event) => setPortfolioUrl(event.target.value)}
                    placeholder="https://github.com/username"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                  />
                  {applyFieldErrors.portfolio_url ? (
                    <p className="mt-1 text-xs text-rose-600">{applyFieldErrors.portfolio_url[0]}</p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Mengirim Lamaran...' : 'Kirim Lamaran'}
                </button>
              </form>
            )}
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Building2 className="h-4 w-4 text-blue-600" />
              <h2>Tentang Perusahaan</h2>
            </div>

            <div className="mt-4 flex items-center gap-3">
              {company?.logo_url ? (
                <img
                  src={company.logo_url}
                  alt={company.name}
                  className="h-12 w-12 rounded-xl border border-slate-200 bg-white object-contain p-1"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                  {getCompanyInitials(company?.name)}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-slate-900">{company?.name}</p>
                <p className="text-xs text-slate-500">
                  {company?.industry || 'Industri belum diisi'}
                </p>
              </div>
            </div>

            {company?.description ? (
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{company.description}</p>
            ) : null}

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
              {company?.location ? (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <span>{company.location}</span>
                </div>
              ) : null}
              {company?.website ? (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-slate-400" />
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-blue-600 hover:underline"
                  >
                    {company.website}
                  </a>
                </div>
              ) : null}
            </div>
          </section>
        </aside>
      </div>

      {relatedJobs.length > 0 ? (
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">Lowongan Serupa</h2>
            </div>
            <Link
              to={`/lowongan?category=${job.category?.slug || ''}`}
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Lihat semua
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedJobs.map((related) => (
              <JobCard key={related.id} job={related} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  )
}

export default JobDetailPage
