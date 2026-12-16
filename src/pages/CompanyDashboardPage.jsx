import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  Bell,
  Briefcase,
  CheckCircle2,
  Clock,
  Plus,
  PlusCircle,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react'
import CompanyJobRow from '@/components/company/CompanyJobRow'
import TrendChart from '@/components/dashboard/TrendChart'
import DashboardShell from '@/components/layout/DashboardShell'
import { buttonVariants } from '@/components/ui/button'
import { useCompanyDashboard } from '@/hooks/useCompanyDashboard'

function CompanyDashboardPage() {
  const state = useCompanyDashboard()
  const { company, user, stats } = state
  const profileStatus = user?.profile_status || {}
  const isProfileComplete = profileStatus.is_complete !== false
  const isVerified = Boolean(company?.is_verified || profileStatus.is_verified)
  const canPostJobs = isProfileComplete && isVerified

  const navItems = [
    { id: 'jobs', label: 'Ringkasan & Lowongan', icon: Briefcase, to: '/perusahaan/dasbor', active: true },
    { id: 'create', label: 'Buat Lowongan', icon: PlusCircle, to: '/perusahaan/lowongan/buat' },
    {
      id: 'applicants',
      label: 'Pelamar Masuk',
      icon: Users,
      to: '/perusahaan/pelamar',
      badge: stats.pending_applications > 0 ? stats.pending_applications : null,
    },
  ]

  const secondaryItems = [
    { id: 'profile', label: 'Profil & Logo', icon: Settings, to: '/profil' },
    { id: 'notifications', label: 'Notifikasi', icon: Bell, to: '/notifikasi' },
  ]

  return (
    <DashboardShell
      areaLabel="Area Perusahaan"
      title={company?.name || user?.name || 'Dasbor Perusahaan'}
      subtitle="Kelola lowongan pekerjaan aktif, pelamar masuk, serta profil perusahaan Anda."
      navItems={navItems}
      secondaryItems={secondaryItems}
      headerActions={
        canPostJobs ? (
          <Link to="/perusahaan/lowongan/buat" className={buttonVariants({ variant: 'default', size: 'sm' })}>
            <Plus data-icon="inline-start" />
            <span className="hidden sm:inline">Buat Lowongan</span>
            <span className="sm:hidden">Buat</span>
          </Link>
        ) : !isProfileComplete ? (
          <Link to="/lengkapi-profil" className={buttonVariants({ variant: 'default', size: 'sm' })}>
            <ShieldCheck data-icon="inline-start" />
            <span>Lengkapi Profil</span>
          </Link>
        ) : null
      }
    >
      <div className="flex flex-col gap-6">
        {!isProfileComplete ? (
          <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/80 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" />
              <div className="text-sm text-amber-950">
                <p className="font-semibold">Lengkapi Profil & Dokumen Legalitas Perusahaan</p>
                <p className="mt-1 text-xs leading-relaxed text-amber-900">
                  Anda belum dapat memasang lowongan sebelum data perusahaan dan dokumen legalitas dilengkapi serta diverifikasi oleh Admin. Data yang belum lengkap:
                </p>
                <p className="mt-1.5 text-xs font-medium text-amber-950">
                  {(profileStatus.missing_fields || []).join(', ')}
                </p>
              </div>
            </div>
            <Link to="/lengkapi-profil" className="ui-btn-primary shrink-0 text-xs">
              Lengkapi Sekarang
            </Link>
          </div>
        ) : !isVerified ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/20 bg-primary-soft/60 p-5">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="text-sm text-foreground">
                <p className="font-semibold">Dokumen Perusahaan Sedang Ditinjau Admin</p>
                <p className="mt-1 text-xs leading-relaxed text-body-ink">
                  Terima kasih telah melengkapi profil dan surat legalitas. Tombol pasang lowongan akan aktif otomatis segera setelah Admin menyetujui verifikasi perusahaan Anda.
                </p>
              </div>
            </div>
            <Link to="/profil" className="ui-btn-secondary shrink-0 text-xs">
              Tinjau Dokumen
            </Link>
          </div>
        ) : null}
        {state.flashMessage ? (
          <div className="ui-alert-success">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              {state.flashMessage}
            </span>
            <button
              type="button"
              onClick={() => state.setFlashMessage('')}
              className="cursor-pointer text-xs font-semibold hover:underline"
            >
              Tutup
            </button>
          </div>
        ) : null}

        {state.errorMessage ? <div className="ui-alert-error">{state.errorMessage}</div> : null}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="ui-stat-card">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Status Perusahaan</span>
              {company?.is_verified ? (
                <CheckCircle2 className="size-4.5 text-emerald-600" />
              ) : (
                <Clock className="size-4.5 text-amber-500" />
              )}
            </div>
            <p className="mt-2.5 font-display text-lg font-semibold text-foreground">
              {company?.is_verified ? 'Terverifikasi' : 'Menunggu Verifikasi'}
            </p>
          </div>

          <div className="ui-stat-card">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Lowongan Aktif</span>
              <Briefcase className="size-4.5 text-primary" />
            </div>
            <p className="tabular-figures mt-2.5 font-display text-2xl font-semibold text-foreground">
              {stats.published_jobs}
              <span className="ml-1.5 font-sans text-xs font-normal text-muted-foreground">
                dari {stats.total_jobs} total
              </span>
            </p>
          </div>

          <Link
            to="/perusahaan/pelamar"
            className="ui-stat-card transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-stripe-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Total Pelamar</span>
              <Users className="size-4.5 text-primary" />
            </div>
            <p className="tabular-figures mt-2.5 font-display text-2xl font-semibold text-foreground">
              {stats.total_applications}
            </p>
          </Link>

          <Link
            to="/perusahaan/pelamar?status=submitted"
            className="ui-stat-card transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-stripe-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Menunggu Ditinjau</span>
              <Clock className="size-4.5 text-amber-500" />
            </div>
            <p className="tabular-figures mt-2.5 font-display text-2xl font-semibold text-foreground">
              {stats.pending_applications}
            </p>
          </Link>
        </div>

        <TrendChart
          title="Statistik Rekrutmen Bulanan"
          subtitle="Jumlah lowongan dibuat dan lamaran masuk selama 6 bulan terakhir."
          data={state.monthlyTrends}
          series={[
            { key: 'applications', label: 'Lamaran Masuk', barClass: 'bg-primary', dotClass: 'bg-primary' },
            { key: 'jobs', label: 'Lowongan Dibuat', barClass: 'bg-emerald-500', dotClass: 'bg-emerald-500' },
          ]}
        />

        <section className="ui-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">
                Daftar Lowongan Perusahaan
              </h2>
              <p className="text-xs text-muted-foreground">
                Pantau jumlah pelamar, ubah status, perbarui informasi, atau hapus lowongan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={state.searchTerm}
                  onChange={(e) => state.setSearchTerm(e.target.value)}
                  placeholder="Cari lowongan saya..."
                  className="ui-input-icon py-2 pl-9"
                />
              </div>

              <select
                value={state.statusFilter}
                onChange={(e) => state.setStatusFilter(e.target.value)}
                className="ui-input w-auto py-2"
              >
                <option value="">Semua Status</option>
                <option value="published">Aktif</option>
                <option value="draft">Draf</option>
                <option value="closed">Ditutup</option>
              </select>
            </div>
          </div>

          {state.loading ? (
            <div className="mt-5 flex flex-col gap-3">
              {[1, 2, 3].map((row) => (
                <div key={row} className="h-20 animate-pulse rounded-lg bg-canvas-soft" />
              ))}
            </div>
          ) : state.jobs.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-body-ink">Belum ada lowongan pada filter ini.</p>
              <Link to="/perusahaan/lowongan/buat" className="ui-btn-primary mt-4">
                <Plus className="size-4" />
                Buat Lowongan Pertama
              </Link>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-border/70">
              {state.jobs.map((job) => (
                <CompanyJobRow
                  key={job.id}
                  job={job}
                  confirmDelete={state.confirmDeleteId === job.id}
                  deleting={state.deletingId === job.id}
                  onRequestDelete={state.setConfirmDeleteId}
                  onCancelDelete={() => state.setConfirmDeleteId(null)}
                  onConfirmDelete={state.handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardShell>
  )
}

export default CompanyDashboardPage
