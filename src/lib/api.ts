export const API_PREFIX = process.env.NEXT_PUBLIC_API_PREFIX ?? '/api';

export type BlogsQuery = {
  page?: number;
  pageSize?: number;
  category?: string;
  term?: string;
};

export type BlogItem = {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  showCount: number;
  createdAt: string;
  updatedAt: string;
};

export type BlogsResponse = {
  list: BlogItem[];
  totalCount: number;
  totalPages: number;
  page: number;
  pageSize: number;
};

export type BlogDetail = BlogItem & {
  content?: string;
  author?: string;
  tags?: string[];
};

export type BusinessNumberVerificationRequest = {
  businessNumber: string;
};

export type BusinessNumberVerificationResponse = {
  company: string;
  owner: string;
  businessNumberVerifyToken: string;
};

export type BusinessInfoFormData = {
  companyName: string;
  representativeName: string;
  birthDate: string;
  phone: string;
  email: string;
};

export type BusinessNumberVerificationError = {
  errorCode: string;
  errorMessage: string;
};

export type RegisterRequest = {
  businessNumber: string;
  userName: string;
  password: string;
  companyName: string;
  phone: string;
  email: string;
  partnerId: string;
  birthDate: string;
  isMarketingConsent: boolean;
  businessNumberVerifyToken: string;
};

export type RegisterResponse = {
  success: boolean;
  message: string;
};

export type RegisterError = {
  errorCode: string;
  errorMessage: string;
};

export async function getBlogs(
  params: BlogsQuery = {}
): Promise<BlogsResponse> {
  const sp = new URLSearchParams();
  if (params.page) sp.set('page', String(params.page));
  if (params.pageSize) sp.set('pageSize', String(params.pageSize));
  if (params.category) sp.set('category', params.category);
  if (params.term) sp.set('term', params.term);

  const qs = sp.toString();
  const url = `${API_PREFIX}/blogs${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch blogs: ${res.status}`);
  }
  return res.json();
}

export async function getBlogsBanners() {
  const res = await fetch(`${API_PREFIX}/blogs/banners`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch banners: ${res.status}`);
  }
  return res.json();
}

export async function getBlogById(id: number): Promise<BlogDetail | null> {
  const res = await fetch(`${API_PREFIX}/blogs/${id}`, {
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
  const res = await fetch(`${API_PREFIX}/auth/verify-business-number`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ businessNumber }),
  });

  if (!res.ok) {
    const errorData: BusinessNumberVerificationError = await res.json();
    throw new Error(errorData.errorMessage);
  }

  return res.json();
}

export async function registerUser(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  const res = await fetch(`${API_PREFIX}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    const errorData: RegisterError = data;
    throw new Error(errorData.errorMessage || '회원가입 실패');
  }

  return data as RegisterResponse;
}
