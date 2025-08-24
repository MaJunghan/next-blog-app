import Banners from './_components/Banners';
import Tabs from './_components/Tabs';
import SearchInput from './_components/SearchInput';
import Blogs from './_components/Blogs';
import { Suspense } from 'react';

export default function Home() {
  return (
    <main className='pb-13 pt-[24px] md:py-[40px] lg:py-[80px]'>
      <article className='max-md:container'>
        <section className='flex flex-col max-md:gap-8 md:flex-row md:items-center md:justify-between'>
          <h2 className='text-label-800 typography-title-3 md:typography-title-2 lg:typography-title-1'>
            블로그
          </h2>
          <Suspense>
            <div className='relative'>
              <SearchInput />
            </div>
          </Suspense>
        </section>
        <Suspense>
          <Banners />
        </Suspense>
        <Suspense>
          <Tabs />
        </Suspense>
        <Suspense>
          <Blogs />
        </Suspense>
      </article>
    </main>
  );
}
