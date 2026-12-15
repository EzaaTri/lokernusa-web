import { CheckCircle2, Clock, Search, ShieldCheck, ShieldOff } from 'lucide-react'
import { getCompanyInitials } from '../../utils/jobFormatters'

function AdminCompaniesTab({
  companies,
  search,
  verifiedFilter,
  busyId,
  onSearchChange,
  onVerifiedFilterChange,
  onToggleVerify,
}) {
  return (
    <section className="ui-card-compact p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Verifikasi Perusahaan</h2>
          <p className="text-xs text-slate-500">
            Tinjau profil perusahaan dan aktifkan atau batalkan lencana terverifikasi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari nama atau email..."
              className="ui-input-icon py-2 pl-9"
            />
          </div>

          <select
            value={verifiedFilter}
            onChange={(e) => onVerifiedFilterChange(e.target.value)}
            className="ui-input w-auto py-2"
          >
            <option value="">Semua Status</option>
            <option value="true">Terverifikasi</option>
            <option value="false">Menunggu Verifikasi</option>
          </select>
        </div>
      </div>

      <div className="mt-4 divide-y divide-slate-100">
        {companies.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">Tidak ada perusahaan pada filter ini.</p>
        ) : (
          companies.map((company) => (
            <div key={company.id} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                {company.logo_url ? (
                  <img src={company.logo_url} alt={company.name} className="company-logo-img h-12 w-12" />
                ) : (
                  <div className="company-logo-fallback h-12 w-12 text-sm">
                    {getCompanyInitials(company.name)}
                  </div>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-slate-900">{company.name}</p>
                    {company.is_verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Terverifikasi
                      </span>
                    ) : (
                      <span className="ui-badge-amber inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        Menunggu Verifikasi
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    {company.industry || 'Industri belum diisi'} · {company.location || '-'} ·{' '}
                    {company.user?.email || '-'} · {company.job_vacancies_count || 0} lowongan
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={busyId === company.id}
                onClick={() => onToggleVerify(company.id)}
                className={company.is_verified ? 'ui-btn-danger-soft' : 'ui-btn-primary px-3.5 py-2 text-xs'}
              >
                {company.is_verified ? (
                  <>
                    <ShieldOff className="h-3.5 w-3.5" />
                    Batalkan Verifikasi
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verifikasi
                  </>
                )}
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default AdminCompaniesTab
