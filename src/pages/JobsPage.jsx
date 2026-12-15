import { Briefcase, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react'
import JobCard from '@/components/JobCard'
import JobsFilterBar from '@/components/jobs/JobsFilterBar'
import { Button } from '@/components/ui/button'
import { useJobsFilter } from '@/hooks/useJobsFilter'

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
    <main className="flex flex-col">
      <section className="border-b border-border/80 bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-col gap-1.5">
            <h1 className="type-h1 text-foreground">Eksplorasi Lowongan Pekerjaan</h1>
            <p className="text-sm text-body-ink sm:text-base">
              Temukan peluang karier yang sesuai dengan keahlian, lokasi, rentang gaji, dan sistem kerja pilihan Anda.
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
        </div>
      </section>

      <section className="flex-1 bg-canvas-soft py-10 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-primary" />
              <span>
                Menampilkan{' '}
                <strong className="tabular-figures font-semibold text-foreground">{meta.total}</strong>{' '}
                lowongan aktif
              </span>
            </div>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer text-xs font-semibold text-primary hover:text-primary-deep hover:underline"
              >
                Bersihkan semua filter
              </button>
            ) : null}
          </div>

          {error ? <div className="ui-alert-error">{error}</div> : null}

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse rounded-lg border border-border bg-card"
                />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="flex flex-col items-center rounded-xl border border-border bg-card px-6 py-14 text-center shadow-stripe-sm">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary-deep">
                <Briefcase className="size-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-foreground">
                Belum ada lowongan yang cocok
              </h2>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                Coba ubah kata kunci pencarian, sesuaikan rentang gaji, atau bersihkan filter yang aktif.
              </p>
              {hasActiveFilter ? (
                <Button onClick={handleReset} className="mt-5">
                  Tampilkan Semua Lowongan
                </Button>
              ) : null}
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>

              {meta.last_page > 1 ? (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={meta.current_page <= 1}
                    onClick={() => applyParams(filters, meta.current_page - 1)}
                  >
                    <ChevronLeft data-icon="inline-start" />
                    <span>Sebelumnya</span>
                  </Button>
                  <span className="tabular-figures text-sm text-muted-foreground">
                    Halaman {meta.current_page} dari {meta.last_page}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={meta.current_page >= meta.last_page}
                    onClick={() => applyParams(filters, meta.current_page + 1)}
                  >
                    <span>Berikutnya</span>
                    <ChevronRight data-icon="inline-end" />
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default JobsPage
