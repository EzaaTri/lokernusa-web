import { useState } from 'react'
import { FileEdit, Plus, Save, Search, Trash2, X } from 'lucide-react'

function AdminCategoriesTab({
  categories,
  search,
  busyId,
  onSearchChange,
  onCreate,
  onUpdate,
  onDelete,
}) {
  const [editingId, setEditingId] = useState(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const resetForm = () => {
    setEditingId(null)
    setName('')
    setDescription('')
  }

  const startEdit = (category) => {
    setEditingId(category.id)
    setName(category.name || '')
    setDescription(category.description || '')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const payload = { name: name.trim(), description: description.trim() || null }
    const ok = editingId ? await onUpdate(editingId, payload) : await onCreate(payload)
    if (ok) resetForm()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="ui-card-compact h-fit space-y-4 p-6 lg:col-span-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            {editingId ? 'Edit Kategori' : 'Tambah Kategori Baru'}
          </h2>
          {editingId ? (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 hover:text-slate-700">
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div>
          <label htmlFor="cat_name" className="ui-label">Nama Kategori</label>
          <input
            id="cat_name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Pendidikan dan Pelatihan"
            className="ui-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="cat_desc" className="ui-label">Deskripsi Singkat</label>
          <textarea
            id="cat_desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Penjelasan singkat lingkup kategori."
            className="ui-input mt-1.5"
          />
        </div>

        <button type="submit" disabled={Boolean(busyId)} className="ui-btn-primary w-full">
          {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editingId ? 'Simpan Perubahan' : 'Tambah Kategori'}
        </button>
      </form>

      <section className="ui-card-compact p-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h2 className="text-base font-bold text-slate-900">Daftar Kategori Pekerjaan</h2>
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari kategori..."
              className="ui-input-icon py-2 pl-9"
            />
          </div>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {categories.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">Belum ada kategori ditemukan.</p>
          ) : (
            categories.map((category) => (
              <div key={category.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900">{category.name}</p>
                    <span className="ui-badge-blue">{category.job_vacancies_count || 0} lowongan</span>
                  </div>
                  {category.description ? (
                    <p className="mt-0.5 text-xs text-slate-500">{category.description}</p>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(category)}
                    className="ui-btn-secondary px-3 py-1.5 text-xs"
                  >
                    <FileEdit className="h-3.5 w-3.5" />
                    Edit
                  </button>

                  {confirmDeleteId === category.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={busyId === category.id}
                        onClick={async () => {
                          await onDelete(category.id)
                          setConfirmDeleteId(null)
                        }}
                        className="ui-btn-danger"
                      >
                        Ya, Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="ui-btn-secondary px-2.5 py-1.5 text-xs"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(category.id)}
                      className="ui-btn-danger-soft py-1.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}

export default AdminCategoriesTab
