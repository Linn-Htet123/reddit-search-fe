import Register from '@/../public/assets/register-image.png';
import Image from 'next/image';
import Logo from '@/../public/assets/logo-white.png';
import { Stepper } from '../ui/stepper';
import Mask from '../ui/mask';
import { useGetOnBoardSteps } from '@/constants/onboard';
import BuildProfileOnBoard from './BuildProfileOnBoard';

export default function OnBoardingForm() {
   const ONBOARD_STEPS = useGetOnBoardSteps();
   return (
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] max-h-[90dvh] h-[90dvh]">
         <Mask background={Register}>
            <div className="absolute top-4 left-5">
               <Image src={Logo} width={200} height={200} loading="lazy" alt="Logo" />
            </div>
            <div className="absolute inset-0 flex justify-center items-center">
               <div className="px-15 pt-22">
                  <Stepper currentStep={1} steps={ONBOARD_STEPS} />
               </div>
            </div>
         </Mask>
         <div className="lg:px-10 xl:px-17 md:px-7 px-5 py-8 md:py-5 lg:py-10 overflow-y-auto h-full">
            <BuildProfileOnBoard />
         </div>
      </div>
   );
}
