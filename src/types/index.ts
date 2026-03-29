export interface Config {
  hourly_salary: number;
  new_hourly_salary: number;
}

export interface FortnightInput {
  fortnight_number: number;
  fortnight_salary: number;
  off_salary: number;
}

export interface FortnightStats {
  hours_worked: number;
  average_hours: number;
}

export interface FortnightRetroactive {
  retroactive_hours: number;
  retroactive_off_hours: number;
}

export interface FortnightRow extends FortnightInput, FortnightStats, FortnightRetroactive {}

export interface Summary {
  salary_difference: number;
  total_hours: number;
  total_retroactive_hours: number;
  total_retroactive_off_hours: number;
  estimated_retroactive: number;
}
