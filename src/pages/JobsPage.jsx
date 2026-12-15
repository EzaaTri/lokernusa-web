import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Briefcase, ChevronLeft, ChevronRight, MapPin, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import JobCard from '../components/JobCard'
import { jobService } from '../services/jobService'
import {
  EMPLOYMENT_TYPE_OPTIONS,
  SORT_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../utils/jobFormatters'

function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [categories, setCategories] = useState([])
  const [jobs, setJobs] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    location: searchParams.get('location') || '',
    employment_type: searchParams.get('employment_type') || '',
    work_mode: searchParams.get('work_mode') || '',
    sort: searchParams.get('sort') || 'latest',
  })

  const currentPage = Math.max(1, Number(searchParams.get('page') || 1))

  useEffect(() => {
    setFilters({
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || '',
      location: searchParams.get('location') || '',
      employment_type: searchParams.get('employment_type') || '',
      work_mode: searchParams.get('work_mode') || '',
      sort: searchParams.get('sort') || 'latest',
    })
  }, [searchParams])

  useEffect(() => {
    jobService
      .getCategories()
      .then((data) => setCategories(data.categories || []))
      .catch(() => {})
  }, [])

  const fetchJobs = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await jobService.getPublicJobs({
        search: searchParams.get('search') || '',
        category: searchParams.get('category') || '',
        location: searchParams.get('location') || '',
        employment_type: searchParams.get('employment_type') || '',
        work_mode: searchParams.get('work_mode') || '',
        sort: searchParams.get('sort') || 'latest',
        page: currentPage,
        per_page: 9,
      })
      setJobs(data.data || [])
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 })
    } catch {
      setError('Gagal memuat daftar lowongan pekerjaan. Pastikan API backend sedang berjalan.')
    } finally {
      setLoading(false)
    }
  }, [searchParams, currentPage])

  useEffect(() => {
    fetchJobs()
  }, [fetchJobs])

  const applyParams = (nextFilters, nextPage = 1) => {
    const params = {}
    if (nextFilters.search.trim()) params.search = nextFilters.search.trim()
    if (nextFilters.category) params.category = nextFilters.category
    if (nextFilters.location.trim()) params.location = nextFilters.location.trim()
    if (nextFilters.employment_type) params.employment_type = nextFilters.employment_type
    if (nextFilters.work_mode) params.work_mode = nextFilters.work_mode
    if (nextFilters.sort && nextFilters.sort !== 'latest') params.sort = nextFilters.sort
    if (nextPage > 1) params.page = String(nextPage)
    setSearchParams(params)
  }

  const handleFilterChange = (event) => {
    const { name, value } = event.target
    const nextFilters = { ...filters, [name]: value }
    setFilters(nextFilters)

    if (name !== 'search' && name !== 'location') {
      applyParams(nextFilters, 1)
    }
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    applyParams(filters, 1)
  }

  const handleReset = () => {
    const empty = {
      search: '',
      category: '',
      location: '',
      employment_type: '',
      work_mode: '',
      sort: 'latest',
    }
    setFilters(empty)
    setSearchParams({})
  }

  const hasActiveFilter =
    Boolean(searchParams.get('search')) ||
    Boolean(searchParams.get('category')) ||
    Boolean(searchParams.get('location')) ||
    Boolean(searchParams.get('employment_type')) ||
    Boolean(searchParams.get('work_mode')) ||
    (searchParams.get('sort') && searchParams.get('sort') !== 'latest')

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Eksplorasi Lowongan Pekerjaan
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Temukan peluang karier yang sesuai dengan keahlian, lokasi, dan sistem kerja pilihan Anda.
        </p>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                name="search"
                type="text"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Cari posisi, keahlian, atau perusahaan..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
            </div>

            <div className="relative md:col-span-4">
              <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                name="location"
                type="text"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="Kota atau lokasi kerja"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
            </div>

            <div className="flex gap-2 md:col-span-3">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Cari Lowongan
              </button>
              {hasActiveFilter ? (
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset filter"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-600 transition hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="category" className="mb-1 block text-xs font-medium text-slate-500">
                Kategori
              </label>
              <select
                id="category"
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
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
              <label
                htmlFor="employment_type"
                className="mb-1 block text-xs font-medium text-slate-500"
              >
                Tipe Pekerjaan
              </label>
              <select
                id="employment_type"
                name="employment_type"
                value={filters.employment_type}
                onChange={handleFilterChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              >
                <option value="">Semua Tipe</option>
                {EMPLOYMENT_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="work_mode" className="mb-1 block text-xs font-medium text-slate-500">
                Sistem Kerja
              </label>
              <select
                id="work_mode"
                name="work_mode"
                value={filters.work_mode}
                onChange={handleFilterChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              >
                <option value="">Semua Sistem Kerja</option>
                {WORK_MODE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sort" className="mb-1 block text-xs font-medium text-slate-500">
                Urutkan
              </label>
              <select
                id="sort"
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </form>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-blue-600" />
          <span>
            Menampilkan <strong className="font-semibold text-slate-900">{meta.total}</strong>{' '}
            lowongan aktif
          </span>
        </div>
        {hasActiveFilter ? (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            Bersihkan semua filter
          </button>
        ) : null}
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-60 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-slate-200" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                <div className="h-6 w-20 rounded-lg bg-slate-100" />
                <div className="h-6 w-16 rounded-lg bg-slate-100" />
              </div>
              <div className="mt-5 space-y-2">
                <div className="h-3.5 w-2/3 rounded bg-slate-100" />
                <div className="h-3.5 w-1/2 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Briefcase className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Belum ada lowongan yang cocok
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Coba ubah kata kunci pencarian atau bersihkan beberapa filter yang aktif.
          </p>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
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
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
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
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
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
