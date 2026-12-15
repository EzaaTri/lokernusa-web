import { Link } from 'react-router-dom'
import { Building2, Lock, Mail, MapPin, Phone, User, UserPlus } from 'lucide-react'
import { useRegisterForm } from '../hooks/useRegisterForm'

function RegisterPage() {
  const { form, submitting, errorMessage, fieldErrors, handleChange, handleRoleChange, handleSubmit } =
    useRegisterForm()

  return (
    <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-lg items-center px-4 py-12">
      <div className="ui-card w-full">
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <UserPlus className="size-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">Buat Akun LokerNusa</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Pilih peran akun sesuai kebutuhan Anda lalu lengkapi data dasar.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleRoleChange('pelamar')}
            className={`flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition ${
              form.role === 'pelamar'
                ? 'border-primary bg-primary-soft/70 ring-2 ring-primary/15'
                : 'border-border bg-card hover:border-hairline-input'
            }`}
          >
            <User className={`size-5 ${form.role === 'pelamar' ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className="mt-2 text-sm font-semibold text-foreground">Pelamar</span>
            <span className="mt-0.5 text-xs text-muted-foreground">Cari dan lamar pekerjaan</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('perusahaan')}
            className={`flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition ${
              form.role === 'perusahaan'
                ? 'border-primary bg-primary-soft/70 ring-2 ring-primary/15'
                : 'border-border bg-card hover:border-hairline-input'
            }`}
          >
            <Building2 className={`size-5 ${form.role === 'perusahaan' ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className="mt-2 text-sm font-semibold text-foreground">Perusahaan</span>
            <span className="mt-0.5 text-xs text-muted-foreground">Pasang lowongan dan rekrut</span>
          </button>
        </div>

        {errorMessage ? <div className="ui-alert-error mt-5">{errorMessage}</div> : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="ui-label">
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
                className="ui-input-icon"
              />
            </div>
            {fieldErrors.name ? <p className="ui-field-error">{fieldErrors.name[0]}</p> : null}
          </div>

          {form.role === 'perusahaan' ? (
            <div>
              <label htmlFor="company_name" className="ui-label">Nama Perusahaan</label>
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
                  className="ui-input-icon"
                />
              </div>
              {fieldErrors.company_name ? <p className="ui-field-error">{fieldErrors.company_name[0]}</p> : null}
            </div>
          ) : null}

          <div>
            <label htmlFor="email" className="ui-label">Email</label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="nama@email.com" className="ui-input-icon" />
            </div>
            {fieldErrors.email ? <p className="ui-field-error">{fieldErrors.email[0]}</p> : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="ui-label">Nomor Telepon</label>
              <div className="relative mt-1.5">
                <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="phone" name="phone" type="text" value={form.phone} onChange={handleChange} placeholder="0812xxxxxxxx" className="ui-input-icon" />
              </div>
              {fieldErrors.phone ? <p className="ui-field-error">{fieldErrors.phone[0]}</p> : null}
            </div>

            <div>
              <label htmlFor="city" className="ui-label">Domisili</label>
              <div className="relative mt-1.5">
                <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="city" name="city" type="text" value={form.city} onChange={handleChange} placeholder="Jakarta, Bandung..." className="ui-input-icon" />
              </div>
              {fieldErrors.city ? <p className="ui-field-error">{fieldErrors.city[0]}</p> : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="password" className="ui-label">Kata Sandi</label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="password" name="password" type="password" required minLength={8} value={form.password} onChange={handleChange} placeholder="Minimal 8 karakter" className="ui-input-icon" />
              </div>
              {fieldErrors.password ? <p className="ui-field-error">{fieldErrors.password[0]}</p> : null}
            </div>

            <div>
              <label htmlFor="password_confirmation" className="ui-label">Konfirmasi Kata Sandi</label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="password_confirmation" name="password_confirmation" type="password" required minLength={8} value={form.password_confirmation} onChange={handleChange} placeholder="Ulangi kata sandi" className="ui-input-icon" />
              </div>
            </div>
          </div>

          <button type="submit" disabled={submitting} className="ui-btn-primary mt-2 w-full">
            {submitting ? 'Membuat akun...' : 'Daftar Akun'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Sudah punya akun?{' '}
          <Link to="/masuk" className="font-semibold text-primary hover:text-primary-deep hover:underline">Masuk di sini</Link>
        </p>
      </div>
    </main>
  )
}

export default RegisterPage
