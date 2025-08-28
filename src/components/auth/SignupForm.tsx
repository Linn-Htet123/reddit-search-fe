import Register from '@/../public/assets/register-image.png';
import Image from 'next/image';
import Logo from '@/../public/assets/logo-white.png';
import { BookOpen, GraduationCap } from 'lucide-react';
import LearnerSignupForm from '../common/learner/LearnerSignupForm';
import EducatorSignupForm from '../common/educator/EducatorSignupForm';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ROLES, RoleType } from '@/constants';
import ButtonGroupField from '../common/form/ButtonGroupField';
import Mask from '../ui/mask';
import { useEducatorSignup } from '@/hooks/auth/useEducatorSignup';
import { CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { useLearnerSignup } from '@/hooks/auth/useLearnerSignup';
import { toast } from 'sonner';
import { useDialogStore } from '@/stores';

export default function SignupForm() {
   const t = useTranslations();
   const [role, setRole] = useState<RoleType>(ROLES.LEARNER);
   const { switchDialog } = useDialogStore();
   const { googleEducatorLogin } = useEducatorSignup();
   const { googleLearnerSignup } = useLearnerSignup();

   const handleGoogleSuccess = (response: CredentialResponse) => {
      if (role === ROLES.LEARNER) {
         googleLearnerSignup(response);
      } else {
         googleEducatorLogin(response);
      }
   };

   const handleClickLogin = () => {
      switchDialog('signin');
   };

   return (
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] max-h-[90vh] h-full">
         <Mask background={Register}>
            <div className="absolute top-4 left-5">
               <Image src={Logo} width={200} height={200} loading="lazy" alt="Logo" />
            </div>
            <div className="absolute bottom-10 right-5 space-y-2 text-right">
               <h1 className="font-bold text-white text-4xl leading-tight italic">
                  {t('ask')}
                  <br /> {t('learn')} <br />& {t('grow')}
               </h1>
               <p className="text-white">Join us to explore a world of learning and opportunities.</p>
            </div>
         </Mask>
         <div className="lg:px-10 xl:px-22 md:px-7 px-5 py-8 md:py-5 lg:py-10 overflow-y-auto h-full">
            <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('signup')}</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t('signup-description')}</p>
            <div>
               <ButtonGroupField
                  options={[
                     {
                        value: ROLES.LEARNER,
                        label: t('learner'),
                        icon: <GraduationCap />,
                     },
                     {
                        value: ROLES.EDUCATOR,
                        label: t('educator'),
                        icon: <BookOpen />,
                     },
                  ]}
                  value={role}
                  onChange={(value) => setRole(value as RoleType)}
               >
                  {role === ROLES.LEARNER ? <LearnerSignupForm /> : <EducatorSignupForm />}
               </ButtonGroupField>
               <p className="text-base text-gray-600 text-center mb-2">or</p>
               <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => toast.error('Failed to login with Google')}
                  text='continue_with'
               />
               <p className="text-sm text-gray-500 mt-3">
                  {t('already-signup')}
                  <a onClick={handleClickLogin} className="text-blue-600 hover:underline cursor-pointer">
                     {t('logIn')}
                  </a>
               </p>
            </div>
         </div>
      </div>
   );
}
