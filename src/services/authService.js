import api from './api'

export const authService = {
  async register(payload) {
    const response = await api.post('/auth/register', payload)
    return response.data
  },

  async verifyOtp(payload) {
    const response = await api.post('/auth/verify-otp', payload)
    return response.data
  },

  async resendOtp(payload) {
    const response = await api.post('/auth/resend-otp', payload)
    return response.data
  },

  async forgotPassword(payload) {
    const response = await api.post('/auth/forgot-password', payload)
    return response.data
  },

  async resetPassword(payload) {
    const response = await api.post('/auth/reset-password', payload)
    return response.data
  },

  async login(payload) {
    const response = await api.post('/auth/login', payload)
    return response.data
  },

  async logout() {
    const response = await api.post('/auth/logout')
    return response.data
  },

  async getMe() {
    const response = await api.get('/auth/me')
    return response.data
  },

  async updateProfile(formData) {
    const response = await api.post('/profile', formData)
    return response.data
  },

  async updatePassword(payload) {
    const response = await api.put('/profile/password', payload)
    return response.data
  },

  async openDefaultCvPdf(filename = 'cv-utama.pdf') {
    const response = await api.get('/profile/cv', {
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

  async openVerificationDocument(filename = 'dokumen-verifikasi') {
    const response = await api.get('/profile/verification-document', {
      responseType: 'blob',
    })
    const mimeType = response.headers?.['content-type'] || 'application/octet-stream'
    const blob = new Blob([response.data], { type: mimeType })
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
