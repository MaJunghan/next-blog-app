import Link from 'next/link';
import Image from 'next/image';
import type { BlogItem } from '@/types';
import { mapCategoryLabel } from '@/utils/category';
import { formatDate } from '@/utils/date';

interface BlogCardProps {
  blog: BlogItem;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link href={`/blogs/${blog.id}`} className='flex flex-col gap-6'>
      <div className='relative aspect-[2/1] overflow-hidden rounded-2xl bg-label-100'>
        <Image
          src={blog.thumbnail}
          alt={blog.title}
          fill
          className='object-cover'
          sizes='(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw'
        />
      </div>
      <div>
        <p className='text-body-3 font-medium text-secondary-400'>
          {mapCategoryLabel(blog.category)}
        </p>
        <h3 className='mt-1 line-clamp-2 text-title-4 font-medium'>
          {blog.title}
        </h3>
        <p className='mt-5 text-body-3 text-label-500'>
          {formatDate(blog.createdAt)}
        </p>
      </div>
    </Link>
  );
}
