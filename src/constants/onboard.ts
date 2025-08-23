import { StepperStep } from '@/components/ui/stepper';
import { User, Target, UserCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';

export const useGetOnBoardSteps = (): StepperStep[] => {
   const t = useTranslations();
   return [
      {
         id: 'personal-info',
         title: t('personal-info-step-title'),
         description: t('personal-info-step-description'),
         icon: User,
      },
      {
         id: 'focus-area',
         title: t('focus-area-step-title'),
         description: t('focus-area-step-description'),
         icon: Target,
      },
      {
         id: 'build-profile',
         title: t('build-profile-step-title'),
         description: t('build-profile-step-description'),
         icon: UserCheck,
      },
   ] as const;
};
