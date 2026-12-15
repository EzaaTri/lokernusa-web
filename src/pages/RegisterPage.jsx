import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Building2, Lock, Mail, MapPin, Phone, User, UserPlus } from 'lucide-react'
import { getDefaultRouteByRole, useAuth } from '../context/AuthContext'

function RegisterPage() {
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
      navigate(getDefaultRouteByRole(data.user.role), { replace: true })
    } catch (error) {
      const responseData = error.response?.data
      setFieldErrors(responseData?.errors || {})
      setErrorMessage(
        responseData?.message || 'Pendaftaran gagal. Periksa kembali data yang Anda isi.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-lg items-center px-4 py-12">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <UserPlus className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Buat Akun LokerNusa
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Pilih peran akun sesuai kebutuhan Anda lalu lengkapi data dasar.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleRoleChange('pelamar')}
            className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
              form.role === 'pelamar'
                ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-100'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <User
              className={`h-5 w-5 ${
                form.role === 'pelamar' ? 'text-blue-600' : 'text-slate-400'
              }`}
            />
            <span className="mt-2 text-sm font-semibold text-slate-900">Pelamar</span>
            <span className="mt-0.5 text-xs text-slate-500">Cari dan lamar pekerjaan</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('perusahaan')}
            className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
              form.role === 'perusahaan'
                ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-100'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <Building2
              className={`h-5 w-5 ${
                form.role === 'perusahaan' ? 'text-blue-600' : 'text-slate-400'
              }`}
            />
            <span className="mt-2 text-sm font-semibold text-slate-900">Perusahaan</span>
            <span className="mt-0.5 text-xs text-slate-500">Pasang lowongan dan rekrut</span>
          </button>
        </div>

        {errorMessage ? (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errorMessage}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700">
              {form.role === 'perusahaan' ? 'Nama Penanggung Jawab Akun' : 'Nama Lengkap'}
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder={form.role === 'perusahaan' ? 'Contoh: Rina Wijaya (HRD)' : 'Contoh: Budi Santoso'}
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
            </div>
            {fieldErrors.name ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.name[0]}</p>
            ) : null}
          </div>

          {form.role === 'perusahaan' ? (
            <div>
              <label htmlFor="company_name" className="block text-sm font-medium text-slate-700">
                Nama Perusahaan
              </label>
              <div className="relative mt-1.5">
                <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="company_name"
                  name="company_name"
                  type="text"
                  required
                  value={form.company_name}
                  onChange={handleChange}
                  placeholder="Contoh: PT Nusantara Tech Indonesia"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                />
              </div>
              {fieldErrors.company_name ? (
                <p className="mt-1 text-xs text-rose-600">{fieldErrors.company_name[0]}</p>
              ) : null}
            </div>
          ) : null}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
            </div>
            {fieldErrors.email ? (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.email[0]}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                Nomor Telepon
              </label>
              <div className="relative mt-1.5">
                <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="0812xxxxxxxx"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                />
              </div>
              {fieldErrors.phone ? (
                <p className="mt-1 text-xs text-rose-600">{fieldErrors.phone[0]}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="city" className="block text-sm font-medium text-slate-700">
                Domisili
              </label>
              <div className="relative mt-1.5">
                <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Jakarta, Bandung..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                />
              </div>
              {fieldErrors.city ? (
                <p className="mt-1 text-xs text-rose-600">{fieldErrors.city[0]}</p>
              ) : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Kata Sandi
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimal 8 karakter"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                />
              </div>
              {fieldErrors.password ? (
                <p className="mt-1 text-xs text-rose-600">{fieldErrors.password[0]}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="password_confirmation"
                className="block text-sm font-medium text-slate-700"
              >
                Konfirmasi Kata Sandi
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password_confirmation"
                  name="password_confirmation"
                  type="password"
                  required
                  minLength={8}
                  value={form.password_confirmation}
                  onChange={handleChange}
                  placeholder="Ulangi kata sandi"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Membuat akun...' : 'Daftar Akun'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Sudah punya akun?{' '}
          <Link to="/masuk" className="font-semibold text-blue-600 hover:text-blue-700">
            Masuk di sini
          </Link>
        </p>
      </div>
    </main>
  )
}

export default RegisterPage
