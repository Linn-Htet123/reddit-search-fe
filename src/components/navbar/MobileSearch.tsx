'use client';

import React from 'react';
import { Button } from '../ui/button';
import { ArrowLeft } from 'lucide-react';
import Search from './Search';
import { useTranslations } from 'next-intl';

type MobileSearchProps = {
   setMobileSearchOpen: (open: boolean) => void;
};

const MobileSearch = ({ setMobileSearchOpen }: MobileSearchProps) => {
   const t = useTranslations();

   return (
      <div className="md:hidden fixed inset-x-0 top-0 z-50 bg-background p-3 h-18">
         <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" className='rounded-full' onClick={() => setMobileSearchOpen(false)}>
               <ArrowLeft className="h-10 w-10" />
            </Button>
            <div className="flex-1 w-full flex flex-col justify-center items-center">
               <Search placeholder={t('search-placeholder')} />
            </div>
         </div>
      </div>
   );
};

export default MobileSearch;
