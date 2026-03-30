import { useState, useEffect, useRef } from 'react';
import { runValidators, type Validator } from '../utils/validation';
import { sanitizeCurrencyInput } from '../utils/sanitize';

interface ValidatedInputProps {
  value: number;
  onChange: (value: number) => void;
  validators?: Validator[];
  placeholder?: string;
  className?: string;
  prefix?: string;
}

export function ValidatedInput({ value, onChange, validators = [], placeholder = '0.00', className = '', prefix }: ValidatedInputProps) {
  const [touched, setTouched] = useState(false);
  const [invalidInput, setInvalidInput] = useState(false);
  const [displayValue, setDisplayValue] = useState(value ? String(value) : '');
  const isFocused = useRef(false);

  useEffect(() => {
    if (!isFocused.current) {
      setDisplayValue(value ? String(value) : '');
    }
  }, [value]);

  const error = invalidInput
    ? 'Ingresa un número válido'
    : touched ? runValidators(value, validators) : null;

  const borderClass = error
    ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500'
    : 'border-gray-300 focus-within:border-primary-500 focus-within:ring-primary-500';

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = sanitizeCurrencyInput(e.target.value);
    setDisplayValue(raw);
    if (raw !== '' && isNaN(parseFloat(raw))) {
      setInvalidInput(true);
      onChange(0);
    } else {
      setInvalidInput(false);
      onChange(parseFloat(raw) || 0);
    }
  }

  function handleFocus() {
    isFocused.current = true;
  }

  function handleBlur() {
    isFocused.current = false;
    setTouched(true);
    setDisplayValue(value ? String(value) : '');
  }

  const input = (
    <input
      type="text"
      inputMode="decimal"
      value={displayValue}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      placeholder={placeholder}
      className={prefix
        ? 'w-full bg-transparent outline-none text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'
        : `${className} ${borderClass}`
      }
    />
  );

  return (
    <div>
      {prefix ? (
        <div className={`${className} ${borderClass} flex items-center gap-1 focus-within:ring-1`}>
          <span className="text-gray-400 select-none shrink-0">{prefix}</span>
          {input}
        </div>
      ) : input}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
