import { Briefcase, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react'
import JobCard from '../components/JobCard'
import JobsFilterBar from '../components/jobs/JobsFilterBar'
import { useJobsFilter } from '../hooks/useJobsFilter'

function JobsPage() {
  const {
    categories,
    jobs,
    meta,
    filters,
    loading,
    error,
    hasActiveFilter,
    advancedFilterCount,
    activeFilterChips,
    applyParams,
    handleFilterChange,
    handleApplySalaryPreset,
    handleRemoveFilter,
    handleSearchSubmit,
    handleReset,
  } = useJobsFilter()

  return (
    <main className="page-container">
      <div className="mb-8">
        <h1 className="page-title">Eksplorasi Lowongan Pekerjaan</h1>
        <p className="page-subtitle">
          Temukan peluang karier yang sesuai dengan keahlian, lokasi, gaji, dan sistem kerja pilihan Anda.
        </p>
      </div>

      <JobsFilterBar
        filters={filters}
        categories={categories}
        hasActiveFilter={hasActiveFilter}
        advancedFilterCount={advancedFilterCount}
        activeFilterChips={activeFilterChips}
        onChange={handleFilterChange}
        onApplySalaryPreset={handleApplySalaryPreset}
        onRemoveFilter={handleRemoveFilter}
        onSubmit={handleSearchSubmit}
        onReset={handleReset}
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-blue-600" />
          <span>
            Menampilkan <strong className="font-semibold text-slate-900">{meta.total}</strong> lowongan aktif
          </span>
        </div>
        {hasActiveFilter ? (
          <button type="button" onClick={handleReset} className="text-xs font-semibold text-blue-600 hover:underline">
            Bersihkan semua filter
          </button>
        ) : null}
      </div>

      {error ? <div className="ui-alert-error mt-6">{error}</div> : null}

      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="h-60 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="ui-card mt-8 py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Briefcase className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Belum ada lowongan yang cocok</h2>
          <p className="mt-1 text-sm text-slate-500">
            Coba ubah kata kunci pencarian atau bersihkan filter yang aktif.
          </p>
          {hasActiveFilter ? (
            <button type="button" onClick={handleReset} className="ui-btn-primary mt-5">
              Tampilkan Semua Lowongan
            </button>
          ) : null}
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {meta.last_page > 1 ? (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={meta.current_page <= 1}
                onClick={() => applyParams(filters, meta.current_page - 1)}
                className="ui-btn-secondary py-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Sebelumnya
              </button>
              <span className="text-sm text-slate-600">
                Halaman {meta.current_page} dari {meta.last_page}
              </span>
              <button
                type="button"
                disabled={meta.current_page >= meta.last_page}
                onClick={() => applyParams(filters, meta.current_page + 1)}
                className="ui-btn-secondary py-2"
              >
                Berikutnya
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </>
      )}
    </main>
  )
}

export default JobsPage
