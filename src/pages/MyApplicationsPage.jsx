import { Link } from 'react-router-dom'
import { Briefcase, CheckCircle2, FileText } from 'lucide-react'
import MyApplicationCard from '../components/applications/MyApplicationCard'
import { useMyApplications } from '../hooks/useMyApplications'
import { APPLICATION_STATUS_OPTIONS } from '../utils/applicationFormatters'

function MyApplicationsPage() {
  const state = useMyApplications()

  return (
    <main className="page-container-narrow">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Lamaran Saya</h1>
          <p className="page-subtitle">
            Pantau status lamaran, catatan dari perusahaan, dan berkas CV yang Anda kirimkan.
          </p>
        </div>

        <Link to="/lowongan" className="ui-btn-primary">
          <Briefcase className="h-4 w-4" />
          Cari Lowongan Lain
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => state.handleFilterChange('')}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
              state.statusFilter === ''
                ? 'bg-primary text-primary-foreground shadow-stripe-sm'
                : 'border border-border bg-card text-body-ink hover:bg-canvas-soft'
            }`}
          >
            Semua
          </button>
          {APPLICATION_STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => state.handleFilterChange(opt.value)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                state.statusFilter === opt.value
                  ? 'bg-primary text-primary-foreground shadow-stripe-sm'
                  : 'border border-border bg-card text-body-ink hover:bg-canvas-soft'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500">Total: {state.meta.total} lamaran</span>
      </div>

      {state.flashMessage ? (
        <div className="ui-alert-success mt-5">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {state.flashMessage}
          </span>
          <button type="button" onClick={() => state.setFlashMessage('')} className="text-xs font-semibold hover:underline">
            Tutup
          </button>
        </div>
      ) : null}

      {state.errorMessage ? <div className="ui-alert-error mt-5">{state.errorMessage}</div> : null}

      {state.loading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : state.applications.length === 0 ? (
        <div className="ui-card mt-8 py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <FileText className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Belum ada lamaran pada filter ini</h2>
          <p className="mt-1 text-sm text-slate-500">
            Jelajahi lowongan aktif dan kirimkan CV terbaik Anda sekarang.
          </p>
          <Link to="/lowongan" className="ui-btn-primary mt-5">Lihat Lowongan Pekerjaan</Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {state.applications.map((application) => (
            <MyApplicationCard
              key={application.id}
              application={application}
              openingCv={state.openingCvId === application.id}
              confirmCancel={state.confirmCancelId === application.id}
              canceling={state.cancelingId === application.id}
              onOpenCv={state.handleOpenCv}
              onRequestCancel={state.setConfirmCancelId}
              onAbortCancel={() => state.setConfirmCancelId(null)}
              onConfirmCancel={state.handleCancel}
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

export default MyApplicationsPage
