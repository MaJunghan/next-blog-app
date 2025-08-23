import Link from 'next/link';
import SvgSprite from './svg-sprite';

export default function Header() {
  return (
    <header className='w-full h-[54px] flex justify-between items-center'>
      <div>
        <Link href={'/'}>
          <SvgSprite
            name='logo_blue'
            width={86}
            height={22}
            className='shrink-0'
          />
        </Link>
      </div>
      <div className='flex gap-2 typography-body-3'>
        <Link href={'/sign-up'}>
          <div className='h-[32px] px-[16px] cursor-pointer border-secondary-300 text-primary-500 border-[1px] radius-sm hover:bg-label-100 flex items-center whitespace-nowrap'>
            회원가입
          </div>
        </Link>
        <div className='h-[32px] px-[16px] cursor-pointer border-line-400  text-label-800 border-[1px] radius-sm hover:bg-label-100 flex items-center whitespace-nowrap'>
          로그인
        </div>
      </div>
    </header>
  );
}
