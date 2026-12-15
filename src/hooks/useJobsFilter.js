import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { jobService } from '../services/jobService'
import {
  formatRupiah,
  getEmploymentTypeLabel,
  getPostedWithinLabel,
  getSortLabel,
  getWorkModeLabel,
} from '../utils/jobFormatters'

const EMPTY_FILTERS = {
  search: '',
  category: '',
  location: '',
  employment_type: '',
  work_mode: '',
  salary_min: '',
  salary_max: '',
  salary_visible_only: false,
  posted_within: '',
  sort: 'latest',
}

function sanitizeDigits(value) {
  return String(value || '').replace(/\D/g, '')
}

function parseFiltersFromParams(searchParams) {
  return {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    location: searchParams.get('location') || '',
    employment_type: searchParams.get('employment_type') || '',
    work_mode: searchParams.get('work_mode') || '',
    salary_min: sanitizeDigits(searchParams.get('salary_min')),
    salary_max: sanitizeDigits(searchParams.get('salary_max')),
    salary_visible_only: searchParams.get('salary_visible_only') === '1',
    posted_within: searchParams.get('posted_within') || '',
    sort: searchParams.get('sort') || 'latest',
  }
}

export function useJobsFilter() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [categories, setCategories] = useState([])
  const [jobs, setJobs] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState(() => parseFiltersFromParams(searchParams))

  const currentPage = Math.max(1, Number(searchParams.get('page') || 1))

  useEffect(() => {
    setFilters(parseFiltersFromParams(searchParams))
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
        salary_min: sanitizeDigits(searchParams.get('salary_min')),
        salary_max: sanitizeDigits(searchParams.get('salary_max')),
        salary_visible_only: searchParams.get('salary_visible_only') === '1' ? '1' : '',
        posted_within: searchParams.get('posted_within') || '',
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

  const applyParams = useCallback(
    (nextFilters, nextPage = 1) => {
      const params = {}
      if (nextFilters.search.trim()) params.search = nextFilters.search.trim()
      if (nextFilters.category) params.category = nextFilters.category
      if (nextFilters.location.trim()) params.location = nextFilters.location.trim()
      if (nextFilters.employment_type) params.employment_type = nextFilters.employment_type
      if (nextFilters.work_mode) params.work_mode = nextFilters.work_mode

      let salaryMin = sanitizeDigits(nextFilters.salary_min)
      let salaryMax = sanitizeDigits(nextFilters.salary_max)
      if (salaryMin && salaryMax && Number(salaryMin) > Number(salaryMax)) {
        ;[salaryMin, salaryMax] = [salaryMax, salaryMin]
      }
      if (salaryMin) params.salary_min = salaryMin
      if (salaryMax) params.salary_max = salaryMax
      if (nextFilters.salary_visible_only) params.salary_visible_only = '1'
      if (nextFilters.posted_within) params.posted_within = nextFilters.posted_within

      if (nextFilters.sort && nextFilters.sort !== 'latest') params.sort = nextFilters.sort
      if (nextPage > 1) params.page = String(nextPage)
      setSearchParams(params)
    },
    [setSearchParams]
  )

  const handleFilterChange = (event) => {
    const { name, type, value, checked } = event.target
    let nextValue = type === 'checkbox' ? checked : value

    if (name === 'salary_min' || name === 'salary_max') {
      nextValue = sanitizeDigits(value)
    }

    const nextFilters = { ...filters, [name]: nextValue }
    setFilters(nextFilters)

    const deferredFields = ['search', 'location', 'salary_min', 'salary_max']
    if (!deferredFields.includes(name)) {
      applyParams(nextFilters, 1)
    }
  }

  const handleApplySalaryPreset = (minAmount) => {
    const currentMin = sanitizeDigits(searchParams.get('salary_min'))
    const isSameActive = currentMin === String(minAmount)
    const nextFilters = {
      ...filters,
      salary_min: isSameActive ? '' : String(minAmount),
    }
    setFilters(nextFilters)
    applyParams(nextFilters, 1)
  }

  const handleRemoveFilter = (key) => {
    const current = parseFiltersFromParams(searchParams)
    const nextFilters = {
      ...current,
      [key]: key === 'salary_visible_only' ? false : key === 'sort' ? 'latest' : '',
    }
    setFilters(nextFilters)
    applyParams(nextFilters, 1)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    applyParams(filters, 1)
  }

  const handleReset = () => {
    setFilters(EMPTY_FILTERS)
    setSearchParams({})
  }

  const advancedFilterCount = useMemo(() => {
    let count = 0
    if (sanitizeDigits(searchParams.get('salary_min'))) count += 1
    if (sanitizeDigits(searchParams.get('salary_max'))) count += 1
    if (searchParams.get('salary_visible_only') === '1') count += 1
    if (searchParams.get('posted_within')) count += 1
    return count
  }, [searchParams])

  const activeFilterChips = useMemo(() => {
    const chips = []
    const active = parseFiltersFromParams(searchParams)

    if (active.search) {
      chips.push({ key: 'search', label: `Kata kunci: ${active.search}` })
    }
    if (active.location) {
      chips.push({ key: 'location', label: `Lokasi: ${active.location}` })
    }
    if (active.category) {
      const cat = categories.find((item) => item.slug === active.category || item.id === active.category)
      chips.push({ key: 'category', label: `Kategori: ${cat ? cat.name : active.category}` })
    }
    if (active.employment_type) {
      chips.push({
        key: 'employment_type',
        label: `Tipe: ${getEmploymentTypeLabel(active.employment_type)}`,
      })
    }
    if (active.work_mode) {
      chips.push({
        key: 'work_mode',
        label: `Sistem: ${getWorkModeLabel(active.work_mode)}`,
      })
    }
    if (active.salary_min) {
      chips.push({
        key: 'salary_min',
        label: `Gaji min: ${formatRupiah(active.salary_min)}`,
      })
    }
    if (active.salary_max) {
      chips.push({
        key: 'salary_max',
        label: `Gaji maks: ${formatRupiah(active.salary_max)}`,
      })
    }
    if (active.salary_visible_only) {
      chips.push({
        key: 'salary_visible_only',
        label: 'Hanya tampilkan gaji',
      })
    }
    if (active.posted_within) {
      chips.push({
        key: 'posted_within',
        label: `Tayang: ${getPostedWithinLabel(active.posted_within)}`,
      })
    }
    if (active.sort && active.sort !== 'latest') {
      chips.push({
        key: 'sort',
        label: `Urutan: ${getSortLabel(active.sort)}`,
      })
    }

    return chips
  }, [searchParams, categories])

  const hasActiveFilter = activeFilterChips.length > 0

  return {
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
  }
}
