import type { Summary } from '../types';

interface SummaryCardProps {
  summary: Summary;
}

export function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <section className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black" className="w-5 h-5 shrink-0"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>
        Resumen
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div className="bg-gray-100 rounded-md p-4">
          <p className="text-xs text-gray-500 mb-1">Diferencia de salario</p>
          <p className="text-lg font-semibold text-gray-900">${summary.salary_difference.toFixed(2)}</p>
        </div>
        <div className="bg-gray-100 rounded-md p-4">
          <p className="text-xs text-gray-500 mb-1">Total de horas</p>
          <p className="text-lg font-semibold text-gray-900">{summary.total_hours.toFixed(2)}</p>
        </div>
        <div className="bg-yellow-200 rounded-md p-4 border border-yellow-300">
          <p className="text-xs text-yellow-700 mb-1">Sueldo retroactivo estimado</p>
          <p className="text-2xl font-bold text-yellow-900">${summary.estimated_retroactive.toFixed(2)}</p>
        </div>
      </div>
    </section>
  );
}
