import { useQuery } from '@tanstack/react-query';
import { getBlogsBanners } from '@/lib/api';

const FIVE_MINUTES = 5 * 60 * 1000;

export function useBlogsBanners() {
  return useQuery({
    queryKey: ['blogs', 'banners'],
    queryFn: getBlogsBanners,
    staleTime: FIVE_MINUTES,
  });
}

export type BlogsBannersResponse = Awaited<ReturnType<typeof getBlogsBanners>>;
