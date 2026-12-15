import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  Check,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus,
  XCircle,
} from 'lucide-react'
import { useRegisterForm } from '@/hooks/useRegisterForm'
import { cn } from '@/lib/utils'

function RegisterPage() {
  const {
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
  } = useRegisterForm()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const strengthBarClass =
    passwordValidation.passedCount >= 4
      ? 'bg-emerald-500'
      : passwordValidation.passedCount >= 2
        ? 'bg-amber-500'
        : 'bg-destructive'

  return (
    <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md items-center px-4 py-12 sm:py-16">
      <div className="w-full">
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <UserPlus className="size-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Buat Akun LokerNusa
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Cukup isi data dasar untuk mendaftar. Detail profil dapat Anda lengkapi setelah verifikasi email.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleRoleChange('pelamar')}
            className={cn(
              'flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition',
              form.role === 'pelamar'
                ? 'border-primary bg-primary-soft/70 ring-2 ring-primary/15'
                : 'border-border bg-background hover:border-hairline-input'
            )}
          >
            <User
              className={cn(
                'size-5',
                form.role === 'pelamar' ? 'text-primary' : 'text-muted-foreground'
              )}
            />
            <span className="mt-2 text-sm font-semibold text-foreground">Pelamar</span>
            <span className="mt-0.5 text-xs text-muted-foreground">Gunakan email @gmail.com</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('perusahaan')}
            className={cn(
              'flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition',
              form.role === 'perusahaan'
                ? 'border-primary bg-primary-soft/70 ring-2 ring-primary/15'
                : 'border-border bg-background hover:border-hairline-input'
            )}
          >
            <Building2
              className={cn(
                'size-5',
                form.role === 'perusahaan' ? 'text-primary' : 'text-muted-foreground'
              )}
            />
            <span className="mt-2 text-sm font-semibold text-foreground">Perusahaan</span>
            <span className="mt-0.5 text-xs text-muted-foreground">Bisa pakai email kantor</span>
          </button>
        </div>

        {errorMessage ? <div className="ui-alert-error mt-5">{errorMessage}</div> : null}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="ui-label">
              {form.role === 'perusahaan' ? 'Nama Penanggung Jawab Akun' : 'Nama Lengkap'}
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder={
                  form.role === 'perusahaan' ? 'Contoh: Rina Wijaya (HRD)' : 'Contoh: Budi Santoso'
                }
                className="ui-input-icon"
              />
            </div>
            {fieldErrors.name ? <p className="ui-field-error">{fieldErrors.name[0]}</p> : null}
          </div>

          <div>
            <label htmlFor="email" className="ui-label">
              {form.role === 'perusahaan' ? 'Email Perusahaan' : 'Email Gmail'}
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
                placeholder={
                  form.role === 'perusahaan' ? 'hrd@perusahaan.id' : 'nama@gmail.com'
                }
                className={cn(
                  'ui-input-icon',
                  !emailValidation.empty &&
                    (emailValidation.valid
                      ? 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/15'
                      : 'border-destructive focus:border-destructive focus:ring-destructive/15')
                )}
              />
            </div>
            {fieldErrors.email ? (
              <p className="ui-field-error">{fieldErrors.email[0]}</p>
            ) : !emailValidation.empty ? (
              <p
                className={cn(
                  'mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium',
                  emailValidation.valid ? 'text-emerald-700' : 'text-destructive'
                )}
              >
                {emailValidation.valid ? (
                  <CheckCircle2 className="size-3.5 shrink-0" />
                ) : (
                  <XCircle className="size-3.5 shrink-0" />
                )}
                <span>{emailValidation.message}</span>
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                {form.role === 'pelamar'
                  ? 'Pendaftaran pelamar wajib memakai alamat @gmail.com aktif untuk menerima OTP.'
                  : 'Gunakan email domain kantor atau email aktif perusahaan untuk menerima kode OTP.'}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="ui-label">
              Kata Sandi
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                value={form.password}
                onChange={handleChange}
                placeholder="Minimal 8 karakter, huruf besar, kecil & angka"
                className={cn(
                  'ui-input-icon pr-11',
                  !passwordValidation.empty &&
                    (passwordValidation.isValid
                      ? 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/15'
                      : 'border-amber-400 focus:border-amber-500 focus:ring-amber-500/15')
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Tampilkan atau sembunyikan kata sandi"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {fieldErrors.password ? (
              <p className="ui-field-error">{fieldErrors.password[0]}</p>
            ) : null}

            {!passwordValidation.empty ? (
              <div className="mt-2.5 flex flex-col gap-2 rounded-lg border border-border bg-canvas-soft p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-muted-foreground">Kekuatan kata sandi</span>
                  <span
                    className={cn(
                      'font-semibold',
                      passwordValidation.isValid
                        ? 'text-emerald-700'
                        : passwordValidation.passedCount >= 2
                          ? 'text-amber-700'
                          : 'text-destructive'
                    )}
                  >
                    {passwordValidation.strengthLabel}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className={cn(
                        'h-1.5 rounded-full transition-colors',
                        passwordValidation.passedCount >= step ? strengthBarClass : 'bg-border'
                      )}
                    />
                  ))}
                </div>

                <ul className="grid gap-1 pt-0.5 sm:grid-cols-2">
                  {passwordValidation.items.map((item) => (
                    <li
                      key={item.key}
                      className={cn(
                        'inline-flex items-center gap-1.5 text-xs',
                        item.passed ? 'font-medium text-emerald-700' : 'text-muted-foreground'
                      )}
                    >
                      {item.passed ? (
                        <Check className="size-3.5 shrink-0 text-emerald-600" />
                      ) : (
                        <Circle className="size-3 shrink-0 text-muted-foreground/60" />
                      )}
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div>
            <label htmlFor="password_confirmation" className="ui-label">
              Konfirmasi Kata Sandi
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="password_confirmation"
                name="password_confirmation"
                type={showConfirm ? 'text' : 'password'}
                required
                minLength={8}
                value={form.password_confirmation}
                onChange={handleChange}
                placeholder="Ulangi kata sandi"
                className={cn(
                  'ui-input-icon pr-11',
                  passwordMatch.checked &&
                    (passwordMatch.matches
                      ? 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/15'
                      : 'border-destructive focus:border-destructive focus:ring-destructive/15')
                )}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label="Tampilkan atau sembunyikan konfirmasi kata sandi"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
              >
                {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {passwordMatch.checked ? (
              <p
                className={cn(
                  'mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium',
                  passwordMatch.matches ? 'text-emerald-700' : 'text-destructive'
                )}
              >
                {passwordMatch.matches ? (
                  <CheckCircle2 className="size-3.5 shrink-0" />
                ) : (
                  <XCircle className="size-3.5 shrink-0" />
                )}
                <span>{passwordMatch.message}</span>
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={submitting || !canSubmit}
            className="ui-btn-primary mt-2 w-full"
          >
            {submitting ? 'Membuat akun...' : 'Daftar Akun'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Sudah punya akun?{' '}
          <Link
            to="/masuk"
            className="font-semibold text-primary hover:text-primary-deep hover:underline"
          >
            Masuk di sini
          </Link>
        </p>
      </div>
    </main>
  )
}

export default RegisterPage
