'use client';

import { forwardRef } from 'react';

interface InputProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
  type?: 'text' | 'password' | 'email' | 'tel';
  maxLength?: number;
  showPasswordToggle?: boolean;
  onPasswordToggle?: () => void;
  showPassword?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      value,
      onChange,
      onBlur,
      error,
      placeholder,
      type = 'text',
      maxLength,
      showPasswordToggle = false,
      onPasswordToggle,
      showPassword = false,
    },
    ref
  ) => {
    const inputType =
      showPasswordToggle && type === 'password'
        ? showPassword
          ? 'text'
          : 'password'
        : type;

    return (
      <div className='space-y-3'>
        <label
          htmlFor={id}
          className='typography-body-3 font-medium text-label-700'
        >
          {label}
        </label>
        <div className='relative w-full'>
          <input
            ref={ref}
            id={id}
            name={id}
            type={inputType}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            maxLength={maxLength}
            className={`w-full h-[48px] rounded-md border px-6 py-[12.5px] typography-body-3 placeholder:text-label-500 focus:ring-1 ${
              error ? 'border-status-error' : 'border-line-200'
            }`}
          />
          {showPasswordToggle && type === 'password' && (
            <button
              type='button'
              onClick={onPasswordToggle}
              className='absolute top-1/2 right-5 -translate-y-1/2 text-component-light'
            >
              {showPassword ? (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  fill='none'
                  stroke='#D1D5DB'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a20.22 20.22 0 0 1 5.88-7.94M1 1l22 22' />
                </svg>
              ) : (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  fill='none'
                  stroke='#D1D5DB'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                  <circle cx='12' cy='12' r='3' />
                </svg>
              )}
            </button>
          )}
        </div>
        {error && (
          <p className='typography-caption-1 font-medium text-status-error'>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
