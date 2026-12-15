import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, MapPin, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import {
  EMPLOYMENT_TYPE_OPTIONS,
  POSTED_WITHIN_OPTIONS,
  SALARY_PRESET_OPTIONS,
  SORT_OPTIONS,
  WORK_MODE_OPTIONS,
} from '@/utils/jobFormatters'

function JobsFilterBar({
  filters,
  categories,
  hasActiveFilter,
  advancedFilterCount,
  activeFilterChips,
  onChange,
  onApplySalaryPreset,
  onRemoveFilter,
  onSubmit,
  onReset,
}) {
  const [showAdvanced, setShowAdvanced] = useState(() => advancedFilterCount > 0)

  useEffect(() => {
    if (advancedFilterCount > 0) {
      setShowAdvanced(true)
    }
  }, [advancedFilterCount])

  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-stripe-md sm:p-6">
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              name="search"
              type="text"
              value={filters.search}
              onChange={onChange}
              placeholder="Cari posisi, keahlian, atau perusahaan..."
              className="ui-input-icon"
            />
          </div>

          <div className="relative md:col-span-4">
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              name="location"
              type="text"
              value={filters.location}
              onChange={onChange}
              placeholder="Kota atau lokasi kerja"
              className="ui-input-icon"
            />
          </div>

          <div className="flex gap-2 md:col-span-3">
            <Button type="submit" className="flex-1">
              Cari Lowongan
            </Button>
            {hasActiveFilter ? (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onReset}
                title="Reset filter"
                aria-label="Reset semua filter"
              >
                <RotateCcw />
              </Button>
            ) : null}
          </div>
        </div>

        <Separator />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="category" className="ui-label-xs">
              Kategori
            </label>
            <select
              id="category"
              name="category"
              value={filters.category}
              onChange={onChange}
              className="ui-input py-2"
            >
              <option value="">Semua Kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="employment_type" className="ui-label-xs">
              Tipe Pekerjaan
            </label>
            <select
              id="employment_type"
              name="employment_type"
              value={filters.employment_type}
              onChange={onChange}
              className="ui-input py-2"
            >
              <option value="">Semua Tipe</option>
              {EMPLOYMENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="work_mode" className="ui-label-xs">
              Sistem Kerja
            </label>
            <select
              id="work_mode"
              name="work_mode"
              value={filters.work_mode}
              onChange={onChange}
              className="ui-input py-2"
            >
              <option value="">Semua Sistem Kerja</option>
              {WORK_MODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort" className="ui-label-xs">
              Urutkan
            </label>
            <select
              id="sort"
              name="sort"
              value={filters.sort}
              onChange={onChange}
              className="ui-input py-2"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Separator />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
              showAdvanced || advancedFilterCount > 0
                ? 'border-primary/30 bg-primary-soft text-primary-deep'
                : 'border-border bg-canvas-soft text-body-ink hover:border-primary/35 hover:bg-primary-soft/60 hover:text-primary-deep'
            )}
          >
            <SlidersHorizontal className="size-3.5 text-primary" />
            <span>Filter Lanjutan</span>
            {advancedFilterCount > 0 ? (
              <span className="tabular-figures inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground">
                {advancedFilterCount}
              </span>
            ) : null}
            {showAdvanced ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
          </button>

          <span className="text-xs text-muted-foreground">
            Saring berdasarkan rentang gaji, visibilitas gaji, dan waktu tayang lowongan.
          </span>
        </div>

        {showAdvanced ? (
          <div className="flex flex-col gap-4 rounded-lg border border-border bg-canvas-soft p-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="salary_min" className="ui-label-xs">
                  Gaji Minimal (Rp)
                </label>
                <input
                  id="salary_min"
                  name="salary_min"
                  type="text"
                  inputMode="numeric"
                  value={filters.salary_min}
                  onChange={onChange}
                  placeholder="Contoh: 5000000"
                  className="ui-input tabular-figures py-2"
                />
              </div>

              <div>
                <label htmlFor="salary_max" className="ui-label-xs">
                  Gaji Maksimal (Rp)
                </label>
                <input
                  id="salary_max"
                  name="salary_max"
                  type="text"
                  inputMode="numeric"
                  value={filters.salary_max}
                  onChange={onChange}
                  placeholder="Contoh: 15000000"
                  className="ui-input tabular-figures py-2"
                />
              </div>

              <div>
                <label htmlFor="posted_within" className="ui-label-xs">
                  Waktu Tayang
                </label>
                <select
                  id="posted_within"
                  name="posted_within"
                  value={filters.posted_within}
                  onChange={onChange}
                  className="ui-input py-2"
                >
                  <option value="">Kapan Saja</option>
                  {POSTED_WITHIN_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <Button type="submit" className="w-full">
                  Terapkan Filter Gaji
                </Button>
              </div>
            </div>

            <Separator />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-body-ink">Preset cepat:</span>
                {SALARY_PRESET_OPTIONS.map((preset) => {
                  const active = filters.salary_min === preset.value
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => onApplySalaryPreset(preset.value)}
                      className={cn(
                        'cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-body-ink hover:border-primary/40 hover:bg-primary-soft hover:text-primary-deep'
                      )}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-body-ink">
                <input
                  type="checkbox"
                  name="salary_visible_only"
                  checked={Boolean(filters.salary_visible_only)}
                  onChange={onChange}
                  className="size-4 rounded border-input accent-primary focus:ring-primary"
                />
                <span>Hanya lowongan yang mencantumkan gaji</span>
              </label>
            </div>
          </div>
        ) : null}

        {activeFilterChips.length > 0 ? (
          <>
            <Separator />
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground">Filter aktif:</span>
              {activeFilterChips.map((chip) => (
                <span
                  key={chip.key}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-medium text-primary-deep"
                >
                  <span>{chip.label}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveFilter(chip.key)}
                    aria-label={`Hapus filter ${chip.label}`}
                    className="cursor-pointer rounded-full p-0.5 text-primary transition-colors hover:bg-primary/15 hover:text-primary-press"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>
          </>
        ) : null}
      </form>
    </section>
  )
}

export default JobsFilterBar
