import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignInType, SignInValidation } from '@/validations/common/signin';
import { useGetAuthMe, useLogin } from '@/services/auth/authServices';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import useUserStore from '@/stores/zustand/user.store';
import useTokenStore from '@/stores/zustand/token.store';
import { useEffect } from 'react';

export const useSignIn = () => {
   const { setUser, setIsAuthenticated, isAuthenticated, user: currentStoredUser } = useUserStore();
   const { accessToken, setTokens } = useTokenStore();
   const { data: user, isSuccess } = useGetAuthMe(accessToken);
   const signInForm = useForm<SignInType>({
      resolver: zodResolver(SignInValidation()),
      defaultValues: {
         email: '',
         password: '',
         rememberMe: false,
      },
   });
   const { mutate: login, isPending: isLoginLoading } = useLogin();

   const onSignInSubmit = (data: SignInType) => {
      login(data, {
         onSuccess: async (data) => {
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
         toast.success('Login successfully.');
      }
   }, [user, accessToken]);

   return { signInForm, onSignInSubmit, isLoginLoading };
};
