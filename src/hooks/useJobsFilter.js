import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { jobService } from '../services/jobService'

const EMPTY_FILTERS = {
  search: '',
  category: '',
  location: '',
  employment_type: '',
  work_mode: '',
  sort: 'latest',
}

export function useJobsFilter() {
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
    setFilters(EMPTY_FILTERS)
    setSearchParams({})
  }

  const hasActiveFilter =
    Boolean(searchParams.get('search')) ||
    Boolean(searchParams.get('category')) ||
    Boolean(searchParams.get('location')) ||
    Boolean(searchParams.get('employment_type')) ||
    Boolean(searchParams.get('work_mode')) ||
    (searchParams.get('sort') && searchParams.get('sort') !== 'latest')

  return {
    categories,
    jobs,
    meta,
    filters,
    loading,
    error,
    hasActiveFilter,
    applyParams,
    handleFilterChange,
    handleSearchSubmit,
    handleReset,
  }
}
