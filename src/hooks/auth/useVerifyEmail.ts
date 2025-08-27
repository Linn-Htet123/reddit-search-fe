import { useVerifyEmail as useVerifyEmailService } from '@/services/auth/authServices';
import { useDialogStore } from '@/stores/zustand/dialog.store';
import { AxiosError } from 'axios';
import { toast } from 'sonner';

export function useVerifyEmail() {
   const { mutate: verifyEmailService } = useVerifyEmailService();
   const { switchDialog } = useDialogStore();

   const verifyEmail = () => {
      verifyEmailService(null, {
         onSuccess: (res) => {
            toast.success(res.data.message || 'OTP code has been sent');
            switchDialog('email-verify');
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error?.response?.data?.error?.message || 'OTP code has not been sent successfully');
            }
         },
      });
   };

   return { verifyEmail };
}
