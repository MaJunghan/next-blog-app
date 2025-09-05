'use client';

import { useState, ChangeEvent } from 'react';

export function useInput(
  initialValue: string,
  validate?: (value: string) => string
) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState('');

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue(val);
    if (validate) setError(val ? validate(val) : '');
  };

  const onBlur = () => {
    if (validate) setError(validate(value));
  };

  const setErrorManually = (errorMsg: string) => setError(errorMsg);

  const isValid = (): boolean => error === '' && value !== '';

  return {
    value,
    setValue,
    error,
    setError: setErrorManually,
    onChange,
    onBlur,
    isValid,
  };
}
