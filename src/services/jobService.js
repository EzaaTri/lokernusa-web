import api from './api'

export const jobService = {
  async getCategories() {
    const response = await api.get('/categories')
    return response.data
  },

  async getPublicJobs(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    )
    const response = await api.get('/jobs', { params: cleanParams })
    return response.data
  },

  async getPublicJobDetail(slug) {
    const response = await api.get(`/jobs/${slug}`)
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
