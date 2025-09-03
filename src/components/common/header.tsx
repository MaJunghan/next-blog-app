'use client';

import Link from 'next/link';
import SvgSprite from './svg-sprite';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { getMe } from '@/lib/api';

type UserInfo = {
  businessNumber: string;
  companyName: string;
};

export default function Header() {
  const { accessToken, clearTokens, loading } = useAuth();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    if (!accessToken) {
      setUserInfo(null);
      return;
    }

    const fetchUser = async () => {
      try {
        const info = await getMe(accessToken);
        setUserInfo(info);
      } catch (err) {
        clearTokens();
      }
    };

    fetchUser();
  }, [accessToken]);

  if (loading) return null;

  return (
    <header className='w-full h-[54px] flex justify-between items-center'>
      <div>
        <Link href={'/'}>
          <SvgSprite name='logo_blue' width={86} height={22} />
        </Link>
      </div>

      <div className='flex gap-2 typography-body-3'>
        {userInfo ? (
          <div className='flex items-center gap-4'>
            <span className='typography-body-2 font-bold'>
              {userInfo.companyName}님
            </span>
            <button
              onClick={clearTokens}
              className='inline-flex items-center justify-center whitespace-nowrap cursor-pointer border bg-background-default text-label-800 hover:bg-label-100 active:bg-background-alternative disabled:border-line-400 disabled:text-status-disable h-[32px] gap-1 rounded-sm px-6 typography-body-3 font-medium'
            >
              로그아웃
            </button>
          </div>
        ) : (
          <>
            <Link href={'/sign-up'}>
              <div className='h-[32px] px-[16px] cursor-pointer border-secondary-300 text-primary-500 border-[1px] radius-sm hover:bg-label-100 flex items-center whitespace-nowrap'>
                회원가입
              </div>
            </Link>
            <Link href={'/sign-in'}>
              <div className='h-[32px] px-[16px] cursor-pointer border-line-400 text-label-800 border-[1px] radius-sm hover:bg-label-100 flex items-center whitespace-nowrap'>
                로그인
              </div>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
