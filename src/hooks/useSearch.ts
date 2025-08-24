import { useRouter, useSearchParams, usePathname } from 'next/navigation';

export function useSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const term = searchParams.get('term') ?? undefined;

  const setSearchTerm = (newTerm: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('term', newTerm);
    params.set('page', '1');
    replace(params.size ? `${pathname}?${params.toString()}` : pathname);
  };

  return {
    term,
    setSearchTerm,
  };
}
