import Banners from '@/components/blogs/Banners';
import Tabs from '@/components/blogs/Tabs';
import SearchInput from '@/components/blogs/SearchInput';
import Blogs from '@/components/blogs/Blogs';

export default function Home() {
  return (
    <main className='pb-13 pt-[24px] md:py-[40px] lg:py-[80px]'>
      <article className='max-md:container'>
        <section className='flex flex-col max-md:gap-8 md:flex-row md:items-center md:justify-between'>
          <h2 className='text-label-800 typography-title-3 md:typography-title-2 lg:typography-title-1'>
            블로그
          </h2>
          <div className='relative'>
            <SearchInput />
          </div>
        </section>
        <Banners />
        <Tabs />
        <Blogs />
      </article>
    </main>
  );
}
