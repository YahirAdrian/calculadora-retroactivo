import { useReducer, useMemo, useEffect } from 'react';
import type { Config, FortnightInput } from '../types';
import { calcSummary } from '../utils/calculations';
import { calculatorReducer, initialCalculatorState } from '../reducers/calculatorReducer';
import { saveState, loadState, clearState } from '../utils/storage';

export function useCalculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialCalculatorState, () => loadState() ?? initialCalculatorState);

  useEffect(() => {
    saveState(state);
  }, [state]);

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
    reset: () => {
      clearState();
      dispatch({ type: 'RESET' });
    },
  };
}
