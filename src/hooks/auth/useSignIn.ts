import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignInType, SignInValidation } from '@/validations/common/signin';
import { useGetAuthMe, useGoogleLogin, useLogin } from '@/services/auth/authServices';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import useUserStore from '@/stores/zustand/user.store';
import useTokenStore from '@/stores/zustand/token.store';
import { useEffect } from 'react';
import { CredentialResponse } from '@react-oauth/google';
import { useDialogStore } from '@/stores';

export const useSignIn = () => {
   const { setUser, setIsAuthenticated, isAuthenticated, user: currentStoredUser } = useUserStore();
   const { accessToken, setTokens } = useTokenStore();
   const { data: user, isSuccess } = useGetAuthMe(accessToken);
   const {switchDialog }=  useDialogStore();
   const signInForm = useForm<SignInType>({
      resolver: zodResolver(SignInValidation()),
      defaultValues: {
         email: '',
         password: '',
         rememberMe: false,
      },
   });

   const { mutate: googleLogin } = useGoogleLogin();

   const googleSignIn = (credentialResponse: CredentialResponse) => {
      if (!credentialResponse.credential) {
         console.error('No Google ID token found');
         return;
      }

      googleLogin(
         { credential: credentialResponse.credential },
         {
            onSuccess: (res) => {
               setTokens(res.data.accessToken, res.data.refreshToken);
               toast.success('Logged in successfully with Google');
               switchDialog('on-boarding');
            },
            onError: (error) => {
               if (error instanceof AxiosError) {
                  toast.error(error.response?.data.error.message || 'Failed to log in with Google.Please try again');
               }
            },
         }
      );
   };


   const { mutate: login, isPending: isLoginLoading } = useLogin();

   const onSignInSubmit = (data: SignInType) => {
      login(data, {
         onSuccess: (data) => {
            setTokens(data.data.accessToken, data.data.refreshToken);
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error?.response?.data?.error?.message || 'Login failed. Please try again');
            }
         },
      });
   };

   useEffect(() => {
      if (!accessToken) return;
      if (isSuccess && user.data && !isAuthenticated && !currentStoredUser) {
         setUser(user.data);
         setIsAuthenticated(true);
         switchDialog('on-boarding');
         toast.success('Login successful.');
      }
   }, [user, accessToken]);

   return { signInForm, onSignInSubmit, isLoginLoading, googleSignIn };
};
