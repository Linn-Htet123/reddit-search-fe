import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Define the shape of the state
type AuthState = {
   accessToken: string | null;
   refreshToken: string | null;
   setTokens: (accessToken: string, refreshToken: string) => void;
   clearTokens: () => void;
}

const useAuthStore = create<AuthState>()(
   persist(
      (set) => ({
         // Initial state
         accessToken: null,
         refreshToken: null,

         // Actions
         setTokens: (newAccessToken, newRefreshToken) =>
            set({
               accessToken: newAccessToken,
               refreshToken: newRefreshToken,
            }),

         clearTokens: () =>
            set({
               accessToken: null,
               refreshToken: null,
            }),
      }),
      {
         name: 'auth-storage', // unique name for localStorage key
         storage: createJSONStorage(() => localStorage), // use localStorage for persistence
         // Only persist the accessToken and refreshToken
         partialize: (state) => ({
            accessToken: state.accessToken,
            refreshToken: state.refreshToken,
         }),
      }
   )
);

export default useAuthStore;
