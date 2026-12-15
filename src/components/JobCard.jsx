import { Link } from 'react-router-dom'
import { ArrowUpRight, Calendar, CheckCircle2, MapPin, Wallet } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  formatIndonesianDate,
  formatSalaryRange,
  getCompanyInitials,
  getEmploymentTypeLabel,
  getWorkModeLabel,
} from '@/utils/jobFormatters'
import BookmarkButton from './BookmarkButton'

function JobCard({ job }) {
  const company = job?.company
  const category = job?.category

  return (
    <Link to={`/lowongan/${job.slug}`} className="group block h-full min-w-0">
      <Card className="h-full min-w-0 justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-stripe-md">
        <div className="flex flex-col gap-4">
          <CardHeader className="gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                {company?.logo_url ? (
                  <img
                    src={company.logo_url}
                    alt={company.name}
                    className="size-11 shrink-0 rounded-md border border-border bg-background object-contain p-1"
                  />
                ) : (
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-md border border-primary/15 bg-primary-soft text-xs font-semibold text-primary-deep">
                    {getCompanyInitials(company?.name)}
                  </div>
                )}

                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <CardTitle className="line-clamp-2 leading-snug text-foreground transition-colors group-hover:text-primary">
                    {job.title}
                  </CardTitle>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <span className="truncate">{company?.name || 'Perusahaan'}</span>
                    {company?.is_verified ? (
                      <CheckCircle2
                        className="size-3.5 shrink-0 text-primary"
                        title="Perusahaan Terverifikasi"
                      />
                    ) : null}
                  </div>
                </div>
              </div>

              <BookmarkButton slug={job.slug} initialSaved={job.is_saved} variant="icon" />
            </div>
          </CardHeader>

          <CardContent className="gap-3.5">
            <div className="flex flex-wrap gap-1.5">
              {category?.name ? <Badge variant="indigo">{category.name}</Badge> : null}
              <Badge variant="secondary">{getEmploymentTypeLabel(job.employment_type)}</Badge>
              <Badge variant="outline">{getWorkModeLabel(job.work_mode)}</Badge>
            </div>

            <div className="flex flex-col gap-1.5 text-sm text-body-ink">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate">{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Wallet className="size-4 shrink-0 text-muted-foreground" />
                <span className="tabular-figures font-semibold text-foreground">
                  {formatSalaryRange(job)}
                </span>
              </div>
            </div>
          </CardContent>
        </div>

        <div className="flex flex-col gap-3">
          <Separator />
          <CardFooter className="flex-wrap justify-between gap-2 text-xs text-muted-foreground">
            <span className="tabular-figures inline-flex items-center gap-1.5">
              <Calendar className="size-3.5" />
              Batas: {formatIndonesianDate(job.deadline)}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:text-primary-deep">
              <span>Lihat Detail</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </CardFooter>
        </div>
      </Card>
    </Link>
  )
}

export default JobCard
