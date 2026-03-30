import { useCalculator } from './hooks/useCalculator';
import { ConfigSection } from './components/ConfigSection';
import { FortnightTable } from './components/FortnightTable';
import { SummaryCard } from './components/SummaryCard';

function App() {
  const { config, rows, summary, updateConfig, addFortnight, removeFortnight, updateFortnight, reset } = useCalculator();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary-600 text-white py-4 px-6 shadow">
        <h1 className="text-xl font-bold max-w-4xl mx-auto">Calculadora de Retroactivo</h1>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <ConfigSection config={config} onUpdate={updateConfig} />

        <FortnightTable
          rows={rows}
          summary={summary}
          onAdd={addFortnight}
          onReset={reset}
          onRemove={removeFortnight}
          onUpdate={updateFortnight}
        />

        <SummaryCard summary={summary} />
      </main>
    </div>
  );
}

export default App;
