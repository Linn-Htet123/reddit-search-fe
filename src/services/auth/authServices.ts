import { MessageResponse, Response, TokenResponse } from '@/interfaces/api';
import { useWrite } from '@/lib/reactQuery';

export function useLearnerRegister() {
   return useWrite<Response<TokenResponse>>({
      url: '/auth/register/learner',
      method: 'POST',
   });
}

export function useEducatorRegister() {
   return useWrite<Response<TokenResponse>>({
      url: '/auth/register/educator',
      method: 'POST',
   });
}

export function useGoogleLogin() {
   return useWrite<Response<TokenResponse>>({
      url: '/auth/google-login',
      method: 'POST',
   });
}

export function useVerifyEmail() {
   return useWrite<Response<MessageResponse>>({
      url: '/auth/verify-email',
      method: 'POST',
   });
}
