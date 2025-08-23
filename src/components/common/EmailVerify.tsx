import Image from 'next/image';
import { Mail } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Form } from '../ui/form';
import OTPInputField from './OTPInputField';
import { useEmailVerify } from '@/hooks/auth/useEmailVerify';
import { logoStore } from '@/stores/logo.store';
import Bulb from "@/../public/icons/favicon-96x96.png"

export default function EmailVerfiy() {
   const { emailVerifyForm: form, onEmailVerifySubmit: onSubmit } = useEmailVerify();
   const logo = logoStore((state) => state.logo);

   return (
      <div className="flex flex-col justify-center items-center gap-5 py-10 sm:py-20 px-5 md:px-30 ">
         <div className='flex flex-row justify-between items-center'>
            <Image src={Bulb} width={70} height={40} alt='bulb' className='w-13 h-13 sm:w-15 sm:h-15'/>
            <Image src={logo} width={200} height={200} alt="Logo" />
         </div>
         <Mail className="bg-primary sm:w-16 sm:h-16 w-13 h-13 p-4 rounded-full text-white" />
         <h1 className="sm:text-xl text-base md:text-lg">Please verify your email</h1>
         <div className="text-sm sm:text-base">
            <h1 className="mb-3 text-center">
               Youre almost there! We sent an email to <span className="font-bold">client@gmail.com</span>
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
               <Link href="" className="text-primary">
                  Resend
               </Link>
            </span>
         </h1>
      </div>
   );
}
