import ENV from '@/config/constants';
import { Response, TokenResponse } from '@/interfaces/api';
import useTokenStore from '@/stores/zustand/token.store';
import useUserStore from '@/stores/zustand/user.store';
import axios from 'axios';

const axiosApi = axios.create({
   baseURL: ENV.BASE_API_URL,
   headers: {
      'Content-Type': 'application/json',
   },
   timeout: 60000,
   withCredentials: true,
});

axiosApi.interceptors.request.use(
   (config) => {
      const { accessToken } = useTokenStore.getState();
      if (accessToken) {
         config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
   },
   (error) => {
      return Promise.reject(error);
   }
);

axiosApi.interceptors.response.use(
   (res) => {
      return res;
   },
   async (error) => {
      const originalRequest = error.config;
      const { setTokens, clearTokens } = useTokenStore.getState();
      const { clearUser } = useUserStore.getState();

      if (error.response && error.response.status === 401 && !originalRequest._retry) {
         originalRequest._retry = true;
         try {
            const response = await axios.post<Response<TokenResponse>>(
               `${ENV.BASE_API_URL}/auth/refresh-token`,
               {},
               { withCredentials: true }
            );
            const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data.data;
            setTokens(newAccessToken, newRefreshToken);
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return axiosApi(originalRequest);
         } catch (refreshError) {
            clearTokens();
            clearUser();
            return Promise.reject(refreshError);
         }
      }
      return Promise.reject(error);
   }
);

export default axiosApi;
