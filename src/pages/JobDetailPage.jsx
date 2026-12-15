import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, Briefcase, Calendar, CheckCircle2, Clock, MapPin, Wallet } from 'lucide-react'
import BookmarkButton from '../components/BookmarkButton'
import CompanyInfoCard from '../components/CompanyInfoCard'
import JobApplyCard from '../components/JobApplyCard'
import JobCard from '../components/JobCard'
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
  const location = useLocation()
  const appliedSuccess = location.state?.appliedSuccess || ''

  const [job, setJob] = useState(null)
  const [relatedJobs, setRelatedJobs] = useState([])
  const [myApplication, setMyApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')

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
        setError(err.response?.data?.message || 'Lowongan pekerjaan tidak ditemukan atau sudah ditutup.')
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
      <main className="page-container">
        <div className="h-80 animate-pulse rounded-3xl border border-slate-200 bg-white" />
      </main>
    )
  }

  if (error || !job) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <div className="ui-card">
          <h1 className="text-xl font-bold text-slate-900">Lowongan Tidak Tersedia</h1>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
          <Link to="/lowongan" className="ui-btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Lowongan
          </Link>
        </div>
      </main>
    )
  }

  const company = job.company

  return (
    <main className="page-container">
      <Link to="/lowongan" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Daftar Lowongan
      </Link>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="ui-card">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 flex-1 items-start gap-4">
                {company?.logo_url ? (
                  <img src={company.logo_url} alt={company.name} className="company-logo-img h-16 w-16 p-1.5" />
                ) : (
                  <div className="company-logo-fallback h-16 w-16 text-lg">
                    {getCompanyInitials(company?.name)}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {job.category?.name ? <span className="ui-badge-blue">{job.category.name}</span> : null}
                    <span className="ui-badge-slate">{getEmploymentTypeLabel(job.employment_type)}</span>
                    <span className="ui-badge-emerald">{getWorkModeLabel(job.work_mode)}</span>
                  </div>

                  <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {job.title}
                  </h1>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    {company?.slug ? (
                      <Link to={`/perusahaan/${company.slug}`} className="font-medium text-body-ink hover:text-primary hover:underline">
                        {company.name}
                      </Link>
                    ) : (
                      <span className="font-medium text-body-ink">{company?.name}</span>
                    )}
                    {company?.is_verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-primary/15 bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary-deep">
                        <CheckCircle2 className="size-3.5" />
                        Terverifikasi
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              <BookmarkButton slug={job.slug} initialSaved={job.is_saved} variant="button" />
            </div>

            <div className="mt-6 grid gap-3 border-t border-border/80 pt-6 sm:grid-cols-2">
              <div className="ui-info-tile">
                <MapPin className="size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Lokasi Kerja</p>
                  <p className="text-sm font-semibold text-foreground">{job.location}</p>
                </div>
              </div>

              <div className="ui-info-tile">
                <Wallet className="size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Estimasi Gaji</p>
                  <p className="tabular-figures text-sm font-semibold text-foreground">{formatSalaryRange(job)}</p>
                </div>
              </div>

              <div className="ui-info-tile">
                <Calendar className="size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Batas Lamaran</p>
                  <p className="tabular-figures text-sm font-semibold text-foreground">{formatIndonesianDate(job.deadline)}</p>
                </div>
              </div>

              <div className="ui-info-tile">
                <Clock className="size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Ditayangkan</p>
                  <p className="tabular-figures text-sm font-semibold text-foreground">
                    {formatIndonesianDate(job.published_at || job.created_at)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="ui-card">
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
          <JobApplyCard slug={slug} myApplication={myApplication} appliedSuccess={appliedSuccess} />
          <CompanyInfoCard company={company} />
        </aside>
      </div>

      {relatedJobs.length > 0 ? (
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="size-5 text-primary" />
              <h2 className="font-display text-xl font-semibold text-foreground">Lowongan Serupa</h2>
            </div>
            <Link to={`/lowongan?category=${job.category?.slug || ''}`} className="text-sm font-semibold text-primary hover:text-primary-deep hover:underline">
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
