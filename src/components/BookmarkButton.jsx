import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bookmark } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { savedJobService } from '../services/savedJobService'

function BookmarkButton({ slug, initialSaved = false, variant = 'icon', onToggle }) {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [saved, setSaved] = useState(Boolean(initialSaved))
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setSaved(Boolean(initialSaved))
  }, [initialSaved])

  if (isAuthenticated && user?.role !== 'pelamar') {
    return null
  }

  const handleClick = async (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (!isAuthenticated) {
      navigate('/masuk', { state: { from: location } })
      return
    }

    setBusy(true)
    try {
      const data = await savedJobService.toggleSaveJob(slug)
      const nextSaved = Boolean(data.saved)
      setSaved(nextSaved)
      onToggle?.(nextSaved, data)
    } catch {
      // Abaikan diam-diam agar kartu tidak terganggu jika sesi berubah
    } finally {
      setBusy(false)
    }
  }

  const stateClass = saved ? 'bookmark-active' : 'bookmark-idle'

  if (variant === 'button') {
    return (
      <button
        type="button"
        disabled={busy}
        onClick={handleClick}
        className={`bookmark-text-btn ${stateClass}`}
      >
        <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        <span>{busy ? 'Menyimpan...' : saved ? 'Tersimpan' : 'Simpan Lowongan'}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={handleClick}
      aria-label={saved ? 'Hapus dari favorit' : 'Simpan lowongan'}
      title={saved ? 'Hapus dari favorit' : 'Simpan lowongan'}
      className={`bookmark-icon-btn ${stateClass}`}
    >
      <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
    </button>
  )
}

export default BookmarkButton
