'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useBlogs } from '@/hooks/useBlogs';

export default function Blogs() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const page = Number(searchParams.get('page') ?? '1');
  const pageSize = Number(searchParams.get('pageSize') ?? '12');
  const category = searchParams.get('category') ?? undefined;
  const term = searchParams.get('term') ?? undefined;

  const { data, isLoading, isError } = useBlogs({
    page,
    pageSize,
    category,
    term,
  });

  const totalCount = data?.totalCount ?? 0;
  const totalPages =
    data?.totalPages ?? Math.max(1, Math.ceil(totalCount / pageSize));

  const setPage = (next: number) => {
    const clamped = Math.min(Math.max(1, next), totalPages);
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(clamped));
    params.set('pageSize', String(pageSize));
    replace(params.size ? `${pathname}?${params.toString()}` : pathname);
  };

  const setSearchTerm = (newTerm: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('term', newTerm);
    params.set('page', '1'); // 검색어 변경 시 첫 페이지로
    replace(params.size ? `${pathname}?${params.toString()}` : pathname);
  };

  const pageWindow = (() => {
    const MAX = 5;
    const half = Math.floor(MAX / 2);
    let start = Math.max(1, page - half);
    let end = Math.min(totalPages, start + MAX - 1);
    if (end - start + 1 < MAX) start = Math.max(1, end - MAX + 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  })();

  if (isLoading) {
    return <section className='mt-9 md:mt-10'>로딩 중…</section>;
  }

  if (isError) {
    return (
      <section className='mt-9 md:mt-10'>데이터를 불러오지 못했습니다.</section>
    );
  }

  return (
    <section className='mt-9 md:mt-10'>
      {term && (
        <p className='mb-8 typography-title-3 font-medium text-label-500'>
          '{term}'에 대한 {totalCount}개의 검색결과
        </p>
      )}

      {data?.list && data.list.length > 0 ? (
        <>
          <div className='grid grid-cols-1 gap-x-8 gap-y-9 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {data.list.map((item) => (
              <Link
                key={item.id}
                href={`/blogs/${item.id}`}
                className='flex flex-col gap-6'
              >
                <div className='relative aspect-[2/1] overflow-hidden rounded-2xl bg-label-100'>
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className='object-cover'
                    sizes='(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw'
                  />
                </div>
                <div>
                  <p className='text-body-3 font-medium text-secondary-400'>
                    {mapCategoryLabel(item.category)}
                  </p>
                  <h3 className='mt-1 line-clamp-2 text-title-4 font-medium'>
                    {item.title}
                  </h3>
                  <p className='mt-5 text-body-3 text-label-500'>
                    {formatDate(item.createdAt)}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className='flex w-full flex-wrap items-center justify-center gap-6 text-body-2 mt-9 md:mt-10 lg:mt-11'>
            <div className='flex items-center gap-4'>
              <button
                className='inline-flex items-center justify-center h-[40px] gap-3 rounded-md text-body-2 font-semibold px-0 disabled:cursor-not-allowed disabled:text-status-disable'
                onClick={() => setPage(1)}
                disabled={page <= 1}
              >
                «
              </button>
              <button
                className='inline-flex items-center justify-center h-[40px] gap-3 rounded-md text-body-2 font-semibold px-0 disabled:cursor-not-allowed disabled:text-status-disable'
                onClick={() => setPage(page - 1)}
                disabled={page <= 1}
              >
                ‹
              </button>
            </div>

            <div className='flex items-center gap-1'>
              {pageWindow.map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`inline-flex items-center justify-center h-[40px] gap-3 px-6 !size-9 rounded-full md:size-10 ${
                    p === page
                      ? 'bg-component-alternative font-bold text-label-900'
                      : 'font-medium text-label-700 hover:bg-label-100 hover:text-label-700'
                  }`}
                >
                  <span className='translate-y-px text-body-3 md:text-body-2'>
                    {p}
                  </span>
                </button>
              ))}
            </div>

            <div className='flex items-center gap-4'>
              <button
                className='inline-flex items-center justify-center h-[40px] gap-3 rounded-md text-body-2 font-semibold px-0 disabled:cursor-not-allowed disabled:text-status-disable'
                onClick={() => setPage(page + 1)}
                disabled={page >= totalPages}
              >
                ›
              </button>
              <button
                className='inline-flex items-center justify-center h-[40px] gap-3 rounded-md text-body-2 font-semibold px-0 disabled:cursor-not-allowed disabled:text-status-disable'
                onClick={() => setPage(totalPages)}
                disabled={page >= totalPages}
              >
                »
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className='flex flex-col items-center justify-center h-[270px] lg:h-[550px]'>
          <section className='flex flex-col items-center justify-center gap-7 md:gap-8'>
            <Image
              alt='빈 상자'
              src='/empty_box.png'
              width={80}
              height={80}
              className='max-md:hidden'
            />
            <Image
              alt='빈 상자'
              src='/empty_box.png'
              width={36}
              height={36}
              className='md:hidden'
            />
            <div className='typography-title-4 font-medium md:typography-title-3'>
              검색 결과가 없어요
            </div>
          </section>
          <p className='mt-5 text-body-3 font-normal text-label-700 md:text-body-2'>
            아래와 같은 단어로 다시 검색해보세요.
          </p>
          <div className='flex flex-wrap items-baseline gap-1'>
            <button
              className='inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:text-status-disable h-[32px] gap-1 rounded-sm px-1 text-body-2 font-semibold text-primary-500'
              onClick={() => setSearchTerm('트렌드')}
            >
              트렌드
            </button>
            <span className='font-normal text-label-900'> , </span>
            <button
              className='inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:text-status-disable h-[32px] gap-1 rounded-sm px-1 text-body-2 font-semibold text-primary-500'
              onClick={() => setSearchTerm('올라소식')}
            >
              올라소식
            </button>
            <span className='font-normal text-label-900'> , </span>
            <button
              className='inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:text-status-disable h-[32px] gap-1 rounded-sm px-1 text-body-2 font-semibold text-primary-500'
              onClick={() => setSearchTerm('이커머스')}
            >
              이커머스
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function mapCategoryLabel(code?: string) {
  switch (code) {
    case 'TREND':
      return '트렌드';
    case 'TIP':
      return '운영 팁';
    case 'GUIDE':
      return '올라가이드';
    case 'NEWS':
      return '올라소식';
    case 'EXPERIENCE':
      return '고객사례';
    default:
      return '전체';
  }
}

function formatDate(isoOrStr: string) {
  const d = new Date(isoOrStr.replace(' ', 'T'));
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}.${mm}.${dd}`;
}
