import { useLogout as useLogoutService } from '@/services/auth/authServices';
import useTokenStore from '@/stores/zustand/token.store';
import useUserStore from '@/stores/zustand/user.store';
import { AxiosError } from 'axios';
import { toast } from 'sonner';
export const useLogout = () => {
   const { mutate: logoutFn } = useLogoutService();
   const { clearUser } = useUserStore();
   const { clearTokens } = useTokenStore();

   const logout = () => {
      logoutFn(null, {
         onSuccess: (data) => {
            clearUser();
            clearTokens();
            toast.success(data.data.message || 'Logout successful');
         },
         onError: (error) => {
            if (error instanceof AxiosError) {
               toast.error(error.response?.data.error.message || 'Logout failed');
            }
         },
      });
   };
   return { logout };
};
