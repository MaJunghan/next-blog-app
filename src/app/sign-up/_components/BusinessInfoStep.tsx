'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { verifyBusinessNumber, registerUser } from '@/lib/api';
import { validations } from '@/lib/validations';
import { useInput } from '@/hooks/useInput';
import { Toast } from '@/components/common/toast';
import { BusinessNumberVerificationResponse } from '@/types';

export default function BusinessInfoStep() {
  const router = useRouter();

  // 입력 필드들
  const businessNumber = useInput('', validations.businessNumber);
  const password = useInput('', validations.password);
  const passwordConfirm = useInput('', (val) =>
    validations.passwordConfirm(password.value, val)
  );
  const representativeName = useInput('');
  const birthDate = useInput('', validations.birthDate);
  const phone = useInput('', validations.phone);
  const email = useInput('', validations.email);

  // 상태 관리
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [progress, setProgress] = useState(0);
  const [focusedField, setFocusedField] = useState<
    'business' | 'button' | null
  >(null);
  const [showModal, setShowModal] = useState(false);

  // 토스트 상태
  const [toast, setToast] = useState({
    isVisible: false,
    message: '',
    type: 'success' as 'success' | 'error',
  });

  // 토스트 표시 함수
  const showToast = useCallback(
    (message: string, type: 'success' | 'error') => {
      setToast({ isVisible: true, message, type });
    },
    []
  );

  // 사업자번호 인증
  const handleVerify = useCallback(async () => {
    if (!businessNumber.isValid()) {
      businessNumber.setError('사업자등록번호를 올바르게 입력해주세요.');
      return;
    }

    setIsLoading(true);
    try {
      const data: BusinessNumberVerificationResponse =
        await verifyBusinessNumber(businessNumber.value);
      setIsVerified(true);
      setCompanyName(data.company);
      representativeName.setValue(data.owner);
      showToast('사업자번호가 확인되었어요', 'success');
    } catch (err) {
      setIsVerified(false);
      const msg =
        err instanceof Error ? err.message : '서버 오류가 발생했습니다.';
      showToast(msg, 'error');
    } finally {
      setIsLoading(false);
    }
  }, [businessNumber, representativeName, showToast]);

  // 전화번호 포맷팅
  const formatPhoneNumber = useCallback((val: string) => {
    const clean = val.replace(/\D/g, '');
    if (clean.length === 11) {
      return clean.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    }
    if (clean.length === 10) {
      return clean.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    }
    return clean;
  }, []);

  // 진행률 계산
  useEffect(() => {
    const steps = [
      isVerified,
      password.isValid(),
      passwordConfirm.isValid(),
      representativeName.isValid(),
      birthDate.isValid(),
      phone.isValid(),
      email.isValid(),
    ];

    const completedSteps = steps.filter(Boolean).length;
    const base = 15;
    const perStep = (100 - base) / steps.length;
    setProgress(Math.round(base + completedSteps * perStep));
  }, [
    isVerified,
    password,
    passwordConfirm,
    representativeName,
    birthDate,
    phone,
    email,
  ]);

  // 폼 유효성 확인 - 여기로 이동
  const isFormValid = progress === 100;

  // 회원가입 처리
  const handleRegister = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!isFormValid) return;

      setIsLoading(true);
      try {
        const verifyData = await verifyBusinessNumber(businessNumber.value);

        const payload = {
          businessNumber: businessNumber.value,
          userName: representativeName.value,
          password: password.value,
          companyName: companyName,
          phone: phone.value,
          email: email.value,
          partnerId: 'string',
          birthDate: birthDate.value,
          isMarketingConsent: true,
          businessNumberVerifyToken: verifyData.businessNumberVerifyToken,
        };

        await registerUser(payload);
        setShowModal(true);
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : '회원가입 중 오류 발생';
        showToast(msg, 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [
      isFormValid,
      businessNumber.value,
      representativeName.value,
      password.value,
      companyName,
      phone.value,
      email.value,
      birthDate.value,
      showToast,
    ]
  );

  // 모달 스크롤 제어
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showModal]);

  // 비밀번호 일치 검증 (실시간)
  useEffect(() => {
    if (password.value && passwordConfirm.value) {
      const error = validations.passwordConfirm(
        password.value,
        passwordConfirm.value
      );
      passwordConfirm.setError(error);
    }
  }, [password.value, passwordConfirm.value, passwordConfirm.setError]);

  return (
    <article className='pt-[80px] max-md:container pb-10 relative mx-auto max-w-[520px] md:px-7 space-y-8'>
      {/* 헤더 */}
      <header>
        <h1 className='text-center typography-title-2 md:typography-title-1 lg:typography-display-2'>
          지금 회원가입하면 <br />
          <span className='font-bold'>수수료 지원금 3만원 지급!</span>
        </h1>
      </header>

      {/* 진행률 표시 */}
      <section>
        <div className='relative space-y-0 sm:space-y-2'>
          <div className='flex items-center justify-between'>
            <span className='text-[var(--color-primary-500)] relative z-10 typography-body-3 font-normal md:typography-body-2'>
              최대 1,250만원까지 무료 선정산이 가능해요.
            </span>
            <span className='text-[var(--color-primary-500)] typography-body-3 font-medium md:typography-body-2 md:font-semibold'>
              {progress}%
            </span>
          </div>
          <div className='h-5 w-full overflow-hidden rounded-2xl bg-[var(--color-background-alternative)]'>
            <div
              className='h-full rounded-2xl bg-[var(--color-primary-500)] transition-all duration-1000 ease-out'
              style={{
                transform: `translateX(-${100 - progress}%)`,
                width: '100%',
              }}
            />
          </div>
        </div>
      </section>

      {/* 폼 */}
      <section>
        <form className='flex flex-col gap-6 mt-8' onSubmit={handleRegister}>
          {/* 사업자등록번호 */}
          <div className='space-y-3'>
            <label className='text-body-3 font-medium text-label-700'>
              사업자등록번호 (ID)
            </label>
            <div className='flex items-stretch gap-4'>
              {!isVerified ? (
                <input
                  className={`flex w-full rounded-md border px-6 py-[12.5px] text-body-3 placeholder:text-gray-400 focus:ring-1 h-[48px] ${
                    focusedField === 'business'
                      ? 'border-black'
                      : businessNumber.error
                      ? 'border-status-error'
                      : 'border-line-200'
                  }`}
                  placeholder='-제외 10자리 입력'
                  value={businessNumber.value}
                  onChange={businessNumber.onChange}
                  onBlur={() => {
                    businessNumber.onBlur();
                    setFocusedField(null);
                  }}
                  onFocus={() => setFocusedField('business')}
                  maxLength={10}
                />
              ) : (
                <input
                  className='w-full rounded-md border border-line-200 px-6 py-[12.5px] bg-background-alternative'
                  value={`${businessNumber.value.slice(
                    0,
                    3
                  )}-${businessNumber.value.slice(
                    3,
                    5
                  )}-${businessNumber.value.slice(5)}`}
                  readOnly
                />
              )}
              <button
                type='button'
                className={`inline-flex items-center justify-center gap-3 rounded-md border px-6 text-body-2 font-semibold h-[48px] ${
                  focusedField === 'button' ? 'border-black' : ''
                }`}
                onClick={handleVerify}
                disabled={!businessNumber.isValid() || isLoading || isVerified}
                onFocus={() => setFocusedField('button')}
                onBlur={() => setFocusedField(null)}
              >
                {isLoading
                  ? '검증중...'
                  : isVerified
                  ? '인증 성공'
                  : '인증하기'}
              </button>
            </div>
            {businessNumber.error && (
              <p className='text-caption-1 font-medium text-status-error mt-3'>
                {businessNumber.error}
              </p>
            )}
          </div>

          {/* 비밀번호 & 재입력 */}
          {[
            {
              label: '비밀번호',
              input: password,
              show: showPassword,
              setShow: setShowPassword,
              placeholder: '8~15자리/영문, 숫자, 특수문자 조합 입력',
            },
            {
              label: '비밀번호 재입력',
              input: passwordConfirm,
              show: showPasswordConfirm,
              setShow: setShowPasswordConfirm,
              placeholder: '8~15자리/영문, 숫자, 특수문자 조합 재입력',
            },
          ].map((item, idx) => (
            <div className='space-y-3' key={idx}>
              <label className='text-body-3 font-medium text-label-700'>
                {item.label}
              </label>
              <div className='relative w-full'>
                <input
                  type={item.show ? 'text' : 'password'}
                  placeholder={item.placeholder}
                  value={item.input.value}
                  onChange={item.input.onChange}
                  onBlur={item.input.onBlur}
                  className={`w-full rounded-md border px-6 py-[12.5px] h-[48px] placeholder:text-gray-400 ${
                    item.input.error
                      ? 'border-status-error text-black'
                      : 'border-line-200 text-black'
                  }`}
                />
                <div
                  className='absolute top-1/2 right-7 -translate-y-1/2 cursor-pointer'
                  onClick={() => item.setShow(!item.show)}
                >
                  {item.show ? (
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      fill='none'
                      stroke='#D1D5DB'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    >
                      <path d='M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a20.22 20.22 0 0 1 5.88-7.94M1 1l22 22' />
                    </svg>
                  ) : (
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      fill='none'
                      stroke='#D1D5DB'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    >
                      <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                      <circle cx='12' cy='12' r='3' />
                    </svg>
                  )}
                </div>
              </div>
              {item.input.error && (
                <p className='text-caption-1 font-medium text-status-error'>
                  {item.input.error}
                </p>
              )}
            </div>
          ))}

          {/* 인증 후 나머지 필드들 */}
          {isVerified && (
            <>
              <div className='space-y-3'>
                <label className='text-body-3 font-medium text-label-700'>
                  대표자명
                </label>
                <input
                  className='w-full rounded-md border px-6 py-[12.5px] h-[48px] bg-background-alternative border-line-200 placeholder:text-gray-400'
                  value={representativeName.value}
                  readOnly
                />
              </div>

              <div className='space-y-3'>
                <label className='text-body-3 font-medium text-label-700'>
                  생년월일
                </label>
                <input
                  className={`w-full rounded-md border px-6 py-[12.5px] h-[48px] placeholder:text-gray-400 ${
                    birthDate.error ? 'border-status-error' : 'border-line-200'
                  }`}
                  placeholder='YYYYMMDD'
                  value={birthDate.value}
                  onChange={birthDate.onChange}
                  onBlur={birthDate.onBlur}
                  maxLength={8}
                />
                {birthDate.error && (
                  <p className='text-caption-1 font-medium text-status-error'>
                    {birthDate.error}
                  </p>
                )}
              </div>

              <div className='space-y-3'>
                <label className='text-body-3 font-medium text-label-700'>
                  휴대폰 번호
                </label>
                <input
                  className={`w-full rounded-md border px-6 py-[12.5px] h-[48px] placeholder:text-gray-400 ${
                    phone.error ? 'border-status-error' : 'border-line-200'
                  }`}
                  placeholder='01012345678'
                  value={formatPhoneNumber(phone.value)}
                  onChange={(e) => {
                    const onlyNumbers = e.target.value.replace(/\D/g, '');
                    phone.setValue(onlyNumbers);
                  }}
                  onBlur={phone.onBlur}
                  maxLength={13}
                />
                {phone.error && (
                  <p className='text-caption-1 font-medium text-status-error'>
                    {phone.error}
                  </p>
                )}
              </div>

              <div className='space-y-3'>
                <label className='text-body-3 font-medium text-label-700'>
                  이메일
                </label>
                <input
                  className={`w-full rounded-md border px-6 py-[12.5px] h-[48px] placeholder:text-gray-400 ${
                    email.error ? 'border-status-error' : 'border-line-200'
                  }`}
                  placeholder='example@domain.com'
                  value={email.value}
                  onChange={email.onChange}
                  onBlur={email.onBlur}
                />
                {email.error && (
                  <p className='text-caption-1 font-medium text-status-error'>
                    {email.error}
                  </p>
                )}
              </div>
            </>
          )}

          {/* 가입하기 버튼 */}
          <button
            type='submit'
            className={`inline-flex items-center justify-center whitespace-nowrap cursor-pointer h-[48px] md:h-[56px] gap-4 rounded-lg md:rounded-xl px-6 text-title-4 font-semibold transition-colors ${
              isFormValid
                ? 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700'
                : 'bg-status-disable text-label-100 cursor-not-allowed'
            }`}
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? '가입 중...' : '가입하기'}
          </button>
        </form>
      </section>

      {/* 토스트 */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast((prev) => ({ ...prev, isVisible: false }))}
      />

      {/* 성공 모달 */}
      {showModal && (
        <>
          <div className='fixed inset-0 z-40 bg-black/50 m-0' />
          <div
            className='fixed inset-0 z-50 flex items-center justify-center'
            tabIndex={-1}
          >
            <div className='absolute inset-0 bg-black/50' />
            <div className='relative z-10 w-full max-w-[400px] bg-white rounded-2xl p-5 overflow-y-auto max-h-[90vh]'>
              <h2 className='text-title-3 font-bold text-center'>
                올라 가입을 환영합니다
              </h2>
              <p className='text-body-2 text-label-700 text-center mt-2'>
                이제 첫 정산을 신청해보세요! 정산금을
                <span className='text-primary'>30초만에 조회</span>하고,
                <span className='text-primary'>바로 신청</span>할 수 있어요.
              </p>
              <button
                className='mt-5 w-full h-[48px] bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 active:bg-primary-700 cursor-pointer'
                onClick={() => {
                  setShowModal(false);
                  router.push('/');
                }}
              >
                정산금 조회하기
              </button>
            </div>
          </div>
        </>
      )}
    </article>
  );
}
