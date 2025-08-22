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
