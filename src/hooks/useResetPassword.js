import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'

export function useResetPassword() {
  const location = useLocation()
  const navigate = useNavigate()

  const initialEmail = location.state?.email || ''
  const initialCooldown = Number(location.state?.initialCooldown || 0)
  const initialInfo = location.state?.infoMessage || ''

  const [email, setEmail] = useState(initialEmail)
  const [otp, setOtp] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [cooldown, setCooldown] = useState(initialCooldown)
  const [submitting, setSubmitting] = useState(false)
  const [resending, setResending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [infoMessage, setInfoMessage] = useState(initialInfo)
  const [fieldErrors, setFieldErrors] = useState({})

  useEffect(() => {
    if (cooldown <= 0) return undefined
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldown])

  const handleOtpChange = (value) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 6)
    setOtp(digitsOnly)
    setErrorMessage('')
    setFieldErrors((prev) => ({ ...prev, otp: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setInfoMessage('')
    setFieldErrors({})

    try {
      const data = await authService.resetPassword({
        email: email.trim(),
        otp,
        password,
        password_confirmation: passwordConfirmation,
      })

      navigate('/masuk', {
        replace: true,
        state: {
          email: email.trim(),
          successMessage:
            data.message || 'Kata sandi berhasil diatur ulang. Silakan masuk kembali.',
        },
      })
    } catch (error) {
      const responseData = error.response?.data
      setFieldErrors(responseData?.errors || {})
      setErrorMessage(
        responseData?.message || 'Gagal mengatur ulang kata sandi. Periksa kembali data Anda.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const handleResend = async () => {
    if (!email.trim()) {
      setErrorMessage('Masukkan alamat email terlebih dahulu untuk mengirim ulang OTP.')
      return
    }

    setResending(true)
    setErrorMessage('')
    setInfoMessage('')
    setFieldErrors({})

    try {
      const data = await authService.forgotPassword({ email: email.trim() })
      setInfoMessage(data.message || 'Kode OTP reset kata sandi baru telah dikirim.')
      setCooldown(Number(data.resend_available_in || 60))
    } catch (error) {
      const responseData = error.response?.data
      if (responseData?.retry_after) {
        setCooldown(Number(responseData.retry_after))
      }
      setErrorMessage(responseData?.message || 'Gagal mengirim ulang kode OTP.')
    } finally {
      setResending(false)
    }
  }

  return {
    email,
    setEmail,
    otp,
    handleOtpChange,
    password,
    setPassword,
    passwordConfirmation,
    setPasswordConfirmation,
    showPassword,
    setShowPassword,
    showConfirm,
    setShowConfirm,
    cooldown,
    submitting,
    resending,
    errorMessage,
    infoMessage,
    fieldErrors,
    handleSubmit,
    handleResend,
  }
}
