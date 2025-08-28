import { SignupType, SignupValidation } from '@/validations/learner/signup';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGoogleLogin, useLearnerRegister, useGetAuthMe, useSentVerifyEmail } from '@/services/auth/authServices';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { CredentialResponse } from '@react-oauth/google';
import { ROLES } from '@/constants';
import useUserStore from '@/stores/zustand/user.store';
import useTokenStore from '@/stores/zustand/token.store';
import { useEffect } from 'react';
import { useDialogStore } from '@/stores';

export const useLearnerSignup = () => {
   const isAuthenticated = useUserStore((s) => s.isAuthenticated);
   const setIsAuthenticated = useUserStore((s) => s.setIsAuthenticated);
   const currentStoredUser = useUserStore((s) => s.user);
   const setUser = useUserStore((s) => s.setUser);
   const { accessToken, setTokens } = useTokenStore();
   const { data: currentUser, isSuccess } = useGetAuthMe(accessToken);
   const { switchDialog } = useDialogStore();

   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         fullName: '',
         email: '',
         password: '',
         checkedAgree: [],
      },
   });

   const { mutate: googleLogin } = useGoogleLogin();
   const googleLearnerSignup = (credentialResponse: CredentialResponse) => {
      if (!credentialResponse.credential) {
         console.error('No Google ID token found');
         return;
      }

      googleLogin(
         { credential: credentialResponse.credential, userType: ROLES.LEARNER },
         {
            onSuccess: (res) => {
               setTokens(res.data.accessToken, res.data.refreshToken);
               toast.success('Logged in successfully with Google');
            },
            onError: (error) => {
               if (error instanceof AxiosError) {
                  toast.error(error.response?.data.error.message || 'Failed to log in with Google.Please try again');
               }
            },
         }
      );
   };

   const { mutate: register, isPending: isRegisterLoading } = useLearnerRegister();
   const { mutateAsync: sentVerifyEmail } = useSentVerifyEmail();

   const onSignupSubmit = (data: SignupType) => {
      register(data, {
         onSuccess: async (res) => {
            try {
               setTokens(res.data.accessToken, res.data.refreshToken);
               toast.success('Registration successful.');
               await sentVerifyEmail(null).then(() => {
                  toast.success('OTP code has been sent');
                  switchDialog('email-verify');
               });
            } catch (err) {
               console.error(err);
               toast.error('Something went wrong while completing signup.');
            }
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error?.response?.data?.error?.message || 'Registration failed. Please try again');
            }
         },
      });
   };

   useEffect(() => {
      if (!accessToken) return;
      if (isSuccess && currentUser.data && !isAuthenticated && !currentStoredUser) {
         setUser(currentUser.data);
         setIsAuthenticated(true);
         switchDialog('email-verify');
      }
   }, [currentUser, accessToken, isAuthenticated, currentStoredUser]);

   return { signupForm, onSignupSubmit, googleLearnerSignup, isRegisterLoading };
};
