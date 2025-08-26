'use client';

import useAuthStore from '@/stores/zustand/token.store';
import { useEffect, useState, ReactNode } from 'react';

interface AuthProviderProps {
   children: ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
   const [hydrated, setHydrated] = useState<boolean>(false);

   useEffect(() => {
      useAuthStore.persist.rehydrate();
      setHydrated(true);
   }, []);
   return hydrated ? <>{children}</> : null;
};

export default AuthProvider;
