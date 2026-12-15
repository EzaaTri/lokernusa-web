import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  Send,
  Wallet,
} from 'lucide-react'
import JobCard from '../components/JobCard'
import { useAuth } from '../context/AuthContext'
import { jobService } from '../services/jobService'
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

  const [job, setJob] = useState(null)
  const [relatedJobs, setRelatedJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [applyNotice, setApplyNotice] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    setApplyNotice(false)

    jobService
      .getPublicJobDetail(slug)
      .then((data) => {
        if (!active) return
        setJob(data.job)
        setRelatedJobs(data.related_jobs || [])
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
            <h2 className="text-base font-bold text-slate-900">Tertarik dengan posisi ini?</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Pastikan profil Anda lengkap sebelum mengirimkan lamaran kepada perusahaan.
            </p>

            {!isAuthenticated ? (
              <div className="mt-5 space-y-2.5">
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
            ) : user?.role === 'pelamar' ? (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setApplyNotice(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <Send className="h-4 w-4" />
                  Lamar Pekerjaan
                </button>
                {applyNotice ? (
                  <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-relaxed text-blue-800">
                    Formulir lamar pekerjaan beserta unggah CV berformat PDF akan diaktifkan pada
                    Tahap 4.
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
                Fitur melamar pekerjaan hanya tersedia untuk akun dengan peran Pelamar.
              </div>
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
