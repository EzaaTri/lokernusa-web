import { Link } from 'react-router-dom'
import { ExternalLink, FileEdit, Trash2, Users } from 'lucide-react'
import {
  formatIndonesianDate,
  formatSalaryRange,
  getEmploymentTypeLabel,
  getJobStatusMeta,
  getWorkModeLabel,
} from '../../utils/jobFormatters'

function CompanyJobRow({
  job,
  confirmDelete,
  deleting,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete,
}) {
  const statusMeta = getJobStatusMeta(job.status)

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-slate-900">{job.title}</h3>
          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}>
            {statusMeta.label}
          </span>
          <Link
            to={`/perusahaan/pelamar?job_vacancy_id=${job.id}`}
            className="tabular-figures inline-flex items-center gap-1 rounded-full border border-primary/15 bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary-deep hover:bg-primary-soft/80"
          >
            <Users className="h-3 w-3" />
            {job.applications_count || 0} Pelamar
          </Link>
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <span>{job.category?.name || '-'}</span>
          <span>{job.location}</span>
          <span>{getEmploymentTypeLabel(job.employment_type)}</span>
          <span>{getWorkModeLabel(job.work_mode)}</span>
          <span className="font-medium text-slate-700">{formatSalaryRange(job)}</span>
          <span>Batas: {formatIndonesianDate(job.deadline)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {job.status === 'published' ? (
          <Link to={`/lowongan/${job.slug}`} className="ui-btn-secondary px-3 py-1.5 text-xs">
            <ExternalLink className="h-3.5 w-3.5" />
            Lihat
          </Link>
        ) : null}

        <Link
          to={`/perusahaan/lowongan/${job.id}/edit`}
          className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-medium text-primary-deep transition hover:bg-primary-soft/80"
        >
          <FileEdit className="h-3.5 w-3.5" />
          Edit
        </Link>

        {confirmDelete ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={deleting}
              onClick={() => onConfirmDelete(job.id)}
              className="ui-btn-danger"
            >
              {deleting ? 'Menghapus...' : 'Ya, Hapus'}
            </button>
            <button
              type="button"
              onClick={onCancelDelete}
              className="ui-btn-secondary px-2.5 py-1.5 text-xs"
            >
              Batal
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onRequestDelete(job.id)}
            className="ui-btn-danger-soft py-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Hapus
          </button>
        )}
      </div>
    </div>
  )
}

export default CompanyJobRow
