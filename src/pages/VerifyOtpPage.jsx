import { Link } from 'react-router-dom'
import { CheckCircle2, Mail, RefreshCw, ShieldCheck } from 'lucide-react'
import { useVerifyOtp } from '../hooks/useVerifyOtp'

function VerifyOtpPage() {
  const state = useVerifyOtp()

  return (
    <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md items-center px-4 py-12 sm:py-16">
      <div className="w-full">
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <ShieldCheck className="size-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
            Verifikasi Email OTP
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Masukkan 6 digit kode OTP yang telah dikirim ke kotak masuk email Anda.
          </p>
        </div>

        {state.infoMessage ? (
          <div className="ui-alert-success mt-5 text-xs">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {state.infoMessage}
            </span>
          </div>
        ) : null}

        {state.errorMessage ? <div className="ui-alert-error mt-5 text-xs">{state.errorMessage}</div> : null}

        <form onSubmit={state.handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="otp_email" className="ui-label">Email Terdaftar</label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="otp_email"
                type="email"
                required
                value={state.email}
                onChange={(e) => state.setEmail(e.target.value)}
                placeholder="nama@gmail.com"
                className="ui-input-icon"
              />
            </div>
            {state.fieldErrors.email ? (
              <p className="ui-field-error">{state.fieldErrors.email[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="otp_code" className="ui-label">Kode OTP 6 Digit</label>
            <input
              id="otp_code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              maxLength={6}
              value={state.otp}
              onChange={(e) => state.handleOtpChange(e.target.value)}
              placeholder="000000"
              className="ui-input mt-1.5 text-center text-2xl font-bold tracking-[0.5em]"
            />
            {state.fieldErrors.otp ? (
              <p className="ui-field-error">{state.fieldErrors.otp[0]}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={state.submitting || state.otp.length !== 6}
            className="ui-btn-primary w-full"
          >
            {state.submitting ? 'Memverifikasi...' : 'Verifikasi dan Masuk'}
          </button>
        </form>

        <div className="mt-5 flex flex-col items-center gap-2 border-t border-slate-100 pt-5 text-center">
          <p className="text-xs text-slate-500">Belum menerima kode OTP atau kode kedaluwarsa?</p>
          <button
            type="button"
            disabled={state.resending || state.cooldown > 0}
            onClick={state.handleResend}
            className="ui-btn-secondary w-full py-2 text-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${state.resending ? 'animate-spin' : ''}`} />
            {state.resending
              ? 'Mengirim ulang...'
              : state.cooldown > 0
                ? `Kirim Ulang dalam ${state.cooldown} detik`
                : 'Kirim Ulang Kode OTP'}
          </button>

          <Link to="/masuk" className="mt-2 text-xs font-semibold text-primary hover:text-primary-deep hover:underline">
            Kembali ke halaman Masuk
          </Link>
        </div>
      </div>
    </main>
  )
}

export default VerifyOtpPage
