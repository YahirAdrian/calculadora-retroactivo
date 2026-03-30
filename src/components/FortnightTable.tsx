import type { FortnightInput, FortnightRow, Summary } from '../types';
import { ValidatedInput } from './ValidatedInput';
import { validateNonNegative } from '../utils/validation';

interface FortnightTableProps {
  rows: FortnightRow[];
  summary: Summary;
  onAdd: () => void;
  onReset: () => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, field: keyof Omit<FortnightInput, 'fortnight_number'>, value: number) => void;
}

const salaryValidators = [validateNonNegative('Salario')];
const offSalaryValidators = [validateNonNegative('Días de descanso')];

const desktopInputClass = 'w-24 text-right rounded border px-2 py-1 text-sm focus:ring-1 outline-none';
const mobileInputClass = 'w-full text-right rounded border px-3 py-2 text-base focus:ring-1 outline-none';

export function FortnightTable({ rows, summary, onAdd, onReset, onRemove, onUpdate }: FortnightTableProps) {
  return (
    <section className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4 sticky top-0 z-10 bg-white py-2 md:static">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black" className="w-5 h-5 shrink-0"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>
          Catorcenas
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onReset}
            className="px-4 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300 transition-colors"
          >
            Reiniciar
          </button>
          <button
            onClick={onAdd}
            className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition-colors"
          >
            Agregar catorcena
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No hay catorcenas agregadas.</p>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-2 px-3 text-left text-gray-500 font-medium">#</th>
                  <th colSpan={2} className="py-2 px-3 text-center text-white font-medium bg-green-600 rounded-t-md">Ingresos</th>
                  <th colSpan={2} className="py-2 px-3 text-center text-white font-medium bg-blue-500 rounded-t-md">Estadísticas</th>
                  <th colSpan={2} className="py-2 px-3 text-center text-gray-900 font-medium bg-yellow-400 rounded-t-md">Retroactivo</th>
                  <th className="py-2 px-3"></th>
                </tr>
                <tr className="border-b border-gray-100 text-xs text-gray-900">
                  <th className="py-1 px-2 text-left"></th>
                  <th className="py-1 px-2 text-right">Salario</th>
                  <th className="py-1 px-2 text-right">Días de descanso</th>
                  <th className="py-1 px-2 text-right">Horas trabajadas</th>
                  <th className="py-1 px-2 text-right">Promedio hrs</th>
                  <th className="py-1 px-2 text-right">Retro. horas</th>
                  <th className="py-1 px-2 text-right">Retro. descanso</th>
                  <th className="py-1 px-2"></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-2 px-3 text-gray-500">{row.fortnight_number}</td>
                    <td className="py-2 px-3">
                      <ValidatedInput
                        value={row.fortnight_salary}
                        onChange={(v) => onUpdate(i, 'fortnight_salary', v)}
                        validators={salaryValidators}
                        className={desktopInputClass}
                        prefix="$"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <ValidatedInput
                        value={row.off_salary}
                        onChange={(v) => onUpdate(i, 'off_salary', v)}
                        validators={offSalaryValidators}
                        className={desktopInputClass}
                        prefix="$"
                      />
                    </td>
                    <td className="py-2 px-3 text-right text-gray-700 bg-gray-100 rounded">{row.hours_worked.toFixed(2)}</td>
                    <td className="py-2 px-3 text-right text-gray-700 bg-gray-100 rounded">{row.average_hours.toFixed(2)}</td>
                    <td className="py-2 px-3 text-right text-accent-700 font-medium bg-gray-100 rounded">{row.retroactive_hours.toFixed(2)}</td>
                    <td className="py-2 px-3 text-right text-accent-700 font-medium bg-gray-100 rounded">{row.retroactive_off_hours.toFixed(2)}</td>
                    <td className="py-2 px-3">
                      <button
                        onClick={() => onRemove(i)}
                        className="bg-red-500 hover:bg-red-600 text-white text-xs rounded-md w-6 h-6 flex items-center justify-center cursor-pointer transition-colors"
                        title="Eliminar"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-semibold text-sm border-t-2 border-gray-300">
                  <td colSpan={5} className="py-2 px-3 text-right text-gray-700 bg-gray-200">Total</td>
                  <td className="py-2 px-3 text-right text-accent-700 bg-yellow-100">{summary.total_retroactive_hours.toFixed(2)}</td>
                  <td className="py-2 px-3 text-right text-accent-700 bg-yellow-100">{summary.total_retroactive_off_hours.toFixed(2)}</td>
                  <td className="py-2 px-3 bg-gray-200"></td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Mobile card layout */}
          <div className="md:hidden space-y-4">
            {rows.map((row, i) => (
              <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="flex items-center justify-between bg-gray-50 px-4 py-2">
                  <span className="font-semibold text-gray-900 text-sm">Catorcena #{row.fortnight_number}</span>
                  <button
                    onClick={() => onRemove(i)}
                    className="bg-red-500 hover:bg-red-600 text-white text-xs rounded-md w-6 h-6 flex items-center justify-center cursor-pointer transition-colors"
                    title="Eliminar"
                  >
                    ✕
                  </button>
                </div>

                <div className="border-l-4 border-green-600 px-4 py-3 space-y-2">
                  <p className="text-xs font-medium text-green-700">Ingresos</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500">Salario</label>
                      <ValidatedInput
                        value={row.fortnight_salary}
                        onChange={(v) => onUpdate(i, 'fortnight_salary', v)}
                        validators={salaryValidators}
                        className={mobileInputClass}
                        prefix="$"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">Días de descanso</label>
                      <ValidatedInput
                        value={row.off_salary}
                        onChange={(v) => onUpdate(i, 'off_salary', v)}
                        validators={offSalaryValidators}
                        className={mobileInputClass}
                        prefix="$"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 px-4 py-3 space-y-2">
                  <p className="text-xs font-medium text-blue-700">Estadísticas</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500">Horas trabajadas</label>
                      <p className="text-sm text-gray-700 bg-gray-100 rounded px-2 py-1 text-right">{row.hours_worked.toFixed(2)}</p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">Promedio hrs</label>
                      <p className="text-sm text-gray-700 bg-gray-100 rounded px-2 py-1 text-right">{row.average_hours.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-yellow-400 px-4 py-3 space-y-2">
                  <p className="text-xs font-medium text-yellow-700">Retroactivo</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500">Retro. horas</label>
                      <p className="text-sm text-accent-700 font-medium bg-gray-100 rounded px-2 py-1 text-right">{row.retroactive_hours.toFixed(2)}</p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">Retro. descanso</label>
                      <p className="text-sm text-accent-700 font-medium bg-gray-100 rounded px-2 py-1 text-right">{row.retroactive_off_hours.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Mobile totals */}
            <div className="border border-gray-300 rounded-lg overflow-hidden bg-gray-200">
              <div className="px-4 py-3">
                <p className="text-sm font-semibold text-gray-700 mb-2">Total</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500">Retro. horas</label>
                    <p className="text-sm text-accent-700 font-semibold bg-yellow-100 rounded px-2 py-1 text-right">{summary.total_retroactive_hours.toFixed(2)}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Retro. descanso</label>
                    <p className="text-sm text-accent-700 font-semibold bg-yellow-100 rounded px-2 py-1 text-right">{summary.total_retroactive_off_hours.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
