import { useRouter, useSearchParams, usePathname } from 'next/navigation';

export function usePagination() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const page = Number(searchParams.get('page') ?? '1');
  const pageSize = Number(searchParams.get('pageSize') ?? '12');

  const setPage = (next: number, totalPages: number) => {
    const clamped = Math.min(Math.max(1, next), totalPages);
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(clamped));
    params.set('pageSize', String(pageSize));
    replace(params.size ? `${pathname}?${params.toString()}` : pathname);
  };

  const getPageWindow = (currentPage: number, totalPages: number) => {
    const MAX = 5;
    const half = Math.floor(MAX / 2);
    let start = Math.max(1, currentPage - half);
    const end = Math.min(totalPages, start + MAX - 1);
    if (end - start + 1 < MAX) start = Math.max(1, end - MAX + 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  return {
    page,
    pageSize,
    setPage,
    getPageWindow,
  };
}
