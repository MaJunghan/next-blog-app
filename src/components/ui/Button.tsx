'use client';

import { forwardRef } from 'react';

interface ButtonProps {
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      type = 'button',
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      children,
      onClick,
      className = '',
    },
    ref
  ) => {
    const baseClasses =
      'rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses = {
      primary:
        'bg-primary-500 hover:bg-secondary-400 active:bg-secondary-600 text-label-100',
      secondary:
        'bg-secondary-300 hover:bg-secondary-400 active:bg-secondary-600 text-label-100',
      outline:
        'border border-secondary-300 bg-background-default text-primary-500 hover:border-secondary-300 hover:bg-label-100 active:bg-background-alternative',
    };

    const sizeClasses = {
      sm: 'h-[40px] px-4 typography-body-2',
      md: 'h-[48px] px-6 typography-title-4',
      lg: 'h-[56px] px-6 typography-title-4',
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        onClick={onClick}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      >
        {loading ? '처리 중...' : children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
