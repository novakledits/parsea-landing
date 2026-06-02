export default function DeleteDialog({ unit, onConfirm, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-surface border border-border rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center">
        <div className="text-4xl mb-4">🗑️</div>
        <h2 className="text-lg font-semibold text-white mb-2">Smazat business unit?</h2>
        <p className="text-sm text-gray-400 mb-6">
          Opravdu chceš smazat <strong className="text-white">„{unit?.name}"</strong>?
          Tato akce je nevratná.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-border text-sm text-gray-300 hover:border-gray-500 transition-colors"
          >
            Zrušit
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors"
          >
            Smazat
          </button>
        </div>
      </div>
    </div>
  )
}
