// stores/useLogoStore.ts
import { create } from 'zustand';
import DarkLogo from '@/../public/assets/logo-black.png';
import LightLogo from '@/../public/assets/logo-white.png';
import { StaticImageData } from 'next/image';

type LogoState = {
   logo: StaticImageData; // StaticImageData
   setLogo: (theme: 'light' | 'dark') => void;
};

export const useLogoStore = create<LogoState>((set) => ({
   logo: DarkLogo, // default
   setLogo: (theme) => {
      set({ logo: theme === 'dark' ? LightLogo : DarkLogo });
   },
}));
