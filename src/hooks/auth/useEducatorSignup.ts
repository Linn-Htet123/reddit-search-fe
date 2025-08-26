import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignupType, SignupValidation } from '@/validations/educator/signup';
import { useEducatorRegister, useGoogleLogin } from '@/services/auth/authServices';
import { useDialogStore } from '@/stores/zustand/dialog.store';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { CredentialResponse } from '@react-oauth/google';
import { ROLES } from '@/constants';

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

   const { mutate: login } = useGoogleLogin();

   const googleEducatorLogin = (credentialResponse: CredentialResponse) => {
      if (!credentialResponse.credential) {
         console.error('No Google ID token found');
         return;
      }

      login(
         { credential: credentialResponse.credential, userType: ROLES.EDUCATOR },
         {
            onSuccess: () => {
               toast.success('Logged in successfully with Google');
               switchDialog('on-boarding');
            },
            onError: (error) => {
               if (error instanceof AxiosError) {
                  toast.error(error.response?.data.error.message || 'Log in failed.Please try again');
               }
            },
         }
      );
   };

   const { mutate: register } = useEducatorRegister();
   const { switchDialog } = useDialogStore();
   const onSignupSubmit = (data: SignupType) => {
      register(data, {
         onSuccess: async () => {
            toast.success('Registered successfully');
            switchDialog('on-boarding');
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error?.response?.data?.error?.message || 'Registration failed. Please try again');
            }
         },
      });
   };

   return { signupForm, onSignupSubmit, googleEducatorLogin };
};
