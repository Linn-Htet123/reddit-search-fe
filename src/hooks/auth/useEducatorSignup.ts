import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignupType, SignupValidation } from '@/validations/educator/signup';
import { useEducatorRegister, useGetAuthMe, useGoogleLogin } from '@/services/auth/authServices';
// import { useDialogStore } from '@/stores/zustand/dialog.store';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { CredentialResponse } from '@react-oauth/google';
import { ROLES } from '@/constants';
import { useVerifyEmail } from './useVerifyEmail';
import useTokenStore from '@/stores/zustand/token.store';
import useUserStore from '@/stores/zustand/user.store';
import { useEffect } from 'react';

export const useEducatorSignup = () => {
   const { setUser, setIsAuthenticated } = useUserStore();
   const { setTokens, accessToken } = useTokenStore();
   const { data: currentUser } = useGetAuthMe(accessToken);
   // const { switchDialog } = useDialogStore();

   const signupForm = useForm<SignupType>({
      resolver: zodResolver(SignupValidation()),
      defaultValues: {
         fullName: '',
         email: '',
         password: '',
         checkedAgree: [],
      },
   });

   const { verifyEmail } = useVerifyEmail();

   const { mutate: googleLogin } = useGoogleLogin();
   const googleEducatorLogin = (credentialResponse: CredentialResponse) => {
      if (!credentialResponse.credential) {
         console.error('No Google ID token found');
         return;
      }

      googleLogin(
         { credential: credentialResponse.credential, userType: ROLES.EDUCATOR },
         {
            onSuccess: (res) => {
               setTokens(res.data.accessToken, res.data.refreshToken);
               // switchDialog('on-boarding');
               toast.success('Logged in successfully with Google');
               verifyEmail();
            },
            onError: (error) => {
               if (error instanceof AxiosError) {
                  toast.error(error.response?.data.error.message || 'Log in failed. Please try again');
               }
            },
         }
      );
   };

  
   const { mutate: register, isPending: isRegisterLoading } = useEducatorRegister();
   const onSignupSubmit = (data: SignupType) => {
      register(data, {
         onSuccess: (res) => {
            try {
               setTokens(res.data.accessToken, res.data.refreshToken);
               // switchDialog('on-boarding');
               toast.success('Registration successful.');
               verifyEmail();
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
      if (currentUser) {
         setUser(currentUser.data);
         setIsAuthenticated(true);
      }
   }, [accessToken, currentUser]);

   return { signupForm, onSignupSubmit, googleEducatorLogin, isRegisterLoading };
};
