'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SearchInput() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const term = searchParams.get('term') ?? '';
  const [search, setSearch] = useState(term);

  useEffect(() => {
    setSearch(term);
  }, [term]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const onSubmit = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');
    params.delete('category');
    if (search) params.set('term', search);
    else params.delete('term');
    const qs = params.toString();
    replace(qs ? `${pathname}?${qs}` : pathname);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const nativeEvent = e.nativeEvent as unknown as { isComposing?: boolean };
    if (e.key === 'Enter' && !nativeEvent.isComposing) {
      onSubmit();
    }
  };

  const onClear = () => {
    setSearch('');
  };

  return (
    <div className='relative'>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='16'
        height='16'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        className='lucide lucide-search absolute top-1/2 left-4 -translate-y-1/2 text-label-700 pointer-events-none'
        aria-hidden='true'
      >
        <path d='m21 21-4.34-4.34'></path>
        <circle cx='11' cy='11' r='8'></circle>
      </svg>

      <input
        className='ring-offset-background file:text-sm flex rounded-md border px-6 py-[12.5px] file:border-0 file:bg-transparent file:font-medium placeholder:text-body-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:border-0 disabled:bg-background-alternative disabled:text-status-disable disabled:placeholder:text-status-disable focus:ring-1 focus:ring-component-dark h-[48px] border-line-200 pl-11 text-body-1 placeholder:font-normal placeholder:text-label-500 w-full md:w-[400px] lg:w-[468px]'
        autoComplete='off'
        placeholder={`요즘 핫한 키워드 '올라'를 검색해보세요!`}
        value={search}
        onChange={onChange}
        onKeyDown={onKeyDown}
      />

      {search && (
        <button
          data-testid='clear-button'
          type='button'
          onClick={onClear}
          className='absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer'
          aria-label='검색어 지우기'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='#D1D5DB'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='lucide lucide-circle-x text-background-default'
            aria-hidden='true'
          >
            <circle cx='12' cy='12' r='10'></circle>
            <path d='m15 9-6 6'></path>
            <path d='m9 9 6 6'></path>
          </svg>
        </button>
      )}

      <button
        type='button'
        onClick={onSubmit}
        className='sr-only'
        aria-label='검색'
      />
    </div>
  );
}
