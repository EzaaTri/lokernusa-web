import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { getDefaultRouteByRole, useAuth } from '../context/AuthContext'

export function useVerifyOtp() {
  const { verifyOtp, resendOtp } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const initialEmail = location.state?.email || searchParams.get('email') || ''
  const initialCooldown = Number(location.state?.initialCooldown || 0)

  const [email, setEmail] = useState(initialEmail)
  const [otp, setOtp] = useState('')
  const [cooldown, setCooldown] = useState(initialCooldown)
  const [submitting, setSubmitting] = useState(false)
  const [resending, setResending] = useState(false)
  const [infoMessage, setInfoMessage] = useState(location.state?.infoMessage || '')
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  useEffect(() => {
    if (cooldown <= 0) return undefined
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldown])

  const handleOtpChange = (value) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 6)
    setOtp(digitsOnly)
    setFieldErrors((prev) => ({ ...prev, otp: undefined }))
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setFieldErrors({})

    try {
      const data = await verifyOtp({ email: email.trim(), otp })
      const needsCompletion =
        Boolean(data.needs_profile_completion) ||
        data.user?.profile_status?.is_complete === false

      if (needsCompletion && (data.user?.role === 'pelamar' || data.user?.role === 'perusahaan')) {
        navigate('/lengkapi-profil', {
          replace: true,
          state: { fromRegistration: true },
        })
        return
      }

      navigate(getDefaultRouteByRole(data.user.role), { replace: true })
    } catch (error) {
      const res = error.response?.data
      setFieldErrors(res?.errors || {})
      setErrorMessage(res?.message || 'Verifikasi OTP gagal. Periksa kembali kode Anda.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleResend = async () => {
    if (!email.trim()) {
      setErrorMessage('Masukkan alamat email Anda terlebih dahulu.')
      return
    }
    setResending(true)
    setErrorMessage('')
    setInfoMessage('')

    try {
      const data = await resendOtp({ email: email.trim() })
      setInfoMessage(data.message || 'Kode OTP baru telah dikirim ke email Anda.')
      setCooldown(Number(data.resend_available_in || 60))
    } catch (error) {
      const res = error.response?.data
      if (res?.retry_after) {
        setCooldown(Number(res.retry_after))
      }
      setErrorMessage(res?.message || 'Gagal mengirim ulang kode OTP.')
    } finally {
      setResending(false)
    }
  }

  return {
    email,
    otp,
    cooldown,
    submitting,
    resending,
    infoMessage,
    errorMessage,
    fieldErrors,
    setEmail,
    handleOtpChange,
    handleSubmit,
    handleResend,
  }
}
