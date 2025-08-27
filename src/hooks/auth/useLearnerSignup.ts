import { SignupType, SignupValidation } from '@/validations/learner/signup';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGoogleLogin, useLearnerRegister } from '@/services/auth/authServices';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { CredentialResponse } from '@react-oauth/google';
import { ROLES } from '@/constants';
import { useVerifyEmail } from './useVerifyEmail';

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

   const { mutate: login } = useGoogleLogin();
   const { verifyEmail } = useVerifyEmail();

   const googleLearnerSignup = (credentialResponse: CredentialResponse) => {
      if (!credentialResponse.credential) {
         console.error('No Google ID token found');
         return;
      }

      login(
         { credential: credentialResponse.credential, userType: ROLES.LEARNER },
         {
            onSuccess: () => {
               toast.success('Logged in successfully with Google');
               verifyEmail();
            },
            onError: (error) => {
               if (error instanceof AxiosError) {
                  toast.error(error.response?.data.error.message || 'Failed to log in with Google.Please try again');
               }
            },
         }
      );
   };

   const { mutate: register } = useLearnerRegister();
   const onSignupSubmit = (data: SignupType) => {
      register(data, {
         onSuccess: () => {
            toast.success('Registered successfully');
            verifyEmail();
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error?.response?.data?.error?.message || 'Registration failed. Please try again');
            }
         },
      });
   };

   return { signupForm, onSignupSubmit, googleLearnerSignup };
};
