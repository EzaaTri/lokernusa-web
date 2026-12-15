import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, MapPin, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'
import {
  EMPLOYMENT_TYPE_OPTIONS,
  POSTED_WITHIN_OPTIONS,
  SALARY_PRESET_OPTIONS,
  SORT_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../../utils/jobFormatters'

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
    <section className="ui-card p-5 sm:p-6">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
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
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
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
            <button type="submit" className="ui-btn-primary flex-1">Cari Lowongan</button>
            {hasActiveFilter ? (
              <button type="button" onClick={onReset} title="Reset filter" className="ui-btn-secondary px-3">
                <RotateCcw className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="category" className="ui-label-xs">Kategori</label>
            <select id="category" name="category" value={filters.category} onChange={onChange} className="ui-input py-2">
              <option value="">Semua Kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>{category.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="employment_type" className="ui-label-xs">Tipe Pekerjaan</label>
            <select id="employment_type" name="employment_type" value={filters.employment_type} onChange={onChange} className="ui-input py-2">
              <option value="">Semua Tipe</option>
              {EMPLOYMENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="work_mode" className="ui-label-xs">Sistem Kerja</label>
            <select id="work_mode" name="work_mode" value={filters.work_mode} onChange={onChange} className="ui-input py-2">
              <option value="">Semua Sistem Kerja</option>
              {WORK_MODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort" className="ui-label-xs">Urutkan</label>
            <select id="sort" name="sort" value={filters.sort} onChange={onChange} className="ui-input py-2">
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-blue-600" />
            <span>Filter Lanjutan</span>
            {advancedFilterCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-bold text-white">
                {advancedFilterCount}
              </span>
            ) : null}
            {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <span className="text-xs text-slate-500">
            Saring berdasarkan rentang gaji, visibilitas gaji, dan waktu tayang lowongan.
          </span>
        </div>

        {showAdvanced ? (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="salary_min" className="ui-label-xs">Gaji Minimal (Rp)</label>
                <input
                  id="salary_min"
                  name="salary_min"
                  type="text"
                  inputMode="numeric"
                  value={filters.salary_min}
                  onChange={onChange}
                  placeholder="Contoh: 5000000"
                  className="ui-input py-2"
                />
              </div>

              <div>
                <label htmlFor="salary_max" className="ui-label-xs">Gaji Maksimal (Rp)</label>
                <input
                  id="salary_max"
                  name="salary_max"
                  type="text"
                  inputMode="numeric"
                  value={filters.salary_max}
                  onChange={onChange}
                  placeholder="Contoh: 15000000"
                  className="ui-input py-2"
                />
              </div>

              <div>
                <label htmlFor="posted_within" className="ui-label-xs">Waktu Tayang</label>
                <select
                  id="posted_within"
                  name="posted_within"
                  value={filters.posted_within}
                  onChange={onChange}
                  className="ui-input py-2"
                >
                  <option value="">Kapan Saja</option>
                  {POSTED_WITHIN_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button type="submit" className="ui-btn-primary w-full py-2">
                  Terapkan Filter Gaji
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Preset cepat:</span>
                {SALARY_PRESET_OPTIONS.map((preset) => {
                  const active = filters.salary_min === preset.value
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => onApplySalaryPreset(preset.value)}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700'
                      }`}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  name="salary_visible_only"
                  checked={Boolean(filters.salary_visible_only)}
                  onChange={onChange}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Hanya lowongan yang mencantumkan gaji</span>
              </label>
            </div>
          </div>
        ) : null}

        {activeFilterChips.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="text-xs font-semibold text-slate-500">Filter aktif:</span>
            {activeFilterChips.map((chip) => (
              <span
                key={chip.key}
                className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800"
              >
                <span>{chip.label}</span>
                <button
                  type="button"
                  onClick={() => onRemoveFilter(chip.key)}
                  aria-label={`Hapus filter ${chip.label}`}
                  className="rounded-full p-0.5 text-blue-600 transition hover:bg-blue-100 hover:text-blue-900"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        ) : null}
      </form>
    </section>
  )
}

export default JobsFilterBar
