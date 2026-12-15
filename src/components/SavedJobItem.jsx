import { Link } from 'react-router-dom'
import { AlertCircle, Calendar, ExternalLink, MapPin, Trash2, Wallet } from 'lucide-react'
import {
  formatIndonesianDate,
  formatSalaryRange,
  getCompanyInitials,
  getEmploymentTypeLabel,
  getWorkModeLabel,
} from '../utils/jobFormatters'

function SavedJobItem({ item, removing, onRemove }) {
  const job = item.job_vacancy
  const company = job?.company
  const unavailableLabel =
    item.unavailable_reason === 'expired'
      ? 'Batas Lamaran Lewat'
      : item.unavailable_reason === 'closed'
        ? 'Lowongan Ditutup'
        : ''

  return (
    <article className="ui-card-compact flex flex-wrap items-start justify-between gap-4">
      <div className="flex min-w-0 flex-1 items-start gap-3.5">
        {company?.logo_url ? (
          <img src={company.logo_url} alt={company.name} className="company-logo-img h-12 w-12" />
        ) : (
          <div className="company-logo-fallback h-12 w-12 text-sm">
            {getCompanyInitials(company?.name)}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {item.is_available && job?.slug ? (
              <Link
                to={`/lowongan/${job.slug}`}
                className="font-display text-base font-semibold text-foreground hover:text-primary"
              >
                {job.title}
              </Link>
            ) : (
              <span className="text-base font-bold text-slate-500">
                {job?.title || 'Lowongan tidak tersedia'}
              </span>
            )}

            {unavailableLabel ? (
              <span
                className={`inline-flex items-center gap-1 ${
                  item.unavailable_reason === 'expired' ? 'ui-badge-amber' : 'ui-badge-rose'
                }`}
              >
                <AlertCircle className="h-3 w-3" />
                {unavailableLabel}
              </span>
            ) : null}
          </div>

          <p className="mt-0.5 text-sm text-slate-600">{company?.name || '-'}</p>

          {job ? (
            <>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {job.category?.name ? <span className="ui-badge-blue">{job.category.name}</span> : null}
                <span className="ui-badge-slate">{getEmploymentTypeLabel(job.employment_type)}</span>
                <span className="ui-badge-emerald">{getWorkModeLabel(job.work_mode)}</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                  <Wallet className="h-3.5 w-3.5 text-slate-400" />
                  {formatSalaryRange(job)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Batas: {formatIndonesianDate(job.deadline)}
                </span>
              </div>
            </>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {item.is_available && job?.slug ? (
          <Link to={`/lowongan/${job.slug}`} className="ui-btn-secondary px-3.5 py-2 text-xs">
            <ExternalLink className="h-3.5 w-3.5" />
            Lihat Detail
          </Link>
        ) : null}

        <button
          type="button"
          disabled={removing}
          onClick={() => onRemove(item.id)}
          className="ui-btn-danger-soft"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {removing ? 'Menghapus...' : 'Hapus'}
        </button>
      </div>
    </article>
  )
}

export default SavedJobItem
