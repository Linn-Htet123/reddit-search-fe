'use client';

import { Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Form } from '../ui/form';
import OTPInputField from './OTPInputField';
import { useEmailVerify } from '@/hooks/auth/useConfirmEmail';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSentVerifyEmail } from '@/services/auth/authServices';
import { toast } from 'sonner';
import useUserStore from '@/stores/zustand/user.store';

export default function EmailVerfiy() {
   const { emailVerifyForm: form, onEmailVerifySubmit: onSubmit } = useEmailVerify();
   const { mutateAsync: sentVerifyEmail } = useSentVerifyEmail();
   const { user } = useUserStore();

   const t = useTranslations();
   const [countdown, setCountdown] = useState(60);

   useEffect(() => {
      if (countdown <= 0) return;

      const timer = setInterval(() => {
         setCountdown((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
   }, [countdown]);

   const handleResend = async () => {
      try {
         await sentVerifyEmail(null).then(() => {
            toast.success('OTP code has been re-sent.');
            form.reset();
         });
      } catch (err) {
         console.error(err);
         toast.error('Something went wrong while re-sending OTP code.');
      }
   };

   return (
      <div className="flex flex-col justify-center items-center gap-5 py-10 sm:py-20 px-5 md:px-30">
         <Mail className="bg-primary sm:w-16 sm:h-16 w-13 h-13 p-4 rounded-full text-white" />
         <h1 className="sm:text-xl text-base md:text-lg">{t('verify-email')}</h1>
         <div className="text-sm sm:text-base">
            <h1 className="mb-3 text-center">
               {t('almost-there')} <span className="font-bold">{user?.email}</span>
            </h1>
            <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col items-center">
                  <OTPInputField control={form.control} name="otp" className="flex flex-col items-center" />
                  <Button type="submit">{t('verify')}</Button>
               </form>
            </Form>
         </div>
         <h1 className="text-sm sm:text-base">
            {t("can't-find-email")} {''}
            <span>
               {countdown > 0 ? (
                  <span className="text-gray-400 cursor-not-allowed">
                     {t('resend')} ({countdown}s)
                  </span>
               ) : (
                  <button onClick={handleResend} className="text-primary cursor-pointer">
                     {t('resend')}
                  </button>
               )}
            </span>
         </h1>
      </div>
   );
}
