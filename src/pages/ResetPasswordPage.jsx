import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { useResetPassword } from '@/hooks/useResetPassword'
import { cn } from '@/lib/utils'
import { evaluatePasswordMatch } from '@/utils/authValidation'

function ResetPasswordPage() {
  const state = useResetPassword()
  const passwordMatch = useMemo(
    () => evaluatePasswordMatch(state.password, state.passwordConfirmation),
    [state.password, state.passwordConfirmation]
  )

  return (
    <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md items-center px-4 py-12 sm:py-16">
      <div className="w-full">
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <ShieldCheck className="size-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Atur Ulang Kata Sandi
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Masukkan kode OTP 6 digit dari email Anda beserta kata sandi baru.
          </p>
        </div>

        {state.infoMessage ? (
          <div className="ui-alert-success mt-5 text-xs">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              {state.infoMessage}
            </span>
          </div>
        ) : null}

        {state.errorMessage ? (
          <div className="ui-alert-error mt-5 text-xs">{state.errorMessage}</div>
        ) : null}

        <form onSubmit={state.handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="reset_email" className="ui-label">
              Email Akun
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="reset_email"
                type="email"
                required
                value={state.email}
                onChange={(event) => state.setEmail(event.target.value)}
                placeholder="nama@email.com"
                className="ui-input-icon"
              />
            </div>
            {state.fieldErrors.email ? (
              <p className="ui-field-error">{state.fieldErrors.email[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="reset_otp" className="ui-label">
              Kode OTP 6 Digit
            </label>
            <input
              id="reset_otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              maxLength={6}
              value={state.otp}
              onChange={(event) => state.handleOtpChange(event.target.value)}
              placeholder="000000"
              className="ui-input tabular-figures mt-1.5 text-center text-2xl font-bold tracking-[0.5em]"
            />
            {state.fieldErrors.otp ? (
              <p className="ui-field-error">{state.fieldErrors.otp[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="new_password" className="ui-label">
              Kata Sandi Baru
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="new_password"
                type={state.showPassword ? 'text' : 'password'}
                required
                minLength={8}
                value={state.password}
                onChange={(event) => state.setPassword(event.target.value)}
                placeholder="Minimal 8 karakter"
                className="ui-input-icon pr-11"
              />
              <button
                type="button"
                onClick={() => state.setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                aria-label="Tampilkan kata sandi baru"
              >
                {state.showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {state.fieldErrors.password ? (
              <p className="ui-field-error">{state.fieldErrors.password[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="confirm_password" className="ui-label">
              Konfirmasi Kata Sandi Baru
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="confirm_password"
                type={state.showConfirm ? 'text' : 'password'}
                required
                minLength={8}
                value={state.passwordConfirmation}
                onChange={(event) => state.setPasswordConfirmation(event.target.value)}
                placeholder="Ulangi kata sandi baru"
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
                onClick={() => state.setShowConfirm((prev) => !prev)}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                aria-label="Tampilkan konfirmasi kata sandi"
              >
                {state.showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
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
            disabled={state.submitting || state.otp.length !== 6 || (passwordMatch.checked && !passwordMatch.matches)}
            className="ui-btn-primary w-full"
          >
            {state.submitting ? 'Menyimpan kata sandi...' : 'Simpan Kata Sandi Baru'}
          </button>
        </form>

        <div className="mt-5 flex flex-col items-center gap-2 border-t border-border/80 pt-5 text-center">
          <p className="text-xs text-muted-foreground">Belum menerima kode OTP atau kode kedaluwarsa?</p>
          <button
            type="button"
            disabled={state.resending || state.cooldown > 0}
            onClick={state.handleResend}
            className="ui-btn-secondary w-full py-2 text-xs"
          >
            <RefreshCw className={`size-3.5 ${state.resending ? 'animate-spin' : ''}`} />
            {state.resending
              ? 'Mengirim ulang...'
              : state.cooldown > 0
                ? `Kirim Ulang dalam ${state.cooldown} detik`
                : 'Kirim Ulang Kode OTP'}
          </button>

          <Link
            to="/masuk"
            className="mt-2 text-xs font-semibold text-primary hover:text-primary-deep hover:underline"
          >
            Kembali ke halaman Masuk
          </Link>
        </div>
      </div>
    </main>
  )
}

export default ResetPasswordPage
