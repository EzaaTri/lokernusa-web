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
}
