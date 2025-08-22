import type { Metadata } from 'next';
import './globals.css';
import Footer from '@/component/footer';
import Header from '@/component/header';
import Providers from './providers';

export const metadata: Metadata = {
  title: '올라 핀테크 프론트 과제',
  description: '올라 핀테크 프론트 과제',
  icons: {
    icon: '/icon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>
        <Providers>
          <div className='mx-auto md:container md:min_h-[calc(100dvh-358px-64px)] px-[20px]'>
            <Header />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
