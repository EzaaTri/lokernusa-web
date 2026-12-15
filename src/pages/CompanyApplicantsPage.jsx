import { Bell, Briefcase, Download, PlusCircle, Search, Settings, Users } from 'lucide-react'
import ApplicantCard from '@/components/company/ApplicantCard'
import DashboardShell from '@/components/layout/DashboardShell'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCompanyApplicants } from '@/hooks/useCompanyApplicants'
import { APPLICATION_STATUS_OPTIONS } from '@/utils/applicationFormatters'

function CompanyApplicantsPage() {
  const state = useCompanyApplicants()

  const navItems = [
    { id: 'jobs', label: 'Ringkasan & Lowongan', icon: Briefcase, to: '/perusahaan/dasbor' },
    { id: 'create', label: 'Buat Lowongan', icon: PlusCircle, to: '/perusahaan/lowongan/buat' },
    {
      id: 'applicants',
      label: 'Pelamar Masuk',
      icon: Users,
      to: '/perusahaan/pelamar',
      active: true,
      badge: state.meta.total > 0 ? state.meta.total : null,
    },
  ]

  const secondaryItems = [
    { id: 'profile', label: 'Profil & Logo', icon: Settings, to: '/profil' },
    { id: 'notifications', label: 'Notifikasi', icon: Bell, to: '/notifikasi' },
  ]

  return (
    <DashboardShell
      areaLabel="Area Perusahaan"
      title="Kelola Pelamar Masuk"
      subtitle="Tinjau profil pelamar, buka CV PDF, perbarui tahapan seleksi, dan kirim catatan."
      navItems={navItems}
      secondaryItems={secondaryItems}
      headerActions={
        <div className="flex items-center gap-2">
          <Badge variant="indigo" className="tabular-figures hidden sm:inline-flex">
            Total: {state.meta.total} pelamar
          </Badge>
          <Button
            variant="outline"
            size="sm"
            disabled={state.exportingCsv || state.meta.total === 0}
            onClick={state.handleExportCsv}
          >
            <Download data-icon="inline-start" />
            <span>{state.exportingCsv ? 'Mengekspor...' : 'Ekspor CSV'}</span>
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-6">
        <section className="ui-card p-5">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={state.searchTerm}
                onChange={(e) => state.handleSearchChange(e.target.value)}
                placeholder="Cari nama pelamar, email, atau judul lowongan..."
                className="ui-input-icon"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={state.jobFilter}
                onChange={(e) => state.handleJobFilterChange(e.target.value)}
                className="ui-input"
              >
                <option value="">Semua Lowongan</option>
                {state.companyJobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={state.statusFilter}
                onChange={(e) => state.handleStatusFilterChange(e.target.value)}
                className="ui-input"
              >
                <option value="">Semua Status</option>
                {APPLICATION_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {state.errorMessage ? <div className="ui-alert-error">{state.errorMessage}</div> : null}

        {state.loading ? (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((row) => (
              <div key={row} className="h-44 animate-pulse rounded-xl border border-border bg-card" />
            ))}
          </div>
        ) : state.applications.length === 0 ? (
          <div className="ui-card py-12 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary-deep">
              <Users className="size-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-foreground">
              Belum ada pelamar pada filter ini
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pelamar yang mengirimkan CV ke lowongan Anda akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {state.applications.map((application) => (
              <ApplicantCard
                key={application.id}
                application={application}
                draft={
                  state.draftEdits[application.id] || {
                    status: application.status,
                    company_notes: application.company_notes || '',
                  }
                }
                saving={state.savingId === application.id}
                savedMessage={state.savedNotice.id === application.id ? state.savedNotice.message : ''}
                openingCv={state.openingCvId === application.id}
                onDraftChange={state.handleDraftChange}
                onSaveStatus={state.handleSaveStatus}
                onOpenCv={state.handleOpenCv}
              />
            ))}
          </div>
        )}

        {state.meta.last_page > 1 ? (
          <div className="mt-2 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={state.page <= 1}
              onClick={() => state.setPage((prev) => Math.max(1, prev - 1))}
            >
              Sebelumnya
            </Button>
            <span className="tabular-figures text-sm text-muted-foreground">
              Halaman {state.meta.current_page} dari {state.meta.last_page}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={state.page >= state.meta.last_page}
              onClick={() => state.setPage((prev) => prev + 1)}
            >
              Berikutnya
            </Button>
          </div>
        ) : null}
      </div>
    </DashboardShell>
  )
}

export default CompanyApplicantsPage
