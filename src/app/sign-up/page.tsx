'use client';

import { useState } from 'react';
import AgreementStep from '@/components/sign-up/AgreementStep';
import BusinessInfoStep from '@/components/sign-up/BusinessInfoStep';

export default function SignUpForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [agreements, setAgreements] = useState({
    terms: false,
    personalInfo: false,
    provision: false,
    inquiry: false,
    marketing: false,
  });

  const handleNextStep = () => setCurrentStep((prev) => prev + 1);

  return currentStep === 1 ? (
    <AgreementStep
      agreements={agreements}
      setAgreements={setAgreements}
      onNext={handleNextStep}
    />
  ) : (
    <BusinessInfoStep />
  );
}
