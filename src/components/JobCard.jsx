import { Link } from 'react-router-dom'
import { Briefcase, Calendar, CheckCircle2, MapPin, Wallet } from 'lucide-react'
import {
  formatIndonesianDate,
  formatSalaryRange,
  getCompanyInitials,
  getEmploymentTypeLabel,
  getWorkModeLabel,
} from '../utils/jobFormatters'
import BookmarkButton from './BookmarkButton'

function JobCard({ job }) {
  const company = job?.company
  const category = job?.category

  return (
    <Link to={`/lowongan/${job.slug}`} className="group ui-card-interactive">
      <div>
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            {company?.logo_url ? (
              <img src={company.logo_url} alt={company.name} className="company-logo-img h-12 w-12" />
            ) : (
              <div className="company-logo-fallback h-12 w-12 text-sm">
                {getCompanyInitials(company?.name)}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h3 className="line-clamp-2 text-base font-semibold text-slate-900 transition group-hover:text-blue-600">
                {job.title}
              </h3>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <span className="truncate">{company?.name || 'Perusahaan'}</span>
                {company?.is_verified ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" title="Perusahaan Terverifikasi" />
                ) : null}
              </div>
            </div>
          </div>

          <BookmarkButton slug={job.slug} initialSaved={job.is_saved} variant="icon" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {category?.name ? <span className="ui-badge-blue">{category.name}</span> : null}
          <span className="ui-badge-slate">{getEmploymentTypeLabel(job.employment_type)}</span>
          <span className="ui-badge-emerald">{getWorkModeLabel(job.work_mode)}</span>
        </div>

        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="font-medium text-slate-800">{formatSalaryRange(job)}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-slate-400" />
          Batas: {formatIndonesianDate(job.deadline)}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-blue-600 group-hover:underline">
          <Briefcase className="h-3.5 w-3.5" />
          Lihat Detail
        </span>
      </div>
    </Link>
  )
}

export default JobCard
