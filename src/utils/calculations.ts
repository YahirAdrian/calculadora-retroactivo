import type { Config, FortnightInput, FortnightRow, Summary } from '../types';

export function calcHoursWorked(fortnight_salary: number, hourly_salary: number): number {
  return hourly_salary === 0 ? 0 : fortnight_salary / hourly_salary;
}

export function calcAverageHours(hours_worked: number): number {
  return hours_worked / 12;
}

export function calcRetroactiveHours(hours_worked: number, salary_difference: number): number {
  return hours_worked * salary_difference;
}

export function calcRetroactiveOffHours(average_hours: number, salary_difference: number): number {
  return average_hours * salary_difference * 2;
}

export function calcFortnightRow(input: FortnightInput, config: Config): FortnightRow {
  const salary_difference = config.new_hourly_salary - config.hourly_salary;
  const hours_worked = calcHoursWorked(input.fortnight_salary, config.hourly_salary);
  const average_hours = calcAverageHours(hours_worked);
  const retroactive_hours = calcRetroactiveHours(hours_worked, salary_difference);
  const retroactive_off_hours = calcRetroactiveOffHours(average_hours, salary_difference);

  return {
    ...input,
    hours_worked,
    average_hours,
    retroactive_hours,
    retroactive_off_hours,
  };
}

export function calcSummary(inputs: FortnightInput[], config: Config): { rows: FortnightRow[]; summary: Summary } {
  const rows = inputs.map((input) => calcFortnightRow(input, config));

  const salary_difference = config.new_hourly_salary - config.hourly_salary;
  const total_retroactive_hours = rows.reduce((sum, r) => sum + r.retroactive_hours, 0);
  const total_retroactive_off_hours = rows.reduce((sum, r) => sum + r.retroactive_off_hours, 0);
  const total_hours = rows.reduce((sum, r) => sum + r.hours_worked, 0) + rows.reduce((sum, r) => sum + r.average_hours, 0) * 2;
  const estimated_retroactive = total_retroactive_hours + total_retroactive_off_hours;

  return {
    rows,
    summary: {
      salary_difference,
      total_hours,
      total_retroactive_hours,
      total_retroactive_off_hours,
      estimated_retroactive,
    },
  };
}
