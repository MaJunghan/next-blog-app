'use client';

import { useState, ChangeEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  verifyBusinessNumber,
  BusinessNumberVerificationResponse,
  registerUser,
} from '@/lib/api';
import { Toast } from '@/component/toast';

function useInput(initialValue: string, validate?: (value: string) => string) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState('');
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue(val);
    if (validate) setError(val ? validate(val) : '');
  };
  const onBlur = () => {
    if (validate) setError(validate(value));
  };
  return { value, setValue, error, setError, onChange, onBlur };
}

// 검증 함수
const validatePassword = (pwd: string) => {
  if (pwd.length < 8 || pwd.length > 15)
    return '8~15자리 영문, 숫자, 특수문자로 입력해주세요';
  if (
    !/[a-zA-Z]/.test(pwd) ||
    !/\d/.test(pwd) ||
    !/[!@#$%^&*(),.?":{}|<>]/.test(pwd)
  )
    return '8~15자리 영문, 숫자, 특수문자로 입력해주세요';
  return '';
};

const validateBirthDate = (date: string) => {
  if (date.length !== 8) return '생년월일이 올바르지 않거나 미래 날짜입니다.';
  const year = parseInt(date.slice(0, 4));
  const month = parseInt(date.slice(4, 6));
  const day = parseInt(date.slice(6, 8));
  const today = new Date();
  if (year < 1900 || year > today.getFullYear())
    return '생년월일이 올바르지 않거나 미래 날짜입니다.';
  if (month < 1 || month > 12)
    return '생년월일이 올바르지 않거나 미래 날짜입니다.';
  if (day < 1 || day > 31) return '생년월일이 올바르지 않거나 미래 날짜입니다.';
  if (year === today.getFullYear() && month > today.getMonth() + 1)
    return '생년월일이 올바르지 않거나 미래 날짜입니다.';
  return '';
};

const validatePhone = (phone: string) =>
  /^010\d{8}$/.test(phone) ? '' : '01012345678 형식으로 입력';
const validateEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? ''
    : '이메일 형식이 올바르지 않습니다.';

export default function BusinessInfoStep() {
  const router = useRouter();
  const businessNumber = useInput('', (val) =>
    val.length === 10 ? '' : '사업자등록번호 10자리를 입력해주세요.'
  );
  const password = useInput('', validatePassword);
  const passwordConfirm = useInput('', validatePassword);
  const [passwordMatchError, setPasswordMatchError] = useState('');
  const representativeName = useInput('');
  const birthDate = useInput('', validateBirthDate);
  const phone = useInput('', validatePhone);
  const email = useInput('', validateEmail);

  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState({
    isVisible: false,
    message: '',
    type: 'success' as 'success' | 'error',
  });
  const [focusedField, setFocusedField] = useState<
    'business' | 'button' | null
  >(null);

  const [showModal, setShowModal] = useState(false);

  const showToast = (message: string, type: 'success' | 'error') =>
    setToast({ isVisible: true, message, type });

  const handleVerify = async () => {
    if (businessNumber.value.length !== 10) {
      businessNumber.setError('사업자등록번호 10자리를 입력해주세요.');
      return;
    }
    setIsLoading(true);
    try {
      const data: BusinessNumberVerificationResponse =
        await verifyBusinessNumber(businessNumber.value);
      setIsVerified(true);
      businessNumber.setError('');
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
  };

  const formatPhoneNumber = (val: string) => {
    if (val.length === 11)
      return val.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    if (val.length === 10)
      return val.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    return val;
  };

  const handleRegister = async (e: React.FormEvent) => {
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
      const msg = err instanceof Error ? err.message : '회원가입 중 오류 발생';
      showToast(msg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (
      !password.error &&
      !passwordConfirm.error &&
      password.value &&
      passwordConfirm.value
    ) {
      setPasswordMatchError(
        password.value !== passwordConfirm.value
          ? '비밀번호가 일치하지 않습니다.'
          : ''
      );
    } else setPasswordMatchError('');
  }, [
    password.value,
    passwordConfirm.value,
    password.error,
    passwordConfirm.error,
  ]);

  useEffect(() => {
    const steps = [
      isVerified,
      password.value && !password.error,
      passwordConfirm.value && !passwordConfirm.error,
      !passwordMatchError && password.value && passwordConfirm.value,
      representativeName.value,
      birthDate.value && !birthDate.error,
      phone.value && !phone.error,
      email.value && !email.error,
    ];
    const completedSteps = steps.filter(Boolean).length;
    const base = 15;
    const perStep = (100 - base) / steps.length;
    setProgress(Math.round(base + completedSteps * perStep));
  }, [
    isVerified,
    password.value,
    password.error,
    passwordConfirm.value,
    passwordConfirm.error,
    passwordMatchError,
    representativeName.value,
    birthDate.value,
    birthDate.error,
    phone.value,
    phone.error,
    email.value,
    email.error,
  ]);

  const isFormValid = progress === 100;

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showModal]);

  return (
    <article className='pt-[80px] max-md:container pb-10 relative mx-auto max-w-[520px] md:px-7 space-y-8'>
      <header>
        <h1 className='text-center typography-title-2 md:typography-title-1 lg:typography-display-2'>
          지금 회원가입하면 <br />
          <span className='font-bold'>수수료 지원금 3만원 지급!</span>
        </h1>
      </header>

      {/* ProgressBar */}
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

      {/* Form */}
      <section>
        <form className='flex flex-col gap-6 mt-8'>
          {/* 사업자등록번호 */}
          <div className='space-y-0'>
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
                disabled={
                  businessNumber.value.length !== 10 || isLoading || isVerified
                }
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
          {passwordMatchError && (
            <p className='text-caption-1 font-medium text-status-error'>
              {passwordMatchError}
            </p>
          )}

          {/* 인증 후 나머지 */}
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
                    if (phone.error) phone.setError(validatePhone(onlyNumbers));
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
            disabled={!isFormValid}
            onClick={handleRegister}
          >
            가입하기
          </button>
        </form>
      </section>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast((prev) => ({ ...prev, isVisible: false }))}
      />

      {/* 성공 모달 */}
      {showModal && (
        <>
          {/* 배경 스크롤 막기 */}
          <div className='fixed inset-0 z-40 bg-black/50 m-0' />

          {/* 모달 */}
          <div
            role='alertdialog'
            aria-labelledby='radix-_ra'
            aria-describedby='radix-_rb'
            className='fixed inset-0 z-50 flex items-center justify-center'
            tabIndex={-1}
          >
            {/* 배경 */}
            <div className='absolute inset-0 bg-black/50' />

            {/* 모달 */}
            <div className='relative z-10 w-full max-w-[400px] bg-white rounded-2xl p-5 overflow-y-auto max-h-[90vh]'>
              <h2 id='radix-_ra' className='text-title-3 font-bold text-center'>
                올라 가입을 환영합니다 🎉
              </h2>
              <p
                id='radix-_rb'
                className='text-body-2 text-label-700 text-center mt-2'
              >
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
