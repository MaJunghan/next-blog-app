'use client';

import { usePathname } from 'next/navigation';
import Header from './header';
import LogoHeader from './logo-header';

export default function HeaderWrapper() {
  const pathname = usePathname();

  // non-header 그룹에 속한 경로인지 확인
  const isNonHeaderPath =
    pathname?.startsWith('/sign-in') || pathname?.startsWith('/sign-up');

  return isNonHeaderPath ? <LogoHeader /> : <Header />;
}
