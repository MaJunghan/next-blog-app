'use client';

import { useSearchParams } from 'next/navigation';
import { useBlogs } from '@/hooks/useBlogs';
import { usePagination } from '@/hooks/usePagination';
import BlogCard from '@/components/blogs/BlogCard';
import Pagination from '@/components/blogs/Pagination';
import EmptyState from '@/components/blogs/EmptyState';

export default function Blogs() {
  const searchParams = useSearchParams();
  const { page, pageSize } = usePagination();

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
          {term}에 대한 {totalCount}개의 검색결과
        </p>
      )}

      {data?.list && data.list.length > 0 ? (
        <>
          <div className='grid grid-cols-1 gap-x-8 gap-y-9 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {data.list.map((item) => (
              <BlogCard key={item.id} blog={item} />
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} />
        </>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
