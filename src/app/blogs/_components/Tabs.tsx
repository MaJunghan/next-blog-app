'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type Tab = { label: string; code?: string };

const tabs: Tab[] = [
  { label: '전체' },
  { label: '트렌드', code: 'TREND' },
  { label: '운영 팁', code: 'TIP' },
  { label: '올라가이드', code: 'GUIDE' },
  { label: '올라소식', code: 'NEWS' },
  { label: '고객사례', code: 'EXPERIENCE' },
];

export default function Tabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  const currentCategory = searchParams.get('category') ?? undefined;

  const setCategory = (code?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    // page 초기화
    params.set('page', '1');
    // category 설정/삭제
    if (code) {
      params.set('category', code);
    } else {
      params.delete('category');
    }
    replace(params.size ? `${pathname}?${params.toString()}` : pathname);
  };

  return (
    <section className='mt-8 md:mt-10 lg:mt-11'>
      <div className='flex items-center overflow-x-auto border-b border-gray-200 scrollbar-hide typography-body-1 cursor-pointer'>
        {tabs.map((tab) => {
          const isActive = tab.code
            ? tab.code === currentCategory
            : !currentCategory;

          return (
            <div key={tab.label} className='relative'>
              <button
                className={`relative whitespace-nowrap py-4 px-5 font-medium cursor-pointer ${
                  isActive ? 'text-label-900' : 'text-label-500'
                }`}
                onClick={() => setCategory(tab.code)}
              >
                {tab.label}
              </button>
              {isActive && (
                <div className='absolute inset-x-0 bottom-0 h-0.5 bg-label-900'></div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
