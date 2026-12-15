import { Building2, ImagePlus, Trash2 } from 'lucide-react'
import { getCompanyInitials } from '../../utils/jobFormatters'

function CompanyProfileFields({
  user,
  form,
  fieldErrors,
  companyLogoPreview,
  companyLogoInputRef,
  onChange,
  onSelectLogo,
  onRemoveLogo,
}) {
  return (
    <div className="mt-8 border-t border-slate-100 pt-6">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <Building2 className="h-4 w-4 text-blue-600" />
        <span>Informasi Perusahaan</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
        {companyLogoPreview ? (
          <img
            src={companyLogoPreview}
            alt={form.company_name || 'Logo Perusahaan'}
            className="company-logo-img h-16 w-16 p-1.5"
          />
        ) : (
          <div className="company-logo-fallback h-16 w-16 text-base">
            {getCompanyInitials(form.company_name || user?.name)}
          </div>
        )}

        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-800">Logo Perusahaan</p>
          <p className="text-xs text-slate-500">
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
              <ImagePlus className="h-3.5 w-3.5" />
              Unggah Logo
            </button>
            {companyLogoPreview ? (
              <button type="button" onClick={onRemoveLogo} className="ui-btn-danger-soft py-1.5">
                <Trash2 className="h-3.5 w-3.5" />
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
          <label htmlFor="company_name" className="ui-label">Nama Perusahaan</label>
          <input
            id="company_name"
            name="company_name"
            type="text"
            required
            value={form.company_name}
            onChange={onChange}
            className="ui-input mt-1.5"
          />
          {fieldErrors.company_name ? (
            <p className="ui-field-error">{fieldErrors.company_name[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company_industry" className="ui-label">Industri</label>
          <input
            id="company_industry"
            name="company_industry"
            type="text"
            value={form.company_industry}
            onChange={onChange}
            placeholder="Contoh: Teknologi Informasi"
            className="ui-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="company_location" className="ui-label">Lokasi Kantor</label>
          <input
            id="company_location"
            name="company_location"
            type="text"
            value={form.company_location}
            onChange={onChange}
            placeholder="Contoh: Jakarta Selatan"
            className="ui-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="company_website" className="ui-label">Situs Web</label>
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
        <label htmlFor="company_description" className="ui-label">Deskripsi Perusahaan</label>
        <textarea
          id="company_description"
          name="company_description"
          rows={3}
          value={form.company_description}
          onChange={onChange}
          placeholder="Jelaskan profil singkat perusahaan Anda."
          className="ui-input mt-1.5"
        />
      </div>
    </div>
  )
}

export default CompanyProfileFields
