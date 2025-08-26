import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignupType, SignupValidation } from '@/validations/educator/signup';
import { useEducatorRegister } from '@/services/auth/authServices';
import { useDialogStore } from '@/stores/zustand/dialog.store';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

export const useEducatorSignup = () => {
   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         fullName: '',
         email: '',
         password: '',
         checkedAgree: [],
      },
   });

   const { mutate: register } = useEducatorRegister();
   const { switchDialog } = useDialogStore();
   const onSignupSubmit = (data: SignupType) => {
      register(data, {
         onSuccess: async () => {
            toast.success('Registered successfully');
            switchDialog('email-verify');
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error?.response?.data?.error?.message || 'Registration failed. Please try again');
            }
         },
      });
   };

   return { signupForm, onSignupSubmit };
};
