import { Link } from 'react-router-dom'
import { Briefcase } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/context/AuthContext'

function Footer() {
  const { isAuthenticated, user } = useAuth()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-canvas-soft text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-3.5 md:col-span-5">
            <Link to="/" className="flex w-fit items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-primary-deep text-primary-foreground shadow-stripe-sm">
                <Briefcase className="size-4" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-foreground">
                Loker<span className="text-primary">Nusa</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Portal lowongan pekerjaan Indonesia yang menghubungkan talenta dengan perusahaan terpercaya secara cepat, transparan, dan terstruktur.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:col-span-2">
            <h2 className="text-sm font-semibold text-foreground">Eksplorasi</h2>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground" aria-label="Tautan eksplorasi">
              <Link to="/" className="w-fit transition-colors hover:text-primary">
                Beranda
              </Link>
              <Link to="/lowongan" className="w-fit transition-colors hover:text-primary">
                Semua Lowongan
              </Link>
              <Link to="/perusahaan" className="w-fit transition-colors hover:text-primary">
                Direktori Perusahaan
              </Link>
              <Link to="/lowongan?work_mode=remote" className="w-fit transition-colors hover:text-primary">
                Lowongan Remote
              </Link>
              <Link to="/lowongan?salary_visible_only=1" className="w-fit transition-colors hover:text-primary">
                Gaji Transparan
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-3 md:col-span-2">
            <h2 className="text-sm font-semibold text-foreground">Pelamar</h2>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground" aria-label="Tautan pelamar">
              {isAuthenticated && user?.role === 'pelamar' ? (
                <>
                  <Link to="/lamaran-saya" className="w-fit transition-colors hover:text-primary">
                    Lamaran Saya
                  </Link>
                  <Link to="/lowongan-tersimpan" className="w-fit transition-colors hover:text-primary">
                    Lowongan Tersimpan
                  </Link>
                  <Link to="/profil" className="w-fit transition-colors hover:text-primary">
                    Profil & CV
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/daftar" className="w-fit transition-colors hover:text-primary">
                    Buat Akun Pelamar
                  </Link>
                  <Link to="/masuk" className="w-fit transition-colors hover:text-primary">
                    Masuk Akun
                  </Link>
                  <Link to="/lowongan?sort=highest_salary" className="w-fit transition-colors hover:text-primary">
                    Gaji Tertinggi
                  </Link>
                </>
              )}
            </nav>
          </div>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">Perusahaan</h2>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground" aria-label="Tautan perusahaan">
              {isAuthenticated && user?.role === 'perusahaan' ? (
                <>
                  <Link to="/perusahaan/dasbor" className="w-fit transition-colors hover:text-primary">
                    Dasbor Perusahaan
                  </Link>
                  <Link to="/perusahaan/lowongan/buat" className="w-fit transition-colors hover:text-primary">
                    Pasang Lowongan Baru
                  </Link>
                  <Link to="/perusahaan/pelamar" className="w-fit transition-colors hover:text-primary">
                    Kelola Pelamar
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/daftar" className="w-fit transition-colors hover:text-primary">
                    Daftar Perusahaan
                  </Link>
                  <Link to="/masuk" className="w-fit transition-colors hover:text-primary">
                    Masuk Dasbor Rekrutmen
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>&copy; {year} LokerNusa. Seluruh hak cipta dilindungi.</p>
          <p>Portal lowongan pekerjaan untuk talenta dan perusahaan Indonesia.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
