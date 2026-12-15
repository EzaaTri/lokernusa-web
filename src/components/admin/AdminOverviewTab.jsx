import { Briefcase, Building2, FileText, FolderKanban, Users } from 'lucide-react'
import { getRoleLabel } from '../../context/AuthContext'
import { formatIndonesianDate, getJobStatusMeta } from '../../utils/jobFormatters'

function AdminOverviewTab({ overview, onNavigateTab }) {
  const stats = overview.stats || {}
  const recentJobs = overview.recent_jobs || []
  const recentUsers = overview.recent_users || []

  const statCards = [
    {
      label: 'Total Pengguna',
      value: stats.total_users || 0,
      sub: `${stats.total_applicants || 0} pelamar, ${stats.inactive_users || 0} nonaktif`,
      icon: Users,
      color: 'text-blue-600',
      tab: 'users',
    },
    {
      label: 'Perusahaan',
      value: stats.total_companies || 0,
      sub: `${stats.verified_companies || 0} terverifikasi, ${stats.unverified_companies || 0} menunggu`,
      icon: Building2,
      color: 'text-emerald-600',
      tab: 'companies',
    },
    {
      label: 'Lowongan Pekerjaan',
      value: stats.total_jobs || 0,
      sub: `${stats.published_jobs || 0} sedang aktif tayang`,
      icon: Briefcase,
      color: 'text-indigo-600',
      tab: 'jobs',
    },
    {
      label: 'Total Lamaran',
      value: stats.total_applications || 0,
      sub: `${stats.total_categories || 0} kategori pekerjaan tersedia`,
      icon: FileText,
      color: 'text-amber-600',
      tab: 'categories',
    },
  ]

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigateTab(card.tab)}
              className="ui-stat-card text-left transition hover:border-blue-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600">{card.label}</span>
                <Icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">{card.value}</p>
              <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="ui-card-compact p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Briefcase className="h-4 w-4 text-blue-600" />
              Lowongan Terbaru
            </h2>
            <button type="button" onClick={() => onNavigateTab('jobs')} className="text-xs font-semibold text-blue-600 hover:underline">
              Kelola Semua
            </button>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {recentJobs.length === 0 ? (
              <p className="py-4 text-sm text-slate-500">Belum ada lowongan.</p>
            ) : (
              recentJobs.map((job) => {
                const statusMeta = getJobStatusMeta(job.status)
                return (
                  <div key={job.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">{job.title}</p>
                      <p className="truncate text-xs text-slate-500">
                        {job.company?.name || '-'} · {formatIndonesianDate(job.created_at)}
                      </p>
                    </div>
                    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}>
                      {statusMeta.label}
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </section>

        <section className="ui-card-compact p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <FolderKanban className="h-4 w-4 text-blue-600" />
              Pengguna Terbaru
            </h2>
            <button type="button" onClick={() => onNavigateTab('users')} className="text-xs font-semibold text-blue-600 hover:underline">
              Kelola Semua
            </button>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {recentUsers.length === 0 ? (
              <p className="py-4 text-sm text-slate-500">Belum ada pengguna.</p>
            ) : (
              recentUsers.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="truncate text-xs text-slate-500">{item.email}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="ui-badge-slate">{getRoleLabel(item.role)}</span>
                    {!item.is_active ? <span className="ui-badge-rose">Nonaktif</span> : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminOverviewTab
