import { useEffect, useState } from 'react'

const STATES = ['Plánování', 'Aktivní', 'Pozastaveno', 'Ukončeno']
const EMPTY = { name: '', state: 'Aktivní', cash_available: '', description: '' }

export default function UnitModal({ unit, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  useEffect(() => {
    setForm(unit ? { ...unit } : EMPTY)
    setError('')
  }, [unit])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Název je povinný.')
    if (form.cash_available === '' || Number(form.cash_available) < 0)
      return setError('Cash musí být číslo ≥ 0.')
    onSave({ ...form, cash_available: Number(form.cash_available) })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-surface border border-border rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border">
          <h2 className="text-lg font-semibold text-white">
            {unit ? 'Upravit business unit' : 'Nový business unit'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl leading-none">×</button>
        </div>

        <form onSubmit={submit} className="p-6 flex flex-col gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Název *</label>
            <input
              value={form.name}
              onChange={set('name')}
              placeholder="např. Parsea Core"
              className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Stav *</label>
            <select
              value={form.state}
              onChange={set('state')}
              className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-accent transition-colors"
            >
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Cash k dispozici (Kč) *</label>
            <input
              type="number"
              min="0"
              step="1"
              value={form.cash_available}
              onChange={set('cash_available')}
              placeholder="0"
              className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Popis</label>
            <textarea
              value={form.description}
              onChange={set('description')}
              placeholder="Volný popis projektu..."
              rows={3}
              className="w-full bg-bg border border-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-accent transition-colors resize-none"
            />
          </div>

          {error && <p className="text-red-400 text-xs">{error}</p>}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-border text-sm text-gray-300 hover:border-gray-500 transition-colors"
            >
              Zrušit
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-accent to-accent2 hover:opacity-85 transition-opacity"
            >
              {unit ? 'Uložit změny' : 'Vytvořit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
