import { MapPin, RotateCcw, Search } from 'lucide-react'
import {
  EMPLOYMENT_TYPE_OPTIONS,
  SORT_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../../utils/jobFormatters'

function JobsFilterBar({
  filters,
  categories,
  hasActiveFilter,
  onChange,
  onSubmit,
  onReset,
}) {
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
      </form>
    </section>
  )
}

export default JobsFilterBar
