import api from './api'

export const savedJobService = {
  async getSavedJobs(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    )
    const response = await api.get('/saved-jobs', { params: cleanParams })
    return response.data
  },

  async toggleSaveJob(slug) {
    const response = await api.post(`/jobs/${slug}/save`)
    return response.data
  },

  async deleteSavedJob(savedJobId) {
    const response = await api.delete(`/saved-jobs/${savedJobId}`)
    return response.data
  },
}
