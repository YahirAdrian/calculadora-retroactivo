import { useCalculator } from './hooks/useCalculator';
import { FortnightTable } from './components/FortnightTable';
import { SummaryCard } from './components/SummaryCard';

function App() {
  const { config, rows, summary, updateConfig, addFortnight, removeFortnight, updateFortnight } = useCalculator();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary-600 text-white py-4 px-6 shadow">
        <h1 className="text-xl font-bold max-w-4xl mx-auto">Calculadora de Retroactivo</h1>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Configuración</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Salario por hora actual
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={config.hourly_salary || ''}
                onChange={(e) => updateConfig('hourly_salary', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-base md:text-sm text-gray-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nuevo salario por hora
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={config.new_hourly_salary || ''}
                onChange={(e) => updateConfig('new_hourly_salary', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-base md:text-sm text-gray-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>
        </section>

        <FortnightTable
          rows={rows}
          summary={summary}
          onAdd={addFortnight}
          onRemove={removeFortnight}
          onUpdate={updateFortnight}
        />

        <SummaryCard summary={summary} />
      </main>
    </div>
  );
}

export default App;
