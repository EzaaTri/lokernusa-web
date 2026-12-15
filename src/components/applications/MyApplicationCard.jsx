import { Link } from 'react-router-dom'
import { Calendar, ExternalLink, FileText, Globe, MapPin, MessageSquare, Trash2 } from 'lucide-react'
import { getApplicationStatusMeta } from '../../utils/applicationFormatters'
import { formatIndonesianDate, getCompanyInitials } from '../../utils/jobFormatters'
import InterviewScheduleBox from './InterviewScheduleBox'

function MyApplicationCard({
  application,
  openingCv,
  confirmCancel,
  canceling,
  onOpenCv,
  onRequestCancel,
  onAbortCancel,
  onConfirmCancel,
}) {
  const job = application.job_vacancy
  const company = job?.company
  const statusMeta = getApplicationStatusMeta(application.status)

  return (
    <article className="ui-card">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          {company?.logo_url ? (
            <img src={company.logo_url} alt={company.name} className="company-logo-img h-12 w-12" />
          ) : (
            <div className="company-logo-fallback h-12 w-12 text-sm">
              {getCompanyInitials(company?.name)}
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-center gap-2">
              {job?.slug ? (
                <Link to={`/lowongan/${job.slug}`} className="font-display text-base font-semibold text-foreground hover:text-primary">
                  {job.title}
                </Link>
              ) : (
                <span className="text-base font-bold text-slate-900">{job?.title || 'Lowongan'}</span>
              )}
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}>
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
            disabled={openingCv}
            onClick={() => onOpenCv(application)}
            className="ui-btn-secondary px-3.5 py-2 text-xs"
          >
            <FileText className="size-3.5 text-primary" />
            {openingCv ? 'Membuka...' : 'Lihat CV'}
          </button>

          {application.status === 'submitted' ? (
            confirmCancel ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={canceling}
                  onClick={() => onConfirmCancel(application.id)}
                  className="ui-btn-danger py-2"
                >
                  {canceling ? 'Membatalkan...' : 'Ya, Batalkan'}
                </button>
                <button
                  type="button"
                  onClick={onAbortCancel}
                  className="ui-btn-secondary px-2.5 py-2 text-xs"
                >
                  Tidak
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onRequestCancel(application.id)}
                className="ui-btn-danger-soft"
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

      {(() => {
        const links =
          application.portfolio_links?.length > 0
            ? application.portfolio_links
            : application.portfolio_url
              ? [{ label: 'Portofolio', url: application.portfolio_url }]
              : []
        if (links.length === 0) return null
        return (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {links.map((link, idx) => (
              <a
                key={`${link.url}-${idx}`}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-primary transition hover:border-primary/35 hover:bg-primary-soft"
              >
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                <span>{link.label || 'Tautan'}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        )
      })()}

      <InterviewScheduleBox application={application} />

      {application.company_notes ? (
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary-soft/60 p-4 text-sm text-foreground">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary-deep">
            <MessageSquare className="size-3.5" />
            <span>Catatan dari Perusahaan</span>
          </div>
          <p className="mt-1 whitespace-pre-line text-body-ink">{application.company_notes}</p>
        </div>
      ) : null}
    </article>
  )
}

export default MyApplicationCard
