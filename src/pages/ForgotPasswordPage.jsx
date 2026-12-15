import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, KeyRound, Mail } from 'lucide-react'
import { authService } from '../services/authService'

function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setFieldErrors({})

    try {
      const normalizedEmail = email.trim()
      const data = await authService.forgotPassword({ email: normalizedEmail })
      navigate('/reset-password', {
        state: {
          email: data.email || normalizedEmail,
          initialCooldown: Number(data.resend_available_in || 60),
          infoMessage:
            data.message ||
            'Jika email terdaftar dan aktif, kode OTP 6 digit telah dikirim ke email Anda.',
        },
      })
    } catch (error) {
      const responseData = error.response?.data
      setFieldErrors(responseData?.errors || {})
      setErrorMessage(
        responseData?.message || 'Gagal memproses permintaan reset kata sandi.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md items-center px-4 py-12 sm:py-16">
      <div className="w-full">
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <KeyRound className="size-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
            Lupa Kata Sandi
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Masukkan email akun Anda untuk menerima kode OTP 6 digit pengaturan ulang kata sandi.
          </p>
        </div>

        {errorMessage ? (
          <div className="ui-alert-error mt-5 text-xs">{errorMessage}</div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="forgot_email" className="ui-label">
              Email Akun
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="forgot_email"
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setErrorMessage('')
                  setFieldErrors({})
                }}
                placeholder="nama@email.com"
                className="ui-input-icon"
              />
            </div>
            {fieldErrors.email ? (
              <p className="ui-field-error">{fieldErrors.email[0]}</p>
            ) : null}
          </div>

          <button type="submit" disabled={submitting} className="ui-btn-primary w-full">
            {submitting ? 'Mengirim kode OTP...' : 'Kirim Kode OTP'}
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center border-t border-slate-100 pt-5 text-center">
          <Link
            to="/masuk"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke halaman Masuk
          </Link>
        </div>
      </div>
    </main>
  )
}

export default ForgotPasswordPage
