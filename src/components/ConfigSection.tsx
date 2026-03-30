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
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Configuración</h2>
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
