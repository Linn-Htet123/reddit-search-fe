import { GENDER } from '@/constants/gender';
import { ONBOARD_STEPS } from '@/constants/onboard';
import { PersonalOnBoardType } from '@/validations/onboard/person-info';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface OnBoardState {
   currentStep: number;
   totalSteps: number;
   setCurrentStep: (step: number) => void;
   nextStep: () => void;
   backStep: () => void;
   resetStep: () => void;
   personalInformation: PersonalOnBoardType | null;
   focusAreas: string[];
   onBoardAvatarId: string | number;
   setPersonalInformation: (info: OnBoardState['personalInformation']) => void;
   setFocusAreas: (areas: OnBoardState['focusAreas']) => void;
   setOnBoardAvatarId: (id: OnBoardState['onBoardAvatarId']) => void;
}

export const useOnBoardStore = create<OnBoardState>()(
   persist(
      (set, get) => ({
         currentStep: 0,
         totalSteps: ONBOARD_STEPS.length,
         personalInformation: {
            gender: GENDER.MALE,
            age: 20,
            education: '',
         },
         focusAreas: [],
         onBoardAvatarId: '',
         setCurrentStep: (step: number) => {
            const totalSteps = get().totalSteps;
            if (step >= 0 && step < totalSteps) {
               set({ currentStep: step });
            }
         },
         nextStep: () => {
            const { currentStep, totalSteps } = get();
            if (currentStep < totalSteps - 1) {
               set({ currentStep: currentStep + 1 });
            }
         },
         backStep: () => {
            const { currentStep } = get();
            if (currentStep > 0) {
               set({ currentStep: currentStep - 1 });
            }
         },
         resetStep: () => set({ currentStep: 0, personalInformation: null, focusAreas: [], onBoardAvatarId: '' }),
         setPersonalInformation: (info: OnBoardState['personalInformation']) => set({ personalInformation: info }),
         setFocusAreas: (areas: OnBoardState['focusAreas']) => set({ focusAreas: areas }),
         setOnBoardAvatarId: (id: OnBoardState['onBoardAvatarId']) => set({ onBoardAvatarId: id }),
      }),
      {
         name: 'onboard-storage',
         storage: createJSONStorage(() => sessionStorage),
      }
   )
);
