import { Building2, CheckCircle2, Clock, FileCheck2, FileText, ImagePlus, Trash2, Upload } from 'lucide-react'
import {
  getCompanyInitials,
  VERIFICATION_DOCUMENT_TYPE_OPTIONS,
} from '@/utils/jobFormatters'

function CompanyProfileFields({
  user,
  form,
  fieldErrors,
  companyLogoPreview,
  companyLogoInputRef,
  verificationDocFile,
  removeVerificationDoc,
  verificationDocInputRef,
  openingVerificationDoc,
  requireDetails = false,
  onChange,
  onSelectLogo,
  onRemoveLogo,
  onSelectVerificationDoc,
  onRemoveVerificationDoc,
  onOpenVerificationDoc,
}) {
  const hasSavedDoc = Boolean(user?.company?.has_verification_document && !removeVerificationDoc)
  const docDisplayName =
    verificationDocFile?.name ||
    (hasSavedDoc ? user?.company?.verification_document_original_name : '')
  const isVerified = Boolean(user?.company?.is_verified)

  return (
    <div className="mt-6 border-t border-border/80 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Building2 className="size-4 text-primary" />
          <span>Informasi Perusahaan</span>
        </div>

        {isVerified ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="size-3.5" />
            Terverifikasi Admin
          </span>
        ) : (
          <span className="ui-badge-amber inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            Menunggu Verifikasi Admin
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-canvas-soft p-4">
        {companyLogoPreview ? (
          <img
            src={companyLogoPreview}
            alt={form.company_name || 'Logo Perusahaan'}
            className="company-logo-img size-16 p-1.5"
          />
        ) : (
          <div className="company-logo-fallback size-16 text-base">
            {getCompanyInitials(form.company_name || user?.name)}
          </div>
        )}

        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">Logo Perusahaan</p>
          <p className="text-xs text-muted-foreground">
            Logo tampil pada kartu dan halaman detail lowongan pekerjaan Anda.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <input
              ref={companyLogoInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={onSelectLogo}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => companyLogoInputRef.current?.click()}
              className="ui-btn-secondary px-3 py-1.5 text-xs"
            >
              <ImagePlus className="size-3.5" />
              Unggah Logo
            </button>
            {companyLogoPreview ? (
              <button type="button" onClick={onRemoveLogo} className="ui-btn-danger-soft py-1.5">
                <Trash2 className="size-3.5" />
                Hapus Logo
              </button>
            ) : null}
          </div>
          {fieldErrors.company_logo ? (
            <p className="ui-field-error mt-1.5">{fieldErrors.company_logo[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="company_name" className="ui-label">
            Nama Perusahaan
          </label>
          <input
            id="company_name"
            name="company_name"
            type="text"
            required
            value={form.company_name}
            onChange={onChange}
            placeholder="Contoh: PT Nusantara Tech Indonesia"
            className="ui-input mt-1.5"
          />
          {fieldErrors.company_name ? (
            <p className="ui-field-error">{fieldErrors.company_name[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company_industry" className="ui-label">
            Industri
          </label>
          <input
            id="company_industry"
            name="company_industry"
            type="text"
            required={requireDetails}
            value={form.company_industry}
            onChange={onChange}
            placeholder="Contoh: Teknologi Informasi"
            className="ui-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="company_location" className="ui-label">
            Lokasi Kantor
          </label>
          <input
            id="company_location"
            name="company_location"
            type="text"
            required={requireDetails}
            value={form.company_location}
            onChange={onChange}
            placeholder="Contoh: Jakarta Selatan"
            className="ui-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="company_website" className="ui-label">
            Situs Web (Opsional)
          </label>
          <input
            id="company_website"
            name="company_website"
            type="url"
            value={form.company_website}
            onChange={onChange}
            placeholder="https://perusahaan.id"
            className="ui-input mt-1.5"
          />
          {fieldErrors.company_website ? (
            <p className="ui-field-error">{fieldErrors.company_website[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="company_description" className="ui-label">
          Deskripsi Perusahaan
        </label>
        <textarea
          id="company_description"
          name="company_description"
          rows={3}
          required={requireDetails}
          value={form.company_description}
          onChange={onChange}
          placeholder="Jelaskan profil singkat, bidang usaha, dan budaya kerja perusahaan Anda."
          className="ui-input mt-1.5"
        />
      </div>

      <div className="mt-8 border-t border-border/80 pt-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FileCheck2 className="size-4 text-primary" />
          <span>Dokumen Legalitas untuk Verifikasi Admin</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Unggah surat resmi seperti NIB, SIUP, Akta Pendirian, atau Surat Domisili agar Admin dapat memverifikasi perusahaan Anda sebelum memasang lowongan.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="verification_document_type" className="ui-label">
              Jenis Dokumen Legalitas
            </label>
            <select
              id="verification_document_type"
              name="verification_document_type"
              required={requireDetails && !isVerified}
              value={form.verification_document_type || ''}
              onChange={onChange}
              className="ui-input mt-1.5"
            >
              <option value="">Pilih jenis surat/dokumen</option>
              {VERIFICATION_DOCUMENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {fieldErrors.verification_document_type ? (
              <p className="ui-field-error">{fieldErrors.verification_document_type[0]}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="verification_document_number" className="ui-label">
              Nomor Dokumen
            </label>
            <input
              id="verification_document_number"
              name="verification_document_number"
              type="text"
              required={requireDetails && !isVerified}
              value={form.verification_document_number || ''}
              onChange={onChange}
              placeholder="Contoh: 1234567890123"
              className="ui-input tabular-figures mt-1.5"
            />
            {fieldErrors.verification_document_number ? (
              <p className="ui-field-error">{fieldErrors.verification_document_number[0]}</p>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-canvas-soft p-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">
              {docDisplayName || 'Belum ada file surat legalitas diunggah'}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Format PDF, JPG, PNG, atau WEBP maksimal 5 MB. Disimpan secara privat dan hanya dapat dibuka oleh akun Anda dan Admin.
            </p>
            {fieldErrors.verification_document ? (
              <p className="ui-field-error mt-1.5">{fieldErrors.verification_document[0]}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={verificationDocInputRef}
              type="file"
              accept="application/pdf,.pdf,image/jpeg,image/png,image/webp"
              onChange={onSelectVerificationDoc}
              className="hidden"
            />

            {hasSavedDoc && !verificationDocFile ? (
              <button
                type="button"
                disabled={openingVerificationDoc}
                onClick={onOpenVerificationDoc}
                className="ui-btn-secondary px-3 py-1.5 text-xs"
              >
                <FileText className="size-3.5 text-primary" />
                {openingVerificationDoc ? 'Membuka...' : 'Lihat Dokumen'}
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => verificationDocInputRef?.current?.click()}
              className="ui-btn-secondary px-3 py-1.5 text-xs"
            >
              <Upload className="size-3.5" />
              {docDisplayName ? 'Ganti File' : 'Unggah Dokumen'}
            </button>

            {docDisplayName && !isVerified ? (
              <button
                type="button"
                onClick={onRemoveVerificationDoc}
                className="ui-btn-danger-soft py-1.5"
              >
                <Trash2 className="size-3.5" />
                Hapus
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyProfileFields
