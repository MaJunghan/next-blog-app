import Link from 'next/link';
import SvgSprite from './svg-sprite';

export default function Footer() {
  return (
    <footer className='lg:gap-20 container flex flex-col items-start gap-8 py-10 md:flex-row md:flex-nowrap md:gap-11 lg:py-[60px]'>
      {/* 회사 정보 */}
      <div className='grow'>
        {/* 로고 */}
        <SvgSprite
          name='logo_gray'
          width={95}
          height={24}
          className='shrink-0'
        />

        <div className='mt-6 flex flex-col gap-6 md:mt-9'>
          {/* 푸터 메뉴 */}
          <main>
            <ul className='flex flex-wrap items-center gap-x-3 gap-y-2 text-body-3 text-label-700 [&>li>a:hover]:font-bold [&>li:not(:first-child)]:before:content-["·"] [&>li:not(:first-child)]:before:text-label-400 [&>li:not(:first-child)]:before:mx-2'>
              <li>
                <Link href='/'>회사소개</Link>
              </li>
              <li>
                <Link href='/'>서비스 이용약관</Link>
              </li>
              <li>
                <Link href='/' className='font-bold'>
                  개인정보 처리방침
                </Link>
              </li>
              <li>
                <Link href='/'>공지사항</Link>
              </li>
              <li>
                <Link href='/'>FAQ</Link>
              </li>
              <li>
                <Link href='/'>블로그</Link>
              </li>
              <li>
                <Link href='/'>채용정보</Link>
              </li>
            </ul>
          </main>

          {/* 회사 법적 정보 */}
          <main>
            <div className='text-body-3 font-normal text-label-500 lg:text-body-2'>
              <p>
                (주)올라핀테크 ㅣ 사업자등록번호 : 509-86-01645 ㅣ
                통신판매업신고 : 제2022-서울강남-02369호
              </p>
              <p>
                대표이사 김상수 ㅣ 주소 : 서울특별시 강남구 봉은사로 327,
                11층(논현동, 궁도빌딩)
              </p>
            </div>
          </main>

          {/* 카피라이트 */}
          <p className='text-body-3 font-normal text-label-500'>
            © 2020. Allra Fintech Corp. All Rights Reserved.
          </p>
        </div>

        {/* 파트너 로고 */}
        <div className='grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-x-4 gap-y-3 items-center mt-3 md:mt-7'>
          <SvgSprite
            name='kb_finance'
            width={106}
            height={48}
            className='h-8 w-auto md:h-10'
          />
          <SvgSprite
            name='kb_card'
            width={106}
            height={48}
            className='h-8 w-auto md:h-10'
          />
          <SvgSprite
            name='kiwoom'
            width={114}
            height={48}
            className='h-8 w-auto md:h-10'
          />
          <SvgSprite
            name='fsc'
            width={120}
            height={48}
            className='h-8 w-auto md:h-10'
          />
          <SvgSprite
            name='unicorn'
            width={120}
            height={48}
            className='h-8 w-auto md:h-10'
          />
          <SvgSprite
            name='hana'
            width={120}
            height={48}
            className='h-8 w-auto md:h-10'
          />
          <SvgSprite
            name='klbo'
            width={120}
            height={48}
            className='h-8 w-auto md:h-10'
          />
        </div>
      </div>

      {/* 구분선 (모바일 전용) */}
      <div
        data-orientation='horizontal'
        role='none'
        className='shrink-0 h-px w-full bg-line-400 md:hidden'
      />

      {/* 고객센터 */}
      <main>
        <div className='flex flex-col'>
          <h3 className='text-body-3 font-medium text-label-700 lg:text-body-2 lg:font-semibold'>
            고객센터
          </h3>
          <a
            href='tel:1811-1463'
            className='font-mukta text-display-2 font-bold text-nowrap text-primary-500 md:text-[44px] lg:text-display-1 '
          >
            1811-1463
          </a>

          <div className='flex flex-col gap-5 text-body-3 font-medium text-label-700'>
            {/* 운영시간 */}
            <div className='flex flex-col gap-2'>
              <h3 className='font-medium text-label-500'>운영시간</h3>
              <div className='font-normal'>
                <p className='flex flex-wrap gap-1'>
                  <span>평일 10:00 ~ 17:00 </span>
                  <span>(점심시간 11:30 ~ 13:00)</span>
                </p>
                <p>주말, 공휴일 휴무</p>
              </div>
            </div>

            {/* 이메일 */}
            <div className='flex flex-col gap-2'>
              <h3 className='font-medium text-label-500'>E-mail</h3>
              <div className='font-normal'>
                <a href='mailto:help@allra.co.kr'>help@allra.co.kr</a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </footer>
  );
}
