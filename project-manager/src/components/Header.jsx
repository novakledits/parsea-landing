export default function Header({ onAdd }) {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-8 py-4 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="text-xl font-bold tracking-tight bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
        Parsea PM
      </div>
      <button
        onClick={onAdd}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-accent to-accent2 hover:opacity-85 transition-opacity"
      >
        <span className="text-base leading-none">+</span> Přidat business unit
      </button>
    </header>
  )
}
