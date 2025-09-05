'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { verifyBusinessNumber, registerUser } from '@/lib/api';
import { validations } from '@/lib/validations';
import { useInput } from '@/hooks/useInput';
import { useSignUpProgress } from '@/hooks/useSignUpProgress';
import { useToast } from '@/hooks/useToast';
import ProgressBar from '@/components/sign-up/ProgressBar';
import { formatPhoneNumber } from '@/utils/phone';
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

  // 상태
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [focusedField, setFocusedField] = useState<
    'business' | 'button' | null
  >(null);
  const [showModal, setShowModal] = useState(false);

  // 토스트
  const { toast, showToast, hideToast } = useToast();

  // 진행률/완료여부
  const { progress, isFormValid } = useSignUpProgress([
    isVerified,
    password.isValid(),
    passwordConfirm.isValid(),
    representativeName.isValid(),
    birthDate.isValid(),
    phone.isValid(),
    email.isValid(),
  ]);

  // 모달 스크롤 제어
  useEffect(() => {
    document.body.style.overflow = showModal ? 'hidden' : 'auto';
  }, [showModal]);

  // 비밀번호 일치 검증 (실시간)
  useEffect(() => {
    const pwd = password.value;
    const conf = passwordConfirm.value;

    // 둘 다 비어있으면 에러 표시 안 함
    if (!pwd && !conf) {
      passwordConfirm.setError('');
      return;
    }

    // 각 필드 규칙 에러 계산
    const pwdErr = validations.password(pwd);
    const confErr = validations.password(conf);

    // 규칙 미통과가 있으면 확인 필드의 규칙 에러를 우선 표시
    if (pwdErr || confErr) {
      passwordConfirm.setError(conf ? confErr : '');
      return;
    }

    // 두 필드 모두 규칙 통과 → 불일치만 검사
    if (pwd !== conf) {
      passwordConfirm.setError('비밀번호가 일치하지 않습니다.');
      return;
    }

    passwordConfirm.setError('');
  }, [password.value, passwordConfirm.value, passwordConfirm.setError]);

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

  return (
    <article className='pt-[80px] max-md:container pb-10 relative mx-auto max-w-[520px] md:px-7 space-y-8'>
      <header>
        <h1 className='text-center typography-title-2 md:typography-title-1 lg:typography-display-2'>
          지금 회원가입하면 <br />
          <span className='font-bold'>수수료 지원금 3만원 지급!</span>
        </h1>
      </header>

      <ProgressBar progress={progress} />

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
                  className={`flex-1 rounded-md border px-6 py-[12.5px] text-body-3 placeholder:text-gray-400 focus:ring-1 h-[48px] ${
                    focusedField === 'business'
                      ? 'border-black'
                      : businessNumber.error
                      ? 'border-status-error'
                      : 'border-line-200'
                  }`}
                  placeholder='-제외 10자리 입력'
                  value={businessNumber.value}
                  onChange={(e) => {
                    const onlyNumbers = e.target.value.replace(/\D/g, '');
                    businessNumber.setValue(onlyNumbers);
                  }}
                  onBlur={() => {
                    businessNumber.onBlur();
                    setFocusedField(null);
                  }}
                  onFocus={() => setFocusedField('business')}
                  inputMode='numeric'
                  pattern='[0-9]*'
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
                  maxLength={15}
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

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />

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
