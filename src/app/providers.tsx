'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState, useEffect, ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const { refreshTokens, loading } = useAuth();

  // 앱 시작 시 1회 토큰 갱신 시도 (loading이 false가 된 후에만)
  useEffect(() => {
    if (!loading) {
      refreshTokens();
    }
  }, [loading, refreshTokens]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
