import type {
  BlogsQuery,
  BlogsResponse,
  BlogDetail,
  BusinessNumberVerificationRequest,
  BusinessNumberVerificationResponse,
  BusinessNumberVerificationError,
  RegisterRequest,
  RegisterResponse,
  RegisterError,
  LoginResponse,
  UserInfo,
} from '@/types';

export async function getBlogs(
  params: BlogsQuery = {}
): Promise<BlogsResponse> {
  const sp = new URLSearchParams();
  if (params.page) sp.set('page', String(params.page));
  if (params.pageSize) sp.set('pageSize', String(params.pageSize));
  if (params.category) sp.set('category', params.category);
  if (params.term) sp.set('term', params.term);

  const qs = sp.toString();
  const url = `${process.env.NEXT_PUBLIC_API_PREFIX}/blogs${
    qs ? `?${qs}` : ''
  }`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch blogs: ${res.status}`);
  }
  return res.json();
}

export async function getBlogsBanners() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_PREFIX}/blogs/banners`,
    {
      cache: 'no-store',
    }
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch banners: ${res.status}`);
  }
  return res.json();
}

export async function getBlogById(id: number): Promise<BlogDetail | null> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_PREFIX}/blogs/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    if (res.status === 404) {
      return null;
    }
    throw new Error(`Failed to fetch blog: ${res.status}`);
  }

  return res.json();
}

export async function verifyBusinessNumber(
  businessNumber: string
): Promise<BusinessNumberVerificationResponse> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_PREFIX}/auth/verify-business-number`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ businessNumber }),
    }
  );

  if (!res.ok) {
    const errorData: BusinessNumberVerificationError = await res.json();
    throw new Error(errorData.errorMessage);
  }

  return res.json();
}

export async function registerUser(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_PREFIX}/auth/register`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    const errorData: RegisterError = data;
    throw new Error(errorData.errorMessage || '회원가입 실패');
  }

  return data as RegisterResponse;
}

export async function loginUser(businessNumber: string, password: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_PREFIX}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ businessNumber, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.errorMessage || '로그인 실패');
  }

  return data;
}

export async function refreshAccessToken(refreshToken: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_PREFIX}/auth/refresh-token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.errorMessage || '리프레시 토큰 갱신 실패');
  }

  return data as LoginResponse;
}

export async function getMe(accessToken: string): Promise<UserInfo> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_PREFIX}/auth/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch user info');
  }

  return res.json();
}
