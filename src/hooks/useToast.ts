import { useCallback, useState } from 'react';

type ToastType = 'success' | 'error';
type ToastState = { isVisible: boolean; message: string; type: ToastType };

export function useToast(
  initial: ToastState = { isVisible: false, message: '', type: 'success' }
) {
  const [toast, setToast] = useState<ToastState>(initial);

  const showToast = useCallback((message: string, type: ToastType) => {
    setToast({ isVisible: true, message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  }, []);

  return { toast, showToast, hideToast, setToast };
}
