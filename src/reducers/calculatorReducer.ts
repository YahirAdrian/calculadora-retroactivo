import type { Config, FortnightInput } from '../types';

export interface CalculatorState {
  config: Config;
  fortnights: FortnightInput[];
}

export type CalculatorAction =
  | { type: 'ADD_FORTNIGHT' }
  | { type: 'REMOVE_FORTNIGHT'; index: number }
  | { type: 'UPDATE_FORTNIGHT'; index: number; field: keyof Omit<FortnightInput, 'fortnight_number'>; value: number }
  | { type: 'UPDATE_CONFIG'; field: keyof Config; value: number }
  | { type: 'RESET' };

export const initialCalculatorState: CalculatorState = {
  config: { hourly_salary: 46.50, new_hourly_salary: 51 },
  fortnights: [{ fortnight_number: 1, fortnight_salary: 0, off_salary: 0 }],
};

export function calculatorReducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  switch (action.type) {
    case 'ADD_FORTNIGHT':
      return {
        ...state,
        fortnights: [
          ...state.fortnights,
          { fortnight_number: state.fortnights.length + 1, fortnight_salary: 0, off_salary: 0 },
        ],
      };
    case 'REMOVE_FORTNIGHT':
      return {
        ...state,
        fortnights: state.fortnights
          .filter((_, i) => i !== action.index)
          .map((f, i) => ({ ...f, fortnight_number: i + 1 })),
      };
    case 'UPDATE_FORTNIGHT':
      return {
        ...state,
        fortnights: state.fortnights.map((f, i) =>
          i === action.index ? { ...f, [action.field]: action.value } : f
        ),
      };
    case 'UPDATE_CONFIG':
      return {
        ...state,
        config: { ...state.config, [action.field]: action.value },
      };
    case 'RESET':
      return initialCalculatorState;
    default:
      return state;
  }
}
