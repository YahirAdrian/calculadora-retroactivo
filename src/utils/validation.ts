export type ValidationError = string | null;
export type Validator = (value: number) => ValidationError;

export function validateNonNegative(fieldName: string): Validator {
  return (value) => value < 0 ? `${fieldName} no puede ser negativo` : null;
}

export function validateNonZero(fieldName: string): Validator {
  return (value) => value === 0 ? `${fieldName} no puede ser 0` : null;
}

export function runValidators(value: number, validators: Validator[]): ValidationError {
  for (const validate of validators) {
    const error = validate(value);
    if (error) return error;
  }
  return null;
}
