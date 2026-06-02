import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import UnitTable from './components/UnitTable'
import UnitModal from './components/UnitModal'
import DeleteDialog from './components/DeleteDialog'

export default function App() {
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editUnit, setEditUnit] = useState(null)   // null = closed, false = new, object = edit
  const [deleteUnit, setDeleteUnit] = useState(null)

  const load = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('business_units')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setUnits(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleSave = async (form) => {
    if (form.id) {
      const { error } = await supabase
        .from('business_units')
        .update({ name: form.name, state: form.state, cash_available: form.cash_available, description: form.description, updated_at: new Date().toISOString() })
        .eq('id', form.id)
      if (error) return alert(error.message)
    } else {
      const { error } = await supabase
        .from('business_units')
        .insert({ name: form.name, state: form.state, cash_available: form.cash_available, description: form.description })
      if (error) return alert(error.message)
    }
    setEditUnit(null)
    load()
  }

  const handleStateChange = async (id, state) => {
    await supabase.from('business_units').update({ state, updated_at: new Date().toISOString() }).eq('id', id)
    setUnits((us) => us.map((u) => (u.id === id ? { ...u, state } : u)))
  }

  const handleDelete = async () => {
    const { error } = await supabase.from('business_units').delete().eq('id', deleteUnit.id)
    if (error) return alert(error.message)
    setDeleteUnit(null)
    load()
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header onAdd={() => setEditUnit(false)} />

      {error && (
        <div className="mx-6 mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          <strong>Chyba Supabase:</strong> {error}
          <br />
          <span className="text-xs text-red-400/70">
            Zkontroluj .env.local — VITE_SUPABASE_URL a VITE_SUPABASE_ANON_KEY musí být vyplněné.
          </span>
        </div>
      )}

      <StatsBar units={units} />

      {loading ? (
        <div className="text-center py-20 text-gray-500">Načítám...</div>
      ) : (
        <UnitTable
          units={units}
          onEdit={(u) => setEditUnit(u)}
          onDelete={(u) => setDeleteUnit(u)}
          onStateChange={handleStateChange}
        />
      )}

      {editUnit !== null && (
        <UnitModal
          unit={editUnit || null}
          onSave={handleSave}
          onClose={() => setEditUnit(null)}
        />
      )}

      {deleteUnit && (
        <DeleteDialog
          unit={deleteUnit}
          onConfirm={handleDelete}
          onClose={() => setDeleteUnit(null)}
        />
      )}
    </div>
  )
}
