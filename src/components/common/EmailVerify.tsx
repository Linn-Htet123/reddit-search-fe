'use client';

import { Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Form } from '../ui/form';
import OTPInputField from './OTPInputField';
import { useEmailVerify } from '@/hooks/auth/useEmailVerify';
import { useEffect, useState } from 'react';

export default function EmailVerfiy() {
   const { emailVerifyForm: form, onEmailVerifySubmit: onSubmit } = useEmailVerify();

   const [countdown, setCountdown] = useState(60);

   useEffect(() => {
      if (countdown <= 0) return;

      const timer = setInterval(() => {
         setCountdown((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
   }, [countdown]);

   const handleResend = () => {
      // Restart countdown
      setCountdown(60);
   };

   return (
      <div className="flex flex-col justify-center items-center gap-5 py-10 sm:py-20 px-5 md:px-30">
         <Mail className="bg-primary sm:w-16 sm:h-16 w-13 h-13 p-4 rounded-full text-white" />
         <h1 className="sm:text-xl text-base md:text-lg">Please verify your email</h1>
         <div className="text-sm sm:text-base">
            <h1 className="mb-3 text-center">
               You&apos;re almost there! We sent an email to <span className="font-bold">client@gmail.com</span>
            </h1>
            <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col items-center">
                  <OTPInputField control={form.control} name="pin" className="flex flex-col items-center" />
                  <Button>Verify</Button>
               </form>
            </Form>
         </div>
         <h1 className="text-sm sm:text-base">
            Still cannot find the email?{' '}
            <span>
               {countdown > 0 ? (
                  <span className="text-gray-400 cursor-not-allowed">Resend ({countdown}s)</span>
               ) : (
                  <button onClick={handleResend} className="text-primary cursor-pointer">
                     Resend
                  </button>
               )}
            </span>
         </h1>
      </div>
   );
}
