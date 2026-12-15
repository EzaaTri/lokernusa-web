import { Link } from 'react-router-dom'
import { ArrowLeft, Download, Search, Users } from 'lucide-react'
import ApplicantCard from '../components/company/ApplicantCard'
import { useCompanyApplicants } from '../hooks/useCompanyApplicants'
import { APPLICATION_STATUS_OPTIONS } from '../utils/applicationFormatters'

function CompanyApplicantsPage() {
  const state = useCompanyApplicants()

  return (
    <main className="page-container">
      <Link to="/perusahaan/dasbor" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Dasbor Perusahaan
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Kelola Pelamar Masuk</h1>
          <p className="page-subtitle">
            Tinjau profil pelamar, buka CV PDF, perbarui tahapan seleksi, dan kirim catatan.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
            Total: {state.meta.total} pelamar
          </span>
          <button
            type="button"
            disabled={state.exportingCsv || state.meta.total === 0}
            onClick={state.handleExportCsv}
            className="ui-btn-secondary py-2 text-xs shadow-sm"
          >
            <Download className="h-4 w-4 text-blue-600" />
            {state.exportingCsv ? 'Mengekspor...' : 'Ekspor CSV'}
          </button>
        </div>
      </div>

      <section className="ui-card mt-6 p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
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
                <option key={job.id} value={job.id}>{job.title}</option>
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
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {state.errorMessage ? <div className="ui-alert-error mt-5">{state.errorMessage}</div> : null}

      {state.loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-44 animate-pulse rounded-3xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : state.applications.length === 0 ? (
        <div className="ui-card mt-8 py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Users className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Belum ada pelamar pada filter ini</h2>
          <p className="mt-1 text-sm text-slate-500">
            Pelamar yang mengirimkan CV ke lowongan Anda akan muncul di sini.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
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
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={state.page <= 1}
            onClick={() => state.setPage((prev) => Math.max(1, prev - 1))}
            className="ui-btn-secondary py-2"
          >
            Sebelumnya
          </button>
          <span className="text-sm text-slate-600">
            Halaman {state.meta.current_page} dari {state.meta.last_page}
          </span>
          <button
            type="button"
            disabled={state.page >= state.meta.last_page}
            onClick={() => state.setPage((prev) => prev + 1)}
            className="ui-btn-secondary py-2"
          >
            Berikutnya
          </button>
        </div>
      ) : null}
    </main>
  )
}

export default CompanyApplicantsPage
