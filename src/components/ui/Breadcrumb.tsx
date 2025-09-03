'use client';

import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className='w-full fixed top-header left-0 z-30 bg-label-100'>
      <div className='mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-end h-12 md:h-14 typography-body-3 text-label-700'>
        <ol className='flex items-center gap-1'>
          {items.map((item, index) => (
            <li key={index} className='flex items-center'>
              {item.href ? (
                <Link
                  href={item.href}
                  className='hover:text-label-800 transition-colors'
                >
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}
              {index < items.length - 1 && (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='ml-1 w-4 h-4 text-label-500'
                >
                  <path d='m9 18 6-6-6-6'></path>
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
