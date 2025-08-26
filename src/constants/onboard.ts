import { StepperStep } from '@/components/ui/stepper';
import { User, Target, UserCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';

export const ONBOARD_STEPS: StepperStep[] = [
   {
      id: 'personal-info',
      title: 'personal-info-step-title',
      description: 'personal-info-step-description',
      icon: User,
   },
   {
      id: 'focus-area',
      title: 'focus-area-step-title',
      description: 'focus-area-step-description',
      icon: Target,
   },
   {
      id: 'build-profile',
      title: 'build-profile-step-title',
      description: 'build-profile-step-description',
      icon: UserCheck,
   },
] as const;

export const useGetOnBoardSteps = (): StepperStep[] => {
   const t = useTranslations();
   return ONBOARD_STEPS.map((s) => ({
      ...s,
      title: t(s.title),
      description: t(s.description),
   }));
};
