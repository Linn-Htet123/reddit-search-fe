import { AuthUser } from '@/interfaces/api';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type AuthUserState = {
   user: AuthUser | null;
   setUser: (user: AuthUser | null) => void;
   isAuthenticated: boolean;
   setIsAuthenticated: (isAuthenticated: boolean) => void;
   clearUser: () => void;
};

const useUserStore = create<AuthUserState>()(
   persist(
      (set) => ({
         user: null,
         isAuthenticated: false,
         setUser: (userData) => set({ user: userData }),
         setIsAuthenticated: (isAuthenticated) => set((state) => ({ ...state, isAuthenticated })),
         clearUser: () => {
            set({ user: null, isAuthenticated: false });
            useUserStore.persist.clearStorage();
         },
      }),
      {
         name: 'authUser',
         storage: createJSONStorage(() => localStorage),
      }
   )
);

export default useUserStore;
