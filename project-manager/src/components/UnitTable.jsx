import { useState } from 'react'

const STATES = ['Plánování', 'Aktivní', 'Pozastaveno', 'Ukončeno']

const stateBadge = {
  Plánování:  'bg-blue-500/15 text-blue-300 border-blue-500/30',
  Aktivní:    'bg-green-500/15 text-green-300 border-green-500/30',
  Pozastaveno:'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
  Ukončeno:   'bg-gray-500/15 text-gray-400 border-gray-500/30',
}

const fmt = (n) =>
  new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK', maximumFractionDigits: 0 }).format(n)

export default function UnitTable({ units, onEdit, onDelete, onStateChange }) {
  const [sortDir, setSortDir] = useState('desc')

  const sorted = [...units].sort((a, b) =>
    sortDir === 'desc'
      ? Number(b.cash_available) - Number(a.cash_available)
      : Number(a.cash_available) - Number(b.cash_available)
  )

  if (units.length === 0) {
    return (
      <div className="mx-6 mb-6 border border-border rounded-xl p-16 text-center text-gray-500">
        Zatím žádné business unity. Přidej první pomocí tlačítka nahoře.
      </div>
    )
  }

  return (
    <div className="mx-6 mb-6 border border-border rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-surface text-gray-400 text-left">
            <th className="px-5 py-3 font-medium">Název</th>
            <th className="px-5 py-3 font-medium">Stav</th>
            <th
              className="px-5 py-3 font-medium cursor-pointer select-none hover:text-white transition-colors"
              onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
            >
              Cash k dispozici {sortDir === 'desc' ? '↓' : '↑'}
            </th>
            <th className="px-5 py-3 font-medium hidden md:table-cell">Popis</th>
            <th className="px-5 py-3 font-medium text-right">Akce</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((unit, i) => (
            <tr
              key={unit.id}
              className={`border-b border-border last:border-0 hover:bg-surface/60 transition-colors ${
                i % 2 === 0 ? '' : 'bg-surface/30'
              }`}
            >
              <td className="px-5 py-4 font-medium text-white">{unit.name}</td>
              <td className="px-5 py-4">
                <select
                  value={unit.state}
                  onChange={(e) => onStateChange(unit.id, e.target.value)}
                  className={`border rounded-full px-3 py-1 text-xs font-medium bg-transparent cursor-pointer outline-none ${stateBadge[unit.state] ?? 'text-gray-400 border-gray-500/30'}`}
                >
                  {STATES.map((s) => (
                    <option key={s} value={s} className="bg-surface text-white">
                      {s}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-5 py-4 font-mono text-white">
                {fmt(unit.cash_available ?? 0)}
              </td>
              <td className="px-5 py-4 text-gray-400 hidden md:table-cell max-w-xs truncate">
                {unit.description || '—'}
              </td>
              <td className="px-5 py-4 text-right space-x-2">
                <button
                  onClick={() => onEdit(unit)}
                  className="px-3 py-1 rounded-lg text-xs border border-border text-gray-300 hover:border-accent hover:text-white transition-colors"
                >
                  Upravit
                </button>
                <button
                  onClick={() => onDelete(unit)}
                  className="px-3 py-1 rounded-lg text-xs border border-border text-gray-300 hover:border-red-500 hover:text-red-400 transition-colors"
                >
                  Smazat
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
