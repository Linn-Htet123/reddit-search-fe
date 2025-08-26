import { SignupType, SignupValidation } from '@/validations/learner/signup';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLearnerRegister } from '@/services/auth/authServices';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { useDialogStore } from '@/stores/zustand/dialog.store';

export const useLearnerSignup = () => {
   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         fullName: '',
         email: '',
         password: '',
         checkedAgree: [],
      },
   });

   const { mutate: register } = useLearnerRegister();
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
