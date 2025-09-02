'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { logoStore } from '@/stores/logo.store';
import favicon from '@/../public/icons/favicon.ico';
import MobileSearch from '@/components/navbar/MobileSearch';
import Actions from '@/components/navbar/Actions';
import Search from '@/components/navbar/Search';
import { useTranslations } from 'next-intl';
import useUserStore from '@/stores/zustand/user.store';
import { useSidebar } from '@/components/ui/sidebar';
import { MenuIcon } from 'lucide-react';

export default function Navbar() {
   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
   const { isAuthenticated } = useUserStore();
   const { logo } = logoStore();
   const t = useTranslations();
   const { toggleSidebar } = useSidebar();

   return (
      <nav className="bg-background border-b sticky top-0 z-50">
         <div className="mx-auto items-center px-4 sm:px-6 lg:px-8">
            {mobileSearchOpen && <MobileSearch setMobileSearchOpen={setMobileSearchOpen} />}

            <div className="flex gap-3 items-center justify-between h-18">
               <div className="flex items-center justify-start">
                  <div className="md:hidden flex items-center">
                     <Button variant="ghost" size="icon" className="rounded-full">
                        <Button onClick={toggleSidebar} size="icon" variant="ghost" className="rounded-full">
                           <MenuIcon />
                        </Button>
                     </Button>
                  </div>
                  <Link href="/" className="flex-shrink-0">
                     <Image src={logo} priority width={120} className="hidden md:block" alt="Logo" />
                     <Image src={favicon} priority width={35} className="md:hidden" alt="Logo" />
                  </Link>
               </div>

               <div className="hidden md:flex flex-1 justify-center">
                  <Search placeholder={t('search-placeholder')} />
               </div>

               <div className="flex items-center gap-1 md:gap-3">
                  <Actions isUserLoggedIn={isAuthenticated} setMobileSearchOpen={setMobileSearchOpen} />
               </div>
            </div>
         </div>
      </nav>
   );
}
