import api from './api'

export const applicationService = {
  async applyJob(slug, formData) {
    const response = await api.post(`/jobs/${slug}/apply`, formData)
    return response.data
  },

  async getMyApplications(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    )
    const response = await api.get('/applications', { params: cleanParams })
    return response.data
  },

  async cancelApplication(applicationId) {
    const response = await api.delete(`/applications/${applicationId}`)
    return response.data
  },

  async getCompanyApplications(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    )
    const response = await api.get('/company/applications', { params: cleanParams })
    return response.data
  },

  async updateApplicationStatus(applicationId, payload) {
    const response = await api.patch(`/company/applications/${applicationId}/status`, payload)
    return response.data
  },

  async exportCompanyApplicationsCsv(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    )
    const response = await api.get('/company/applications/export', {
      params: cleanParams,
      responseType: 'blob',
    })

    const disposition = response.headers['content-disposition'] || ''
    const match = disposition.match(/filename="?([^"]+)"?/i)
    const filename = match?.[1] || 'daftar-pelamar-lokernusa.csv'

    const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' })
    const blobUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setTimeout(() => {
      URL.revokeObjectURL(blobUrl)
    }, 30000)
  },

  async openCvPdf(applicationId, filename = 'cv.pdf') {
    const response = await api.get(`/applications/${applicationId}/cv`, {
      responseType: 'blob',
    })
    const blob = new Blob([response.data], { type: 'application/pdf' })
    const blobUrl = URL.createObjectURL(blob)

    const opened = window.open(blobUrl, '_blank', 'noopener,noreferrer')
    if (!opened) {
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }

    setTimeout(() => {
      URL.revokeObjectURL(blobUrl)
    }, 60000)
  },
}
