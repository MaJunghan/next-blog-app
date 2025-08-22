import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getBlogById } from '@/lib/api';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) {
    notFound();
  }

  return (
    <main className='pb-13 pt-[24px] md:py-[40px] lg:py-[80px]'>
      <article className='max-md:container'>
        <div className='mx-auto max-w-4xl'>
          {/* 헤더 */}
          <header>
            <div className='flex items-center gap-1 text-title-4 text-label-700'>
              <span className='cursor-pointer'>블로그</span>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='lucide lucide-chevron-right'
                aria-hidden='true'
              >
                <path d='m9 18 6-6-6-6'></path>
              </svg>
              <a href={`/blogs?category=${blog.category}`}>
                {mapCategoryLabel(blog.category)}
              </a>
            </div>

            <h2 className='mt-6 text-title-3 font-bold md:text-display-2 md:font-semibold'>
              {blog.title}
            </h2>
            <p className='mt-2 text-body-3 text-label-500 md:text-title-4'>
              {formatDate(blog.createdAt)}
            </p>
          </header>

          {/* 본문 */}
          <section className='mt-7 md:mt-10 lg:mt-14'>
            <div className='mx-auto prose min-w-full prose-p:my-0 prose-img:my-0'>
              {blog.content ? (
                <div dangerouslySetInnerHTML={{ __html: blog.content }} />
              ) : (
                <div className='text-center py-16 text-label-500'>
                  <p>콘텐츠 준비 중입니다.</p>
                  <p className='text-body-3 mt-2'>곧 업데이트될 예정입니다.</p>
                </div>
              )}
            </div>
          </section>

          {/* 하단 버튼 */}
          <div className='flex items-center justify-center gap-4 font-semibold md:gap-6 mt-7 md:mt-10 lg:mt-14'>
            <button className='inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:cursor-not-allowed border bg-background-default text-label-800 hover:bg-label-100 active:bg-background-alternative disabled:border-line-400 disabled:text-status-disable h-[40px] gap-3 rounded-md px-6 text-body-2 font-semibold'>
              목록으로 돌아가기
            </button>
            <button className='inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:cursor-not-allowed border border-secondary-300 bg-background-default text-primary hover:border-secondary-300 hover:bg-label-100 active:bg-background-alternative disabled:border-status-disable disabled:bg-background-default disabled:text-status-disable h-[40px] gap-3 rounded-md px-6 text-body-2 font-semibold'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='lucide lucide-link2 lucide-link-2'
                aria-hidden='true'
              >
                <path d='M9 17H7A5 5 0 0 1 7 7h2'></path>
                <path d='M15 7h2a5 5 0 1 1 0 10h-2'></path>
                <line x1='8' x2='16' y1='12' y2='12'></line>
              </svg>
              공유하기
            </button>
          </div>
        </div>
      </article>
    </main>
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
