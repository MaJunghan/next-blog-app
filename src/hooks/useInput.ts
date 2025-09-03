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

  // 값이 유효한지 확인하는 함수 추가
  const isValid = () => !error && value;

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
