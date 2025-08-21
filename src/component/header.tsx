import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className='w-full h-[54px] flex justify-between items-center'>
      <div>
        <Link href={'/'}>
          <Image
            src='/images/logos/logo.png'
            alt='Allra Logo'
            width={86}
            height={22}
            priority
          />
        </Link>
      </div>
      <div className='flex'>
        <div>회원가입</div>
        <div>로그인</div>
      </div>
    </header>
  );
}
