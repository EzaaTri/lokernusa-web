import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDefaultRouteByRole, useAuth } from '../context/AuthContext'

export function useRegisterForm() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    role: 'pelamar',
    name: '',
    company_name: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    password_confirmation: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setErrorMessage('')
  }

  const handleRoleChange = (role) => {
    setForm((prev) => ({
      ...prev,
      role,
      company_name: role === 'perusahaan' ? prev.company_name : '',
    }))
    setFieldErrors((prev) => ({ ...prev, role: undefined, company_name: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setFieldErrors({})

    const payload = {
      role: form.role,
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      city: form.city || null,
      password: form.password,
      password_confirmation: form.password_confirmation,
    }
    if (form.role === 'perusahaan') {
      payload.company_name = form.company_name
    }

    try {
      const data = await register(payload)
      if (data.requires_verification) {
        navigate('/verifikasi-otp', {
          replace: true,
          state: {
            email: data.email || form.email,
            initialCooldown: data.resend_available_in || 60,
            infoMessage: data.message,
          },
        })
        return
      }
      navigate(getDefaultRouteByRole(data.user.role), { replace: true })
    } catch (error) {
      const res = error.response?.data
      setFieldErrors(res?.errors || {})
      setErrorMessage(res?.message || 'Pendaftaran gagal. Periksa kembali data yang Anda isi.')
    } finally {
      setSubmitting(false)
    }
  }

  return {
    form,
    submitting,
    errorMessage,
    fieldErrors,
    handleChange,
    handleRoleChange,
    handleSubmit,
  }
}
