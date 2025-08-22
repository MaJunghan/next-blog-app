'use client';
import { useBlogsBanners } from '@/hooks/useBlogsBanners';
import { useRef, useState } from 'react';

export default function Banners() {
  const { data, isLoading, error } = useBlogsBanners();
  const [current, setCurrent] = useState(0);

  // 드래그 상태
  const containerRef = useRef<HTMLDivElement | null>(null);
  const startXRef = useRef(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  if (isLoading) return <div>배너 불러오는 중...</div>;
  if (error) return <div>배너 로딩 실패</div>;
  if (!data || data.length === 0) return <div>배너 없음</div>;

  const prev = () => setCurrent((p) => (p === 0 ? data.length - 1 : p - 1));
  const next = () => setCurrent((p) => (p === data.length - 1 ? 0 : p + 1));

  // Pointer 이벤트(마우스/터치 공통)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    (e.currentTarget as HTMLDivElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragDelta(e.clientX - startXRef.current);
  };

  const endDrag = () => {
    if (!isDragging) return;
    const width = containerRef.current?.offsetWidth || 1;
    const threshold = Math.min(80, width * 0.2); // 20% or 80px
    if (dragDelta > threshold) {
      prev();
    } else if (dragDelta < -threshold) {
      next();
    }
    setIsDragging(false);
    setDragDelta(0);
  };

  // 현재 인덱스 + 드래그 오프셋을 퍼센트로 변환
  const width = containerRef.current?.offsetWidth || 1;
  const offsetPercent = (dragDelta / width) * 100;
  const transform = `translateX(calc(-${current * 100}% + ${offsetPercent}%))`;

  return (
    <section className='mt-8 md:mt-10'>
      {/* 모바일: 캐러셀 (드래그/스와이프) */}
      <div
        className='relative md:hidden'
        role='region'
        aria-roledescription='carousel'
      >
        <div
          ref={containerRef}
          className={`overflow-hidden select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ touchAction: 'pan-y' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
        >
          <div
            className={`flex ${
              isDragging ? '' : 'transition-transform duration-300'
            }`}
            style={{ transform }}
          >
            {data.map((banner: any, idx: number) => (
              <div
                key={banner.id ?? idx}
                role='group'
                aria-roledescription='slide'
                className='min-w-0 shrink-0 grow-0 basis-full'
              >
                <a href={`/blogs/${banner.id}`}>
                  <figure className='relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-line-200'>
                    <img
                      alt={banner.title}
                      src={banner.thumbnail}
                      className='object-cover transition-transform duration-700 ease-in-out hover:scale-105'
                      style={{
                        position: 'absolute',
                        height: '100%',
                        width: '100%',
                        inset: 0,
                        color: 'transparent',
                      }}
                    />
                  </figure>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 데스크탑: 가로 나열 */}
      <div className='hidden gap-6 md:flex'>
        {data.map((banner: any, idx: number) => (
          <a
            className='grow'
            href={`/blogs/${banner.id}`}
            key={banner.id ?? idx}
          >
            <figure className='relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-line-200'>
              <img
                alt={banner.title}
                src={banner.thumbnail}
                className='object-cover transition-transform duration-300 ease-in-out hover:scale-105'
                style={{
                  position: 'absolute',
                  height: '100%',
                  width: '100%',
                  inset: 0,
                  color: 'transparent',
                }}
              />
            </figure>
          </a>
        ))}
      </div>
    </section>
  );
}
