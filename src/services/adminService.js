import api from './api'

const clean = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
  )

export const adminService = {
  async getDashboard() {
    const response = await api.get('/admin/dashboard')
    return response.data
  },

  async getCategories(params = {}) {
    const response = await api.get('/admin/categories', { params: clean(params) })
    return response.data
  },

  async createCategory(payload) {
    const response = await api.post('/admin/categories', payload)
    return response.data
  },

  async updateCategory(categoryId, payload) {
    const response = await api.put(`/admin/categories/${categoryId}`, payload)
    return response.data
  },

  async deleteCategory(categoryId) {
    const response = await api.delete(`/admin/categories/${categoryId}`)
    return response.data
  },

  async getCompanies(params = {}) {
    const response = await api.get('/admin/companies', { params: clean(params) })
    return response.data
  },

  async toggleCompanyVerify(companyId) {
    const response = await api.patch(`/admin/companies/${companyId}/verify`)
    return response.data
  },

  async getJobs(params = {}) {
    const response = await api.get('/admin/jobs', { params: clean(params) })
    return response.data
  },

  async updateJobStatus(jobId, status) {
    const response = await api.patch(`/admin/jobs/${jobId}/status`, { status })
    return response.data
  },

  async deleteJob(jobId) {
    const response = await api.delete(`/admin/jobs/${jobId}`)
    return response.data
  },

  async getUsers(params = {}) {
    const response = await api.get('/admin/users', { params: clean(params) })
    return response.data
  },

  async createAdmin(payload) {
    const response = await api.post('/admin/admins', payload)
    return response.data
  },

  async toggleUserActive(userId) {
    const response = await api.patch(`/admin/users/${userId}/toggle-active`)
    return response.data
  },

  async deleteUser(userId, reason = '') {
    const trimmedReason = String(reason || '').trim()
    const response = await api.delete(`/admin/users/${userId}`, {
      data: trimmedReason ? { reason: trimmedReason } : {},
    })
    return response.data
  },
}
