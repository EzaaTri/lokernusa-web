import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDefaultRouteByRole, useAuth } from '@/context/AuthContext'
import {
  evaluatePasswordMatch,
  evaluatePasswordRules,
  validateRegistrationEmail,
} from '@/utils/authValidation'

export function useRegisterForm() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    role: 'pelamar',
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const emailValidation = useMemo(
    () => validateRegistrationEmail(form.email, form.role),
    [form.email, form.role]
  )
  const passwordValidation = useMemo(
    () => evaluatePasswordRules(form.password),
    [form.password]
  )
  const passwordMatch = useMemo(
    () => evaluatePasswordMatch(form.password, form.password_confirmation),
    [form.password, form.password_confirmation]
  )

  const canSubmit =
    Boolean(form.name.trim()) &&
    emailValidation.valid &&
    passwordValidation.isValid &&
    passwordMatch.matches

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setErrorMessage('')
  }

  const handleRoleChange = (role) => {
    setForm((prev) => ({ ...prev, role }))
    setFieldErrors((prev) => ({ ...prev, role: undefined, email: undefined }))
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!canSubmit) {
      setErrorMessage('Periksa kembali format email, syarat kata sandi, dan konfirmasi kata sandi Anda.')
      return
    }

    setSubmitting(true)
    setErrorMessage('')
    setFieldErrors({})

    const payload = {
      role: form.role,
      name: form.name,
      email: form.email,
      password: form.password,
      password_confirmation: form.password_confirmation,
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
    emailValidation,
    passwordValidation,
    passwordMatch,
    canSubmit,
    handleChange,
    handleRoleChange,
    handleSubmit,
  }
}
