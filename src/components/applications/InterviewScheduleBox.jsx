import { CalendarClock, ExternalLink, MapPin, Video } from 'lucide-react'
import { formatInterviewDateTime, getInterviewTypeLabel } from '../../utils/applicationFormatters'

function InterviewScheduleBox({ application, compact = false }) {
  if (!application?.interview_scheduled_at) {
    return null
  }

  const isOnline = application.interview_type !== 'onsite'
  const location = application.interview_location || ''
  const isUrl = /^https?:\/\//i.test(location)

  return (
    <div
      className={`rounded-2xl border border-amber-200 bg-amber-50/70 ${
        compact ? 'mt-3 p-3 text-xs' : 'mt-4 p-4 text-sm'
      } text-amber-950`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
          <CalendarClock className="h-4 w-4" />
          Jadwal Wawancara
        </span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-amber-800 shadow-xs">
          {getInterviewTypeLabel(application.interview_type)}
        </span>
      </div>

      <p className="mt-2 font-semibold text-slate-900">
        {formatInterviewDateTime(application.interview_scheduled_at)}
      </p>

      {location ? (
        <div className="mt-1.5 flex items-start gap-1.5 text-xs text-amber-900">
          {isOnline ? (
            <Video className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
          ) : (
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
          )}
          {isUrl ? (
            <a
              href={location}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 break-all font-semibold text-primary hover:text-primary-deep hover:underline"
            >
              {location}
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          ) : (
            <span>{location}</span>
          )}
        </div>
      ) : null}
    </div>
  )
}

export default InterviewScheduleBox
