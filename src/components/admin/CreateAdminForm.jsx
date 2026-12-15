import { useState } from 'react'
import { ShieldPlus, X } from 'lucide-react'

function CreateAdminForm({ busy, onCreateAdmin }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    password_confirmation: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const ok = await onCreateAdmin({
      ...form,
      phone: form.phone.trim() || null,
      city: form.city.trim() || null,
    })
    if (ok) {
      setForm({ name: '', email: '', phone: '', city: '', password: '', password_confirmation: '' })
      setOpen(false)
    }
  }

  if (!open) {
    return (
      <div className="mb-5 flex justify-end">
        <button type="button" onClick={() => setOpen(true)} className="ui-btn-primary text-xs">
          <ShieldPlus className="h-4 w-4" />
          Tambah Akun Admin Baru
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="ui-card-compact mb-6 space-y-4 border-primary/25 bg-primary-soft/40 p-5">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
          <ShieldPlus className="size-4 text-primary" />
          Buat Akun Admin Baru
        </h3>
        <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="ui-label-xs">Nama Lengkap</label>
          <input name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Admin Operasional" className="ui-input py-2" />
        </div>
        <div>
          <label className="ui-label-xs">Email</label>
          <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="admin2@lokernusa.id" className="ui-input py-2" />
        </div>
        <div>
          <label className="ui-label-xs">Kota</label>
          <input name="city" type="text" value={form.city} onChange={handleChange} placeholder="Jakarta" className="ui-input py-2" />
        </div>
        <div>
          <label className="ui-label-xs">Nomor Telepon</label>
          <input name="phone" type="text" value={form.phone} onChange={handleChange} placeholder="0812xxxxxxxx" className="ui-input py-2" />
        </div>
        <div>
          <label className="ui-label-xs">Kata Sandi</label>
          <input name="password" type="password" required minLength={8} value={form.password} onChange={handleChange} placeholder="Minimal 8 karakter" className="ui-input py-2" />
        </div>
        <div>
          <label className="ui-label-xs">Konfirmasi Kata Sandi</label>
          <input name="password_confirmation" type="password" required minLength={8} value={form.password_confirmation} onChange={handleChange} placeholder="Ulangi kata sandi" className="ui-input py-2" />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => setOpen(false)} className="ui-btn-secondary py-2 text-xs">Batal</button>
        <button type="submit" disabled={busy} className="ui-btn-primary py-2 text-xs">
          {busy ? 'Membuat...' : 'Simpan Akun Admin'}
        </button>
      </div>
    </form>
  )
}

export default CreateAdminForm
