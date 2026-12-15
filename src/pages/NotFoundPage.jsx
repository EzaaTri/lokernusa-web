import { Link } from 'react-router-dom'
import { ArrowLeft, Briefcase, Building2, Compass } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'

function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[68vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1 text-xs font-semibold text-primary-deep">
        <Compass className="size-3.5" />
        <span>404 · Halaman Tidak Ditemukan</span>
      </div>

      <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Halaman yang Anda cari tidak tersedia
      </h1>

      <p className="mt-3 max-w-lg text-sm leading-relaxed text-body-ink sm:text-base">
        Tautan mungkin sudah berubah, lowongan telah ditutup, atau alamat yang Anda masukkan kurang tepat.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className={buttonVariants({ variant: 'default', size: 'lg' })}>
          <ArrowLeft data-icon="inline-start" />
          <span>Kembali ke Beranda</span>
        </Link>
        <Link to="/lowongan" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
          <Briefcase data-icon="inline-start" />
          <span>Jelajahi Lowongan</span>
        </Link>
        <Link to="/perusahaan" className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
          <Building2 data-icon="inline-start" />
          <span>Lihat Perusahaan</span>
        </Link>
      </div>
    </main>
  )
}

export default NotFoundPage
