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
