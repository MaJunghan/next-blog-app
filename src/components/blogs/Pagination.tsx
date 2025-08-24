import { usePagination } from '@/hooks/usePagination';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const { setPage, getPageWindow } = usePagination();
  const pageWindow = getPageWindow(currentPage, totalPages);

  return (
    <div className='flex w-full flex-wrap items-center justify-center gap-6 text-body-2 mt-9 md:mt-10 lg:mt-11'>
      <div className='flex items-center gap-4'>
        <button
          className='inline-flex items-center justify-center h-[40px] gap-3 rounded-md text-body-2 font-semibold px-0 disabled:cursor-not-allowed disabled:text-status-disable'
          onClick={() => setPage(1, totalPages)}
          disabled={currentPage <= 1}
        >
          «
        </button>
        <button
          className='inline-flex items-center justify-center h-[40px] gap-3 rounded-md text-body-2 font-semibold px-0 disabled:cursor-not-allowed disabled:text-status-disable'
          onClick={() => setPage(currentPage - 1, totalPages)}
          disabled={currentPage <= 1}
        >
          ‹
        </button>
      </div>

      <div className='flex items-center gap-1'>
        {pageWindow.map((p) => (
          <button
            key={p}
            onClick={() => setPage(p, totalPages)}
            className={`inline-flex items-center justify-center h-[40px] gap-3 px-6 !size-9 rounded-full md:size-10 ${
              p === currentPage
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
          onClick={() => setPage(currentPage + 1, totalPages)}
          disabled={currentPage >= totalPages}
        >
          ›
        </button>
        <button
          className='inline-flex items-center justify-center h-[40px] gap-3 rounded-md text-body-2 font-semibold px-0 disabled:cursor-not-allowed disabled:text-status-disable'
          onClick={() => setPage(totalPages, totalPages)}
          disabled={currentPage >= totalPages}
        >
          »
        </button>
      </div>
    </div>
  );
}
