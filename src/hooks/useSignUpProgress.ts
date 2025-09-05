import { useEffect, useState } from 'react';

type StepBool = boolean;

export function useSignUpProgress(steps: StepBool[]) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const base = 15;
    const completedSteps = steps.filter(Boolean).length;
    const perStep = steps.length ? (100 - base) / steps.length : 0;
    setProgress(Math.round(base + completedSteps * perStep));
  }, [steps]);

  const isFormValid = progress === 100;
  return { progress, isFormValid };
}
