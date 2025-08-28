import Image from 'next/image';
import Register from '@/../public/assets/register-image.png';
import Logo from '@/../public/assets/logo-white.png';
import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import { Form } from '../ui/form';
import { useSignIn } from '@/hooks/auth/useSignIn';
import InputField from '../common/form/InputField';
import { CheckboxField } from '../common/form/CheckboxField';
import Link from 'next/link';
import Mask from '../ui/mask';
import { Spinner } from '../ui/shadcn-io/spinner';
import { CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { toast } from 'sonner';
import { useDialogStore } from '@/stores/zustand/dialog.store';

export default function SignInForm() {
   const t = useTranslations();
   const handleGoogleSuccess = (response: CredentialResponse) => {
      googleSignIn(response);
   };
   const { switchDialog } = useDialogStore();
   const { signInForm: form, onSignInSubmit: onSubmit, isLoginLoading, googleSignIn } = useSignIn();
   const handleOnClickSignup = () => {
      switchDialog('signup');
   };

   return (
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] max-h-[90vh] h-full">
         <Mask background={Register}>
            <div className="absolute top-10 left-5">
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
         <div className="lg:px-10 xl:px-17 md:px-7 px-5 py-8 md:py-10 overflow-y-auto h-full flex flex-col justify-center">
            <h1 className="text-2xl text-center md:text-left font-bold mb-3">{t('logIn')}</h1>
            <p className="text-gray-600 mb-5 lg:mb-7 text-sm text-center md:text-left">{t('signin-description')}</p>
            <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 ">
                  <InputField control={form.control} name="email" label={t('Email')} placeholder={t('enter-email')} />
                  <InputField
                     control={form.control}
                     name="password"
                     label={t('Password')}
                     placeholder={t('enter-password')}
                     type="password"
                  />
                  <div className="flex flex-row justify-between items-center gap-2">
                     <CheckboxField control={form.control} name="rememberMe" label={t('remember-me')} />
                     <Link href="forgot-password" className="text-primary text-sm">
                        {t('forgot-password')}?
                     </Link>
                  </div>
                  <Button type="submit" className="w-full mb-2" disabled={isLoginLoading}>
                     {isLoginLoading ? <Spinner /> : t('logIn')}
                  </Button>
               </form>
            </Form>
            <p className="text-base text-gray-600 text-center mb-2">or</p>
            <GoogleLogin
               onSuccess={handleGoogleSuccess}
               onError={() => toast.error('Failed to login with Google')}
               text="continue_with"
            />
            <p className="text-sm text-gray-600 mt-4">
               {t('not-have-acc')}{' '}
               <a onClick={handleOnClickSignup} className="text-primary font-semibold cursor-pointer">
                  {t('signup')}
               </a>
            </p>
         </div>
      </div>
   );
}
