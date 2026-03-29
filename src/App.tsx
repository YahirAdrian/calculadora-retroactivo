function App() {
  return (
    <div className="p-8 max-w-xl mx-auto space-y-6 font-sans">
      <h1 className="text-2xl font-bold text-gray-900">Color Preview — Tailwind Classes</h1>

      <h2 className="text-lg font-semibold">Primary (Blue)</h2>
      <div className="flex gap-2 flex-wrap">
        <div className="w-16 h-10 rounded bg-primary-50" />
        <div className="w-16 h-10 rounded bg-primary-100" />
        <div className="w-16 h-10 rounded bg-primary-200" />
        <div className="w-16 h-10 rounded bg-primary-300" />
        <div className="w-16 h-10 rounded bg-primary-400" />
        <div className="w-16 h-10 rounded bg-primary-500" />
        <div className="w-16 h-10 rounded bg-primary-600" />
        <div className="w-16 h-10 rounded bg-primary-700" />
        <div className="w-16 h-10 rounded bg-primary-800" />
        <div className="w-16 h-10 rounded bg-primary-900" />
      </div>

      <h2 className="text-lg font-semibold">Accent (Orange)</h2>
      <div className="flex gap-2 flex-wrap">
        <div className="w-16 h-10 rounded bg-accent-50" />
        <div className="w-16 h-10 rounded bg-accent-100" />
        <div className="w-16 h-10 rounded bg-accent-200" />
        <div className="w-16 h-10 rounded bg-accent-300" />
        <div className="w-16 h-10 rounded bg-accent-400" />
        <div className="w-16 h-10 rounded bg-accent-500" />
        <div className="w-16 h-10 rounded bg-accent-600" />
        <div className="w-16 h-10 rounded bg-accent-700" />
      </div>

      <h2 className="text-lg font-semibold">Sample Components</h2>
      <div className="flex gap-3 flex-wrap">
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold">Primary</button>
        <button className="px-4 py-2 border-2 border-primary-600 text-primary-600 rounded-lg font-semibold">Secondary</button>
        <button className="px-4 py-2 bg-accent-500 text-white rounded-lg font-semibold">Accent</button>
        <span className="px-4 py-2 bg-accent-50 text-accent-700 rounded-lg font-semibold">Badge</span>
      </div>
    </div>
  )
}

export default App
