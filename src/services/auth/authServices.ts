import { AuthUser, MessageResponse, Response, TokenResponse } from '@/interfaces/api';
import { useRead, useWrite } from '@/lib/reactQuery';
import { QUERY_KEYS } from './queryKeys';

export function useLearnerRegister() {
   return useWrite<Response<TokenResponse>>({
      url: '/auth/register/learner',
      method: 'POST',
   });
}

export function useLogin() {
   return useWrite<Response<TokenResponse>>({
      url: '/auth/login',
      method: 'POST',
   });
}

export function useEducatorRegister() {
   return useWrite<Response<TokenResponse>>({
      url: '/auth/register/educator',
      method: 'POST',
   });
}

export function useLogout() {
   return useWrite<Response<MessageResponse>>({
      url: '/auth/logout',
      method: 'POST',
   });
}

export function useGetAuthMe(accessToken: string | null) {
   return useRead<Response<AuthUser>>({
      url: '/users/me',
      options: {
         enabled: !!accessToken,
         queryKey: QUERY_KEYS.AUTH_ME(accessToken ?? ''),
      },
   });
}
export function useGoogleLogin() {
   return useWrite<Response<TokenResponse>>({
      url: '/auth/google-login',
      method: 'POST',
   });
}

export function useSentVerifyEmail() {
   return useWrite<Response<MessageResponse>>({
      url: '/auth/verify-email',
      method: 'POST',
   });
}

export function useConfirmEmail() {
   return useWrite<Response<MessageResponse>>({
      url: '/auth/confirm-email',
      method: 'POST',
   });
}
