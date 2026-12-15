import { CheckCircle2, Clock, FileCheck2, FileText, Search, ShieldCheck, ShieldOff } from 'lucide-react'
import {
  getCompanyInitials,
  getVerificationDocumentTypeLabel,
} from '@/utils/jobFormatters'

function AdminCompaniesTab({
  companies,
  search,
  verifiedFilter,
  busyId,
  onSearchChange,
  onVerifiedFilterChange,
  onToggleVerify,
  onOpenDocument,
}) {
  return (
    <section className="ui-card-compact p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
        <div>
          <h2 className="font-display text-base font-semibold text-foreground">Verifikasi Perusahaan</h2>
          <p className="text-xs text-muted-foreground">
            Tinjau profil serta dokumen legalitas perusahaan sebelum mengaktifkan status terverifikasi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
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

      <div className="mt-4 divide-y divide-border/70">
        {companies.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Tidak ada perusahaan pada filter ini.
          </p>
        ) : (
          companies.map((company) => {
            const hasDoc = Boolean(company.has_verification_document)
            const openingDoc = busyId === `doc-${company.id}`

            return (
              <div
                key={company.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3.5">
                  {company.logo_url ? (
                    <img
                      src={company.logo_url}
                      alt={company.name}
                      className="company-logo-img size-12"
                    />
                  ) : (
                    <div className="company-logo-fallback size-12 text-sm">
                      {getCompanyInitials(company.name)}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-foreground">{company.name}</p>
                      {company.is_verified ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="size-3.5" />
                          Terverifikasi
                        </span>
                      ) : (
                        <span className="ui-badge-amber inline-flex items-center gap-1">
                          <Clock className="size-3.5" />
                          Menunggu Verifikasi
                        </span>
                      )}
                      {hasDoc ? (
                        <span className="ui-badge-blue inline-flex items-center gap-1">
                          <FileCheck2 className="size-3" />
                          Dokumen Terunggah
                        </span>
                      ) : (
                        <span className="ui-badge-slate">Belum Ada Dokumen</span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {company.industry || 'Industri belum diisi'} · {company.location || '-'} ·{' '}
                      {company.user?.email || '-'} · {company.job_vacancies_count || 0} lowongan
                    </p>

                    {company.verification_document_type || company.verification_document_number ? (
                      <p className="tabular-figures mt-1 text-xs text-body-ink">
                        Legalitas: {getVerificationDocumentTypeLabel(company.verification_document_type)}
                        {company.verification_document_number
                          ? ` · No. ${company.verification_document_number}`
                          : ''}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {hasDoc ? (
                    <button
                      type="button"
                      disabled={openingDoc}
                      onClick={() => onOpenDocument(company)}
                      className="ui-btn-secondary px-3 py-2 text-xs"
                    >
                      <FileText className="size-3.5 text-primary" />
                      {openingDoc ? 'Membuka...' : 'Lihat Dokumen'}
                    </button>
                  ) : null}

                  <button
                    type="button"
                    disabled={busyId === company.id}
                    onClick={() => onToggleVerify(company.id)}
                    className={company.is_verified ? 'ui-btn-danger-soft' : 'ui-btn-primary px-3.5 py-2 text-xs'}
                  >
                    {company.is_verified ? (
                      <>
                        <ShieldOff className="size-3.5" />
                        Batalkan Verifikasi
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="size-3.5" />
                        Verifikasi
                      </>
                    )}
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export default AdminCompaniesTab
