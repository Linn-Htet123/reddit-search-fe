import { Response, TokenResponse } from '@/interfaces/api';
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
