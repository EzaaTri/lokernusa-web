import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Search, Trash2 } from 'lucide-react'
import {
  formatIndonesianDate,
  getJobStatusMeta,
  JOB_STATUS_OPTIONS,
} from '../../utils/jobFormatters'

function AdminJobsTab({
  jobs,
  search,
  statusFilter,
  busyId,
  onSearchChange,
  onStatusFilterChange,
  onUpdateStatus,
  onDeleteJob,
}) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  return (
    <section className="ui-card-compact p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Moderasi Lowongan Pekerjaan</h2>
          <p className="text-xs text-slate-500">
            Ubah status tayang lowongan dari seluruh perusahaan atau hapus lowongan yang melanggar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari judul atau perusahaan..."
              className="ui-input-icon py-2 pl-9"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="ui-input w-auto py-2"
          >
            <option value="">Semua Status</option>
            {JOB_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 divide-y divide-slate-100">
        {jobs.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">Tidak ada lowongan pada filter ini.</p>
        ) : (
          jobs.map((job) => {
            const statusMeta = getJobStatusMeta(job.status)
            return (
              <div key={job.id} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-slate-900">{job.title}</p>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}>
                      {statusMeta.label}
                    </span>
                    <span className="ui-badge-slate">{job.applications_count || 0} pelamar</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {job.company?.name || '-'} · {job.category?.name || '-'} · {job.location} ·
                    Batas {formatIndonesianDate(job.deadline)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {job.status === 'published' ? (
                    <Link to={`/lowongan/${job.slug}`} className="ui-btn-secondary px-3 py-1.5 text-xs">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Lihat
                    </Link>
                  ) : null}

                  <select
                    value={job.status}
                    disabled={busyId === job.id}
                    onChange={(e) => onUpdateStatus(job.id, e.target.value)}
                    className="ui-input w-auto py-1.5 text-xs"
                  >
                    {JOB_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>

                  {confirmDeleteId === job.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={busyId === job.id}
                        onClick={async () => {
                          await onDeleteJob(job.id)
                          setConfirmDeleteId(null)
                        }}
                        className="ui-btn-danger"
                      >
                        Ya, Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="ui-btn-secondary px-2.5 py-1.5 text-xs"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(job.id)}
                      className="ui-btn-danger-soft py-1.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
                    </button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export default AdminJobsTab
