'use client';

import Link from 'next/link';
import SvgSprite from './svg-sprite';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { getMe } from '@/lib/api';

export default function LogoHeader() {
  return (
    <header className='w-full h-[54px] flex items-center justify-start'>
      <Link href={'/'}>
        <SvgSprite name='logo_blue' width={86} height={22} />
      </Link>
    </header>
  );
}
