'use client';

interface ProgressBarProps {
  progress: number;
  caption?: string;
}

export default function ProgressBar({ progress, caption }: ProgressBarProps) {
  return (
    <section>
      <div className='relative space-y-0 sm:space-y-2'>
        <div className='flex items-center justify-between'>
          <span className='text-[var(--color-primary-500)] relative z-10 typography-body-3 font-normal md:typography-body-2'>
            {caption ?? '최대 1,250만원까지 무료 선정산이 가능해요.'}
          </span>
          <span className='text-[var(--color-primary-500)] typography-body-3 font-medium md:typography-body-2 md:font-semibold'>
            {progress}%
          </span>
        </div>
        <div className='h-5 w-full overflow-hidden rounded-2xl bg-[var(--color-background-alternative)]'>
          <div
            className='h-full rounded-2xl bg-[var(--color-primary-500)] transition-all duration-700 ease-out'
            style={{
              transform: `translateX(-${100 - progress}%)`,
              width: '100%',
            }}
          />
        </div>
      </div>
    </section>
  );
}
