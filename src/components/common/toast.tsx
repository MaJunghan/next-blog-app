'use client';

import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  isVisible: boolean;
  onClose: () => void;
}

export function Toast({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const icon = type === 'success' ? '✓' : '✕';
  const iconColor = type === 'success' ? 'text-green-600' : 'text-red-600';

  return (
    <div className='fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-white border border-gray-200 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 min-w-[320px] max-w-[400px]'>
      <span className={`text-xl font-bold ${iconColor}`}>{icon}</span>
      <span className='text-gray-900 text-sm font-medium'>{message}</span>
    </div>
  );
}
