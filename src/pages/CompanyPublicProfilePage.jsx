import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Briefcase, Building2, CheckCircle2, Globe, MapPin } from 'lucide-react'
import JobCard from '../components/JobCard'
import { jobService } from '../services/jobService'
import { getCompanyInitials } from '../utils/jobFormatters'

function CompanyPublicProfilePage() {
  const { slug } = useParams()
  const [company, setCompany] = useState(null)
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')

    jobService
      .getPublicCompanyProfile(slug)
      .then((data) => {
        if (!active) return
        setCompany(data.company)
        setJobs(data.jobs || [])
      })
      .catch((err) => {
        if (!active) return
        setCompany(null)
        setError(err.response?.data?.message || 'Profil perusahaan tidak ditemukan.')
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
        <div className="h-64 animate-pulse rounded-3xl border border-slate-200 bg-white" />
      </main>
    )
  }

  if (error || !company) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <div className="ui-card">
          <h1 className="text-xl font-bold text-slate-900">Perusahaan Tidak Ditemukan</h1>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
          <Link to="/lowongan" className="ui-btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Lowongan
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-container">
      <Link to="/lowongan" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Daftar Lowongan
      </Link>

      <section className="ui-card mt-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          {company.logo_url ? (
            <img src={company.logo_url} alt={company.name} className="company-logo-img h-20 w-20 p-2" />
          ) : (
            <div className="company-logo-fallback h-20 w-20 text-2xl">
              {getCompanyInitials(company.name)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="page-title">{company.name}</h1>
              {company.is_verified ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/15 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-deep">
                  <CheckCircle2 className="size-3.5" />
                  Perusahaan Terverifikasi
                </span>
              ) : null}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              {company.industry ? (
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-slate-400" />
                  {company.industry}
                </span>
              ) : null}
              {company.location ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {company.location}
                </span>
              ) : null}
              {company.website ? (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-w-0 items-center gap-1.5 break-all font-medium text-primary hover:text-primary-deep hover:underline"
                >
                  <Globe className="h-4 w-4 shrink-0" />
                  <span>{company.website}</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="w-fit shrink-0 rounded-xl border border-primary/15 bg-primary-soft/70 px-5 py-3 text-center">
            <p className="tabular-figures font-display text-2xl font-semibold text-primary-deep">{jobs.length}</p>
            <p className="text-xs font-medium text-primary-deep">Lowongan Aktif</p>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <h2 className="text-base font-bold text-slate-900">Tentang Perusahaan</h2>
          <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-slate-600">
            {company.description || 'Perusahaan belum menambahkan deskripsi lengkap.'}
          </p>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5 flex items-center gap-2">
          <Briefcase className="size-5 text-primary" />
          <h2 className="font-display text-xl font-semibold text-foreground">Lowongan Aktif dari {company.name}</h2>
        </div>

        {jobs.length === 0 ? (
          <div className="ui-card py-10 text-center text-sm text-slate-500">
            Saat ini perusahaan ini belum memiliki lowongan aktif yang dibuka.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default CompanyPublicProfilePage
