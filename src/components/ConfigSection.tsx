import type { Config } from '../types';
import { ValidatedInput } from './ValidatedInput';
import { validateNonNegative, validateNonZero } from '../utils/validation';

interface ConfigSectionProps {
  config: Config;
  onUpdate: (field: keyof Config, value: number) => void;
}

const hourlySalaryValidators = [
  validateNonNegative('Salario por hora'),
  validateNonZero('Salario por hora'),
];

const newHourlySalaryValidators = [
  validateNonNegative('Nuevo salario por hora'),
];

const inputClass = 'w-full rounded-md border px-3 py-2 text-base md:text-sm text-gray-900 focus:ring-1 outline-none';

export function ConfigSection({ config, onUpdate }: ConfigSectionProps) {
  return (
    <section className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black" className="w-5 h-5 shrink-0"><path d="M19.14 12.94a7.07 7.07 0 0 0 .06-.94c0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.04 7.04 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.37 1.03.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/></svg>
        Configuración
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Salario por hora actual
          </label>
          <ValidatedInput
            value={config.hourly_salary}
            onChange={(v) => onUpdate('hourly_salary', v)}
            validators={hourlySalaryValidators}
            className={inputClass}
            prefix="$"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nuevo salario por hora
          </label>
          <ValidatedInput
            value={config.new_hourly_salary}
            onChange={(v) => onUpdate('new_hourly_salary', v)}
            validators={newHourlySalaryValidators}
            className={inputClass}
            prefix="$"
          />
        </div>
      </div>
    </section>
  );
}
