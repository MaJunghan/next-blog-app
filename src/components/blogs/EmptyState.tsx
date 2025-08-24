import Image from 'next/image';
import { useSearch } from '@/hooks/useSearch';

export default function EmptyState() {
  const { setSearchTerm } = useSearch();

  return (
    <div className='flex flex-col items-center justify-center h-[270px] lg:h-[550px]'>
      <section className='flex flex-col items-center justify-center gap-7 md:gap-8'>
        <Image
          alt='빈 상자'
          src='/icons/empty_box.png'
          width={80}
          height={80}
          className='max-md:hidden'
        />
        <Image
          alt='빈 상자'
          src='/icons/empty_box.png'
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
  );
}
