import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Globe, MapPin } from 'lucide-react'
import { getCompanyInitials } from '../utils/jobFormatters'

function CompanyInfoCard({ company }) {
  return (
    <section className="ui-card">
      <div className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
        <Building2 className="size-4 text-primary" />
        <h2>Tentang Perusahaan</h2>
      </div>

      <div className="mt-4 flex items-center gap-3">
        {company?.logo_url ? (
          <img src={company.logo_url} alt={company.name} className="company-logo-img h-12 w-12" />
        ) : (
          <div className="company-logo-fallback h-12 w-12 text-sm">
            {getCompanyInitials(company?.name)}
          </div>
        )}
        <div>
          {company?.slug ? (
            <Link to={`/perusahaan/${company.slug}`} className="text-sm font-semibold text-foreground hover:text-primary">
              {company.name}
            </Link>
          ) : (
            <p className="text-sm font-semibold text-slate-900">{company?.name}</p>
          )}
          <p className="text-xs text-slate-500">{company?.industry || 'Industri belum diisi'}</p>
        </div>
      </div>

      {company?.description ? (
        <p className="mt-4 text-sm leading-relaxed text-slate-600">{company.description}</p>
      ) : null}

      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
        {company?.location ? (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-slate-400" />
            <span>{company.location}</span>
          </div>
        ) : null}
        {company?.website ? (
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-slate-400" />
            <a
              href={company.website}
              target="_blank"
              rel="noreferrer"
              className="truncate text-primary hover:text-primary-deep hover:underline"
            >
              {company.website}
            </a>
          </div>
        ) : null}
      </div>

      {company?.slug ? (
        <Link to={`/perusahaan/${company.slug}`} className="ui-btn-secondary mt-5 w-full text-xs">
          Lihat Profil Perusahaan
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      ) : null}
    </section>
  )
}

export default CompanyInfoCard
