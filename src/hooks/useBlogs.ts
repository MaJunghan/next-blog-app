import { useQuery } from '@tanstack/react-query';
import { getBlogs, BlogsQuery } from '@/lib/api';

const FIVE_MINUTES = 5 * 60 * 1000;

export function useBlogs(params: BlogsQuery) {
  return useQuery({
    queryKey: ['blogs', 'list', params],
    queryFn: () => getBlogs(params),
    staleTime: FIVE_MINUTES,
  });
}
