import { Briefcase, Building2, FileText, FolderKanban, Users } from 'lucide-react'
import TrendChart from '@/components/dashboard/TrendChart'
import { getRoleLabel } from '../../context/AuthContext'
import { formatIndonesianDate, getJobStatusMeta } from '../../utils/jobFormatters'

function AdminOverviewTab({ overview, onNavigateTab }) {
  const stats = overview.stats || {}
  const monthlyTrends = overview.trends?.monthly || []
  const recentJobs = overview.recent_jobs || []
  const recentUsers = overview.recent_users || []

  const statCards = [
    {
      label: 'Total Pengguna',
      value: stats.total_users || 0,
      sub: `${stats.total_applicants || 0} pelamar, ${stats.inactive_users || 0} nonaktif`,
      icon: Users,
      color: 'text-primary',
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
      color: 'text-primary',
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
              className="ui-stat-card cursor-pointer text-left transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-stripe-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">{card.label}</span>
                <Icon className={`size-4.5 ${card.color}`} />
              </div>
              <p className="tabular-figures mt-2.5 font-display text-2xl font-semibold text-foreground">{card.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{card.sub}</p>
            </button>
          )
        })}
      </div>

      <TrendChart
        title="Statistik Aktivitas Bulanan"
        subtitle="Perkembangan lowongan baru, lamaran masuk, dan pendaftaran pengguna selama 6 bulan terakhir."
        data={monthlyTrends}
        series={[
          { key: 'applications', label: 'Lamaran', barClass: 'bg-primary', dotClass: 'bg-primary' },
          { key: 'jobs', label: 'Lowongan', barClass: 'bg-emerald-500', dotClass: 'bg-emerald-500' },
          { key: 'users', label: 'Pengguna Baru', barClass: 'bg-sky-500', dotClass: 'bg-sky-500' },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="ui-card-compact min-w-0 p-6">
          <div className="flex items-center justify-between border-b border-border/80 pb-4">
            <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <Briefcase className="size-4 text-primary" />
              Lowongan Terbaru
            </h2>
            <button type="button" onClick={() => onNavigateTab('jobs')} className="cursor-pointer text-xs font-semibold text-primary hover:text-primary-deep hover:underline">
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

        <section className="ui-card-compact min-w-0 p-6">
          <div className="flex items-center justify-between border-b border-border/80 pb-4">
            <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <FolderKanban className="size-4 text-primary" />
              Pengguna Terbaru
            </h2>
            <button type="button" onClick={() => onNavigateTab('users')} className="cursor-pointer text-xs font-semibold text-primary hover:text-primary-deep hover:underline">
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
