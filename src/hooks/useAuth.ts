'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState, useCallback, useRef } from 'react';
import { refreshAccessToken } from '@/lib/api';

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: number;
  refreshTokenExpiresIn: number;
};

export function useAuth() {
  const router = useRouter();
  const pathname = usePathname();
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const isInitialized = useRef(false);

  const loadTokens = useCallback((): LoginResponse | null => {
    const stored = localStorage.getItem('auth_tokens');
    if (!stored) return null;
    return JSON.parse(stored) as LoginResponse;
  }, []);

  const saveTokens = useCallback((data: LoginResponse) => {
    localStorage.setItem('auth_tokens', JSON.stringify(data));
    setAccessToken(data.accessToken);
  }, []);

  const clearTokens = useCallback(() => {
    localStorage.removeItem('auth_tokens');
    setAccessToken(null);
    router.push('/sign-in');
  }, [router]);

  const isTokenExpired = useCallback((expiresIn: number) => {
    const now = Math.floor(Date.now() / 1000);
    return now >= expiresIn;
  }, []);

  const refreshTokens = useCallback(async () => {
    const tokens = loadTokens();
    if (!tokens) return clearTokens();

    if (isTokenExpired(tokens.refreshTokenExpiresIn)) {
      return clearTokens();
    }

    try {
      const newTokens = await refreshAccessToken(tokens.refreshToken);
      saveTokens(newTokens);
      return newTokens;
    } catch (err) {
      clearTokens();
      return null;
    }
  }, [loadTokens, clearTokens, isTokenExpired, saveTokens]);

  // 페이지 이동 시마다 토큰 상태 확인
  useEffect(() => {
    const checkAuth = async () => {
      if (isInitialized.current) return;

      const tokens = loadTokens();
      if (!tokens) {
        setLoading(false);
        return;
      }

      if (isTokenExpired(tokens.accessTokenExpiresIn)) {
        await refreshTokens();
      } else {
        setAccessToken(tokens.accessToken);
      }

      setLoading(false);
      isInitialized.current = true;
    };

    checkAuth();
  }, [pathname, loadTokens, isTokenExpired, refreshTokens]);

  // 액세스 토큰이 30초이므로 20초마다 체크 (만료 10초 전에 갱신)
  useEffect(() => {
    const interval = setInterval(async () => {
      const tokens = loadTokens();
      if (tokens && isTokenExpired(tokens.accessTokenExpiresIn)) {
        await refreshTokens();
      }
    }, 20000); // 20초마다 체크 (30초 - 10초)

    return () => clearInterval(interval);
  }, [loadTokens, isTokenExpired, refreshTokens]);

  // API 요청 시 자동 토큰 갱신을 위한 헬퍼 함수 추가
  const makeAuthenticatedRequest = useCallback(
    async (url: string, options: RequestInit = {}) => {
      let tokens = loadTokens();

      // 액세스 토큰이 만료되었으면 먼저 갱신
      if (tokens && isTokenExpired(tokens.accessTokenExpiresIn)) {
        const newTokens = await refreshTokens();
        if (newTokens) {
          tokens = newTokens;
        }
      }

      if (!tokens?.accessToken) {
        throw new Error('인증 토큰이 없습니다.');
      }

      const response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${tokens.accessToken}`,
        },
      });

      if (response.status === 401) {
        // 토큰 갱신 후 재시도
        const newTokens = await refreshTokens();
        if (newTokens) {
          return fetch(url, {
            ...options,
            headers: {
              ...options.headers,
              Authorization: `Bearer ${newTokens.accessToken}`,
            },
          });
        }
      }

      return response;
    },
    [loadTokens, isTokenExpired, refreshTokens]
  );

  return {
    accessToken,
    clearTokens,
    saveTokens,
    refreshTokens,
    loading,
    isAuthenticated: !!accessToken,
    makeAuthenticatedRequest, // 추가
  };
}
