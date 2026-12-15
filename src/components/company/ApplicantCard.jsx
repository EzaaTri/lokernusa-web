import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Save,
} from 'lucide-react'
import {
  APPLICATION_STATUS_OPTIONS,
  getApplicationStatusMeta,
  INTERVIEW_TYPE_OPTIONS,
} from '../../utils/applicationFormatters'
import { formatIndonesianDate } from '../../utils/jobFormatters'

function ApplicantCard({
  application,
  draft,
  saving,
  savedMessage,
  openingCv,
  onDraftChange,
  onSaveStatus,
  onOpenCv,
}) {
  const applicant = application.applicant
  const job = application.job_vacancy
  const statusMeta = getApplicationStatusMeta(application.status)
  const initials = applicant?.name
    ? applicant.name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')
    : 'PL'

  return (
    <article className="ui-card">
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
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {initials}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-base font-semibold text-foreground">{applicant?.name || 'Pelamar'}</h2>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}>
                  {statusMeta.label}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-primary-deep">Posisi: {job?.title || '-'}</p>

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

          {applicant?.bio ? <p className="mt-4 text-sm text-slate-600">{applicant.bio}</p> : null}

          {application.cover_letter ? (
            <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              <p className="text-xs font-semibold text-slate-500">Surat Lamaran</p>
              <p className="mt-1 whitespace-pre-line">{application.cover_letter}</p>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={openingCv}
              onClick={() => onOpenCv(application)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-2 text-xs font-semibold text-primary-deep transition hover:bg-primary-soft/80 disabled:opacity-60"
            >
              <FileText className="h-3.5 w-3.5" />
              {openingCv ? 'Membuka CV...' : `Buka CV (${application.cv_original_name})`}
            </button>

            {(application.portfolio_links?.length > 0
              ? application.portfolio_links
              : application.portfolio_url
                ? [{ label: 'Portofolio', url: application.portfolio_url }]
                : []
            ).map((link, idx) => (
              <a
                key={`${link.url}-${idx}`}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="ui-btn-secondary px-3.5 py-2 text-xs"
              >
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                {link.label || 'Portofolio'}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-5">
          <h3 className="text-sm font-bold text-slate-900">Keputusan Seleksi</h3>

          <div className="mt-3 space-y-3">
            <div>
              <label htmlFor={`status-${application.id}`} className="ui-label-xs">Tahap Status</label>
              <select
                id={`status-${application.id}`}
                value={draft.status}
                onChange={(e) => onDraftChange(application.id, 'status', e.target.value)}
                className="ui-input py-2"
              >
                {APPLICATION_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {draft.status === 'interview' ? (
              <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                <p className="text-xs font-semibold text-amber-800">Jadwal Wawancara</p>

                <div>
                  <label htmlFor={`schedule-${application.id}`} className="ui-label-xs">
                    Tanggal dan Jam
                  </label>
                  <input
                    id={`schedule-${application.id}`}
                    type="datetime-local"
                    value={draft.interview_scheduled_at || ''}
                    onChange={(e) =>
                      onDraftChange(application.id, 'interview_scheduled_at', e.target.value)
                    }
                    className="ui-input py-1.5 text-xs"
                  />
                </div>

                <div>
                  <label htmlFor={`itype-${application.id}`} className="ui-label-xs">
                    Tipe Wawancara
                  </label>
                  <select
                    id={`itype-${application.id}`}
                    value={draft.interview_type || 'online'}
                    onChange={(e) =>
                      onDraftChange(application.id, 'interview_type', e.target.value)
                    }
                    className="ui-input py-1.5 text-xs"
                  >
                    {INTERVIEW_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={`iloc-${application.id}`} className="ui-label-xs">
                    {draft.interview_type === 'onsite' ? 'Alamat Lokasi Kantor' : 'Tautan Google Meet atau Zoom'}
                  </label>
                  <input
                    id={`iloc-${application.id}`}
                    type="text"
                    value={draft.interview_location || ''}
                    onChange={(e) =>
                      onDraftChange(application.id, 'interview_location', e.target.value)
                    }
                    placeholder={
                      draft.interview_type === 'onsite'
                        ? 'Contoh: Gedung Menara Lt. 5, Jakarta Selatan'
                        : 'https://meet.google.com/xxx-xxxx-xxx'
                    }
                    className="ui-input py-1.5 text-xs"
                  />
                </div>
              </div>
            ) : null}

            <div>
              <label htmlFor={`notes-${application.id}`} className="ui-label-xs">
                Catatan untuk Pelamar
              </label>
              <textarea
                id={`notes-${application.id}`}
                rows={3}
                value={draft.company_notes}
                onChange={(e) => onDraftChange(application.id, 'company_notes', e.target.value)}
                placeholder="Contoh: Jadwal wawancara hari Kamis pukul 10.00 WIB."
                className="ui-input py-2"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              {savedMessage ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{savedMessage}</span>
                </span>
              ) : (
                <span />
              )}

              <button
                type="button"
                disabled={saving}
                onClick={() => onSaveStatus(application.id)}
                className="ui-btn-primary px-4 py-2 text-xs"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? 'Menyimpan...' : 'Simpan Status'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ApplicantCard
