import { useEffect, useState } from 'react'
import { CheckCircle2, Eye, EyeOff, KeyRound, Lock, ShieldCheck, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

function PasswordFormCard({
  open,
  form,
  saving,
  message,
  error,
  fieldErrors,
  onOpen,
  onClose,
  onChange,
  onSubmit,
}) {
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    if (!open) {
      setShowCurrent(false)
      setShowNew(false)
      setShowConfirm(false)
      return
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !saving) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, saving, onClose])

  return (
    <>
      <section className="ui-card mt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground">Keamanan Akun</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Perbarui kata sandi secara berkala untuk menjaga keamanan akun LokerNusa Anda.
              </p>
            </div>
          </div>

          <Button variant="outline" onClick={onOpen}>
            <KeyRound data-icon="inline-start" />
            <span>Ganti Kata Sandi</span>
          </Button>
        </div>

        {message ? (
          <div className="ui-alert-success mt-4">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              {message}
            </span>
          </div>
        ) : null}
      </section>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="change-password-title"
        >
          <div
            className="fixed inset-0 bg-foreground/35 backdrop-blur-[2px]"
            onClick={() => {
              if (!saving) onClose()
            }}
          />

          <div className="relative z-10 w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-stripe-lg">
            <div className="flex items-start justify-between gap-3 border-b border-border/80 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <KeyRound className="size-4.5" />
                </div>
                <div>
                  <h2
                    id="change-password-title"
                    className="font-display text-lg font-semibold text-foreground"
                  >
                    Ganti Kata Sandi
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Masukkan kata sandi lama dan kata sandi baru minimal 8 karakter.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={onClose}
                aria-label="Tutup jendela ganti kata sandi"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-canvas-soft hover:text-foreground disabled:opacity-50"
              >
                <X className="size-4" />
              </button>
            </div>

            {error ? <div className="ui-alert-error mt-4 text-xs">{error}</div> : null}

            <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-4">
              <div>
                <label htmlFor="current_password" className="ui-label">
                  Kata Sandi Saat Ini
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="current_password"
                    name="current_password"
                    type={showCurrent ? 'text' : 'password'}
                    required
                    value={form.current_password}
                    onChange={onChange}
                    placeholder="Masukkan kata sandi saat ini"
                    className="ui-input-icon pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent((prev) => !prev)}
                    aria-label="Tampilkan kata sandi saat ini"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                  >
                    {showCurrent ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                {fieldErrors.current_password ? (
                  <p className="ui-field-error">{fieldErrors.current_password[0]}</p>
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
                    name="password"
                    type={showNew ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={form.password}
                    onChange={onChange}
                    placeholder="Minimal 8 karakter"
                    className="ui-input-icon pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((prev) => !prev)}
                    aria-label="Tampilkan kata sandi baru"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                  >
                    {showNew ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                {fieldErrors.password ? (
                  <p className="ui-field-error">{fieldErrors.password[0]}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="new_password_confirmation" className="ui-label">
                  Konfirmasi Kata Sandi Baru
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="new_password_confirmation"
                    name="password_confirmation"
                    type={showConfirm ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={form.password_confirmation}
                    onChange={onChange}
                    placeholder="Ulangi kata sandi baru"
                    className="ui-input-icon pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label="Tampilkan konfirmasi kata sandi baru"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                  >
                    {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-end gap-2.5 border-t border-border/80 pt-4">
                <Button variant="outline" disabled={saving} onClick={onClose}>
                  Batal
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? 'Menyimpan...' : 'Simpan Kata Sandi'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default PasswordFormCard
