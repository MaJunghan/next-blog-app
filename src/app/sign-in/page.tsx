'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginUser } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useInput } from '@/hooks/useInput';
import { validations } from '@/lib/validations';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';

export default function SignInPage() {
  const { saveTokens, accessToken } = useAuth();
  const router = useRouter();

  const businessNumber = useInput('', validations.businessNumber);
  const password = useInput('', validations.password);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // 이미 로그인된 경우 리다이렉트
  useEffect(() => {
    if (accessToken) {
      router.replace('/blogs');
    }
  }, [accessToken, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const businessError = validations.businessNumber(businessNumber.value);
    const passwordError = validations.password(password.value);

    businessNumber.setError(businessError);
    password.setError(passwordError);

    if (businessError || passwordError) return;

    try {
      setLoading(true);
      const data = await loginUser(businessNumber.value, password.value);
      saveTokens(data);
      router.push('/blogs');
    } catch (err: any) {
      setErrorMessage(err.message || '로그인 실패');
    } finally {
      setLoading(false);
    }
  };

  const breadcrumbItems = [{ label: '홈', href: '/' }, { label: '로그인' }];

  return (
    <article className='h-full'>
      <Breadcrumb items={breadcrumbItems} />

      <div className='mx-auto mt-header max-w-[480px] h-full max-md:container'>
        <div className='pt-[80px] pb-10 relative mx-auto max-w-[520px] md:px-7 space-y-8'>
          <header>
            <h3 className='typography-title-3 md:typography-title-2 font-medium'>
              로그인
            </h3>
          </header>

          <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
            <Input
              id='businessNumber'
              label='사업자등록번호 (ID)'
              value={businessNumber.value}
              onChange={businessNumber.onChange}
              onBlur={businessNumber.onBlur}
              error={businessNumber.error}
              placeholder='-제외 10자리 입력'
              maxLength={10}
            />

            <Input
              id='password'
              label='비밀번호'
              type='password'
              value={password.value}
              onChange={password.onChange}
              onBlur={password.onBlur}
              error={password.error}
              placeholder='비밀번호를 입력해주세요.'
              showPasswordToggle={true}
              showPassword={showPassword}
              onPasswordToggle={() => setShowPassword(!showPassword)}
              maxLength={15}
            />

            {errorMessage && (
              <p className='text-status-error'>{errorMessage}</p>
            )}

            <Button
              type='submit'
              variant='primary'
              size='lg'
              loading={loading}
              disabled={loading}
            >
              로그인
            </Button>

            <Link href='/sign-up'>
              <Button variant='outline' size='lg' className='w-full'>
                회원가입
              </Button>
            </Link>
          </form>
        </div>
      </div>
    </article>
  );
}
