import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { OTPVerifyForm, OTPVerifyType } from '@/validations/common/otp-verify';
import { useConfirmEmail } from '@/services/auth/authServices';
import { toast } from 'sonner';
import { useDialogStore } from '@/stores';
import { AxiosError } from 'axios';

export const useEmailVerify = () => {
   const { switchDialog } = useDialogStore();
   const emailVerifyForm = useForm<OTPVerifyType>({
      resolver: zodResolver(OTPVerifyForm()),
      defaultValues: {
         otp: '',
      },
   });

   const { mutate: confirmEmail } = useConfirmEmail();

   const onEmailVerifySubmit = (data: OTPVerifyType) => {
      confirmEmail(data, {
         onSuccess: (res) => {
            toast.success(res.data.message || 'Email verified successfully');
            switchDialog('on-boarding');
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error?.response?.data?.error?.message || 'Email verification failed.');
            }
         },
      });
   };

   return { emailVerifyForm, onEmailVerifySubmit };
};
