import { CheckCircle2, KeyRound } from 'lucide-react'

function PasswordFormCard({
  form,
  saving,
  message,
  error,
  fieldErrors,
  onChange,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="mt-8">
      <section className="ui-card">
        <div className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
          <KeyRound className="size-4 text-primary" />
          <h2>Ubah Kata Sandi</h2>
        </div>

        {message ? (
          <div className="ui-alert-success mt-4">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {message}
            </span>
          </div>
        ) : null}

        {error ? <div className="ui-alert-error mt-4">{error}</div> : null}

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="current_password" className="ui-label">Kata Sandi Saat Ini</label>
            <input
              id="current_password"
              name="current_password"
              type="password"
              required
              value={form.current_password}
              onChange={onChange}
              className="ui-input mt-1.5"
            />
            {fieldErrors.current_password ? (
              <p className="ui-field-error">{fieldErrors.current_password[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="new_password" className="ui-label">Kata Sandi Baru</label>
            <input
              id="new_password"
              name="password"
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={onChange}
              className="ui-input mt-1.5"
            />
            {fieldErrors.password ? (
              <p className="ui-field-error">{fieldErrors.password[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="new_password_confirmation" className="ui-label">
              Konfirmasi Kata Sandi
            </label>
            <input
              id="new_password_confirmation"
              name="password_confirmation"
              type="password"
              required
              minLength={8}
              value={form.password_confirmation}
              onChange={onChange}
              className="ui-input mt-1.5"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button type="submit" disabled={saving} className="ui-btn-dark">
            {saving ? 'Memperbarui...' : 'Perbarui Kata Sandi'}
          </button>
        </div>
      </section>
    </form>
  )
}

export default PasswordFormCard
