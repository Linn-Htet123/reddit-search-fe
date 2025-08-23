'use client';

import { useTheme } from 'next-themes';
import { useEffect } from 'react';
import { logoStore } from '@/stores/logo.store';

export default function LogoStateProvider({ children }: { children: React.ReactNode }) {
   const { resolvedTheme } = useTheme();
   const { setLogo } = logoStore();

   useEffect(() => {
      if (resolvedTheme) {
         setLogo(resolvedTheme as 'light' | 'dark');
      }
   }, [resolvedTheme, setLogo]);

   return <>{children}</>;
}
