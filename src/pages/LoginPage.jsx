import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2, Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react'
import { getDefaultRouteByRole, useAuth } from '../context/AuthContext'

function LoginPage() {
  const { login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: location.state?.email || '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState(location.state?.successMessage || '')
  const [errorMessage, setErrorMessage] = useState('')
  const [unverifiedEmail, setUnverifiedEmail] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setSuccessMessage('')
    setErrorMessage('')
    setUnverifiedEmail('')
    setFieldErrors({})

    try {
      const data = await login(form)
      navigate(getDefaultRouteByRole(data.user.role), { replace: true })
    } catch (error) {
      const responseData = error.response?.data
      setFieldErrors(responseData?.errors || {})
      if (responseData?.requires_verification) {
        setUnverifiedEmail(responseData.email || form.email)
      }
      setErrorMessage(
        responseData?.message || 'Gagal masuk. Periksa kembali email dan kata sandi Anda.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md items-center px-4 py-12">
      <div className="ui-card w-full shadow-stripe-md">
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <LogIn className="size-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
            Masuk ke LokerNusa
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Gunakan email dan kata sandi akun Anda untuk melanjutkan.
          </p>
        </div>

        {successMessage ? (
          <div className="ui-alert-success mt-6 text-xs">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {successMessage}
            </span>
          </div>
        ) : null}

        {errorMessage ? (
          <div className="mt-6 space-y-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <p>{errorMessage}</p>
            {unverifiedEmail ? (
              <Link
                to="/verifikasi-otp"
                state={{ email: unverifiedEmail, initialCooldown: 0 }}
                className="inline-block font-semibold text-primary hover:text-primary-deep underline"
              >
                Masukkan atau kirim ulang kode OTP sekarang
              </Link>
            ) : null}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="ui-label">
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                className="ui-input-icon"
              />
            </div>
            {fieldErrors.email ? (
              <p className="ui-field-error">{fieldErrors.email[0]}</p>
            ) : null}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="ui-label">
                Kata Sandi
              </label>
              <Link
                to="/lupa-password"
                className="text-xs font-semibold text-primary hover:text-primary-deep hover:underline"
              >
                Lupa kata sandi?
              </Link>
            </div>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Masukkan kata sandi"
                className="ui-input-icon pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                aria-label="Tampilkan atau sembunyikan kata sandi"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {fieldErrors.password ? (
              <p className="ui-field-error">{fieldErrors.password[0]}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="ui-btn-primary mt-2 w-full"
          >
            {submitting ? 'Sedang masuk...' : 'Masuk'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Belum punya akun?{' '}
          <Link to="/daftar" className="font-semibold text-primary hover:text-primary-deep hover:underline">
            Daftar sekarang
          </Link>
        </p>
      </div>
    </main>
  )
}

export default LoginPage
