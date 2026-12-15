import api from './api'

const CATEGORIES_CACHE_TTL_MS = 60000
let categoriesCache = { data: null, expiresAt: 0 }
let categoriesInFlight = null
const publicJobsInFlight = new Map()

export const jobService = {
  invalidateCategoriesCache() {
    categoriesCache = { data: null, expiresAt: 0 }
  },

  async getCategories({ force = false } = {}) {
    if (!force && categoriesCache.data && Date.now() < categoriesCache.expiresAt) {
      return categoriesCache.data
    }

    if (!force && categoriesInFlight) {
      return categoriesInFlight
    }

    categoriesInFlight = api
      .get('/categories')
      .then((response) => {
        categoriesCache = {
          data: response.data,
          expiresAt: Date.now() + CATEGORIES_CACHE_TTL_MS,
        }
        return response.data
      })
      .finally(() => {
        categoriesInFlight = null
      })

    return categoriesInFlight
  },

  async getPublicJobs(params = {}) {
    const cleanEntries = Object.entries(params)
      .filter(([, value]) => value !== '' && value !== null && value !== undefined)
      .sort(([a], [b]) => a.localeCompare(b))
    const cleanParams = Object.fromEntries(cleanEntries)
    const requestKey = JSON.stringify(cleanParams)

    if (publicJobsInFlight.has(requestKey)) {
      return publicJobsInFlight.get(requestKey)
    }

    const request = api
      .get('/jobs', { params: cleanParams })
      .then((response) => response.data)
      .finally(() => {
        publicJobsInFlight.delete(requestKey)
      })

    publicJobsInFlight.set(requestKey, request)
    return request
  },

  async getPublicJobDetail(slug) {
    const response = await api.get(`/jobs/${slug}`)
    return response.data
  },

  async getPublicCompanies(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    )
    const response = await api.get('/companies', { params: cleanParams })
    return response.data
  },

  async getPublicCompanyProfile(slug) {
    const response = await api.get(`/companies/${slug}`)
    return response.data
  },

  async getCompanyDashboard() {
    const response = await api.get('/company/dashboard')
    return response.data
  },

  async getCompanyJobs(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    )
    const response = await api.get('/company/jobs', { params: cleanParams })
    return response.data
  },

  async getCompanyJobDetail(id) {
    const response = await api.get(`/company/jobs/${id}`)
    return response.data
  },

  async createCompanyJob(payload) {
    const response = await api.post('/company/jobs', payload)
    return response.data
  },

  async updateCompanyJob(id, payload) {
    const response = await api.put(`/company/jobs/${id}`, payload)
    return response.data
  },

  async deleteCompanyJob(id) {
    const response = await api.delete(`/company/jobs/${id}`)
    return response.data
  },
}
