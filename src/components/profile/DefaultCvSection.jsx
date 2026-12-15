import { FileText, Trash2, Upload } from 'lucide-react'

function DefaultCvSection({
  user,
  defaultCvFile,
  removeDefaultCv,
  defaultCvInputRef,
  openingCv,
  cvError,
  onSelectCv,
  onRemoveCv,
  onOpenCv,
}) {
  const hasSavedCv = Boolean(user?.has_default_cv && !removeDefaultCv)
  const displayName = defaultCvFile?.name || (hasSavedCv ? user?.default_cv_original_name : '')

  return (
    <div className="mt-8 border-t border-slate-100 pt-6">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <FileText className="h-4 w-4 text-blue-600" />
        <span>CV Utama Pelamar</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-800">
            {displayName || 'Belum ada CV utama tersimpan'}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Simpan CV berformat PDF maksimal 5 MB agar bisa langsung dipakai ulang saat melamar
            pekerjaan tanpa unggah berulang kali.
          </p>
          {cvError ? <p className="ui-field-error mt-1.5">{cvError}</p> : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={defaultCvInputRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={onSelectCv}
            className="hidden"
          />

          {hasSavedCv && !defaultCvFile ? (
            <button
              type="button"
              disabled={openingCv}
              onClick={onOpenCv}
              className="ui-btn-secondary px-3 py-1.5 text-xs"
            >
              <FileText className="h-3.5 w-3.5 text-blue-600" />
              {openingCv ? 'Membuka...' : 'Lihat CV'}
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => defaultCvInputRef.current?.click()}
            className="ui-btn-secondary px-3 py-1.5 text-xs"
          >
            <Upload className="h-3.5 w-3.5" />
            {displayName ? 'Ganti CV PDF' : 'Unggah CV PDF'}
          </button>

          {displayName ? (
            <button type="button" onClick={onRemoveCv} className="ui-btn-danger-soft py-1.5">
              <Trash2 className="h-3.5 w-3.5" />
              Hapus CV
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default DefaultCvSection
