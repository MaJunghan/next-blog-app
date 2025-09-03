'use client';

interface AgreementStepProps {
  agreements: {
    terms: boolean;
    personalInfo: boolean;
    provision: boolean;
    inquiry: boolean;
    marketing: boolean;
  };
  setAgreements: React.Dispatch<
    React.SetStateAction<{
      terms: boolean;
      personalInfo: boolean;
      provision: boolean;
      inquiry: boolean;
      marketing: boolean;
    }>
  >;
  onNext: () => void;
}

export default function AgreementStep({
  agreements,
  setAgreements,
  onNext,
}: AgreementStepProps) {
  const requiredKeys: (keyof typeof agreements)[] = [
    'terms',
    'personalInfo',
    'provision',
    'inquiry',
  ];

  const allRequiredChecked = requiredKeys.every((k) => agreements[k]);

  const toggleAgreement = (key: keyof typeof agreements) => {
    setAgreements((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAll = () => {
    const newState = !allRequiredChecked || !agreements.marketing;
    setAgreements({
      terms: newState,
      personalInfo: newState,
      provision: newState,
      inquiry: newState,
      marketing: newState,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!allRequiredChecked) {
      // alert 대신 더 나은 UX 제공
      return;
    }

    onNext();
  };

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
              0%
            </span>
          </div>
          <div className='h-5 w-full overflow-hidden rounded-2xl bg-[var(--color-background-alternative)]'>
            <div
              className='h-full rounded-2xl bg-[var(--color-primary-500)] transition-all duration-500'
              style={{ transform: 'translateX(-100%)' }}
            />
          </div>
        </div>
      </section>

      {/* 약관동의 폼 */}
      <section>
        <form onSubmit={handleSubmit}>
          {/* 전체 동의 */}
          <div className='flex items-center gap-4'>
            <button
              type='button'
              role='checkbox'
              aria-checked={allRequiredChecked && agreements.marketing}
              data-state={
                allRequiredChecked && agreements.marketing
                  ? 'checked'
                  : 'unchecked'
              }
              className='peer data-[state=checked]:bg-[var(--color-component-default)] data-[state=checked]:text-[var(--color-background-dark)] size-8 shrink-0 overflow-hidden rounded-xs border border-[var(--color-component-dark)] disabled:cursor-not-allowed disabled:border-[var(--color-status-disable)] disabled:bg-[var(--color-background-default)] disabled:data-[state=checked]:text-[var(--color-status-disable)]'
              id='agreeAll'
              onClick={toggleAll}
            >
              {allRequiredChecked && agreements.marketing && (
                <span
                  data-state='checked'
                  className='flex items-center justify-center text-current'
                  style={{ pointerEvents: 'none' }}
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='24'
                    height='24'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    className='lucide lucide-check absolute size-[16px]'
                    aria-hidden='true'
                  >
                    <path d='M20 6 9 17l-5-5'></path>
                  </svg>
                </span>
              )}
            </button>
            <label
              htmlFor='agreeAll'
              className='typography-body-1 font-medium sm:typography-title-4 cursor-pointer'
            >
              전체 동의
            </label>
          </div>

          <div className='shrink-0 h-px w-full bg-[var(--color-line-400)] my-7'></div>

          <div className='flex flex-col gap-7'>
            {/* 약관 항목들 */}
            {[
              {
                key: 'terms',
                label: '서비스 이용약관 동의 (필수)',
                href: 'https://intro.allra.co.kr/policy/terms',
              },
              {
                key: 'personalInfo',
                label: '개인(신용)정보 수집 및 이용동의 (필수)',
                href: 'https://intro.allra.co.kr/policy/privacy',
              },
              {
                key: 'provision',
                label: '개인(신용)정보 제공 및 위탁동의 (필수)',
                href: 'https://intro.allra.co.kr/policy/manage',
              },
              {
                key: 'inquiry',
                label: '개인(신용)정보 조회 동의 (필수)',
                href: 'https://intro.allra.co.kr/policy/inquiry',
              },
              {
                key: 'marketing',
                label: '마케팅 활용 및 광고성 정보 수신동의',
                href: null,
              },
            ].map(({ key, label, href }) => (
              <div key={key}>
                <div className='flex items-center justify-between space-y-0'>
                  <div className='flex items-center gap-4'>
                    <button
                      type='button'
                      role='checkbox'
                      aria-checked={agreements[key as keyof typeof agreements]}
                      data-state={
                        agreements[key as keyof typeof agreements]
                          ? 'checked'
                          : 'unchecked'
                      }
                      className='peer data-[state=checked]:bg-[var(--color-component-default)] data-[state=checked]:text-[var(--color-background-dark)] size-8 shrink-0 overflow-hidden rounded-xs border border-[var(--color-component-dark)] disabled:cursor-not-allowed disabled:border-[var(--color-status-disable)] disabled:bg-[var(--color-background-default)] disabled:data-[state=checked]:text-[var(--color-status-disable)]'
                      id={`${key}Agreement`}
                      onClick={() =>
                        toggleAgreement(key as keyof typeof agreements)
                      }
                    >
                      {agreements[key as keyof typeof agreements] && (
                        <span
                          data-state='checked'
                          className='flex items-center justify-center text-current'
                          style={{ pointerEvents: 'none' }}
                        >
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='24'
                            height='24'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            className='lucide lucide-check absolute size-[16px]'
                            aria-hidden='true'
                          >
                            <path d='M20 6 9 17l-5-5'></path>
                          </svg>
                        </span>
                      )}
                    </button>
                    <label
                      htmlFor={`${key}Agreement`}
                      className='flex cursor-pointer items-baseline typography-body-2 text-[var(--color-label-700)] md:typography-body-1'
                    >
                      {label}
                    </label>
                  </div>
                  {href && (
                    <a
                      target='_blank'
                      href={href}
                      className='text-label-500 hover:text-label-700 transition-colors'
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='24'
                        height='24'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        className='lucide lucide-chevron-right'
                        aria-hidden='true'
                      >
                        <path d='m9 18 6-6-6-6'></path>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 다음 버튼 */}
          <div className='mt-10'>
            <button
              className={`inline-flex items-center justify-center whitespace-nowrap cursor-pointer disabled:cursor-not-allowed bg-[var(--color-primary-500)] text-[var(--color-label-100)] hover:bg-[var(--color-secondary-400)] active:bg-[var(--color-secondary-600)] disabled:bg-[var(--color-status-disable)] disabled:text-[var(--color-label-100)] h-[48px] md:h-[56px] gap-4 rounded-lg md:rounded-xl px-6 typography-title-4 font-semibold w-full transition-colors`}
              disabled={!allRequiredChecked}
              type='submit'
            >
              다음
            </button>
          </div>
        </form>
      </section>
    </article>
  );
}
