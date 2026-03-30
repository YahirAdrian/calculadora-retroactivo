import { useReducer, useMemo } from 'react';
import type { Config, FortnightInput } from '../types';
import { calcSummary } from '../utils/calculations';
import { calculatorReducer, initialCalculatorState } from '../reducers/calculatorReducer';

export function useCalculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialCalculatorState);

  const { rows, summary } = useMemo(
    () => calcSummary(state.fortnights, state.config),
    [state.fortnights, state.config]
  );

  return {
    config: state.config,
    fortnights: state.fortnights,
    rows,
    summary,
    addFortnight: () => dispatch({ type: 'ADD_FORTNIGHT' }),
    removeFortnight: (index: number) => dispatch({ type: 'REMOVE_FORTNIGHT', index }),
    updateFortnight: (index: number, field: keyof Omit<FortnightInput, 'fortnight_number'>, value: number) =>
      dispatch({ type: 'UPDATE_FORTNIGHT', index, field, value }),
    updateConfig: (field: keyof Config, value: number) =>
      dispatch({ type: 'UPDATE_CONFIG', field, value }),
    reset: () => dispatch({ type: 'RESET' }),
  };
}
