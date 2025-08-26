'use client';

import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Bell, LucideMessageSquarePlus, MessageCircle, SearchIcon } from 'lucide-react';
import Profile from './Profile';
import SwitchWithThemeAnimation from '../ui/switch-07';
import DialogBox from '../dialog/DialogBox';
import EmailVerfiy from '@/components/common/EmailVerify';
// import SignupForm from '@/components/auth/SignupForm';
import SignInForm from '@/components/auth/SignInForm';
import LanguageSwitcher from '../common/LanguageSwitcher';
import { useTranslations } from 'next-intl';
import OnBoardingForm from '../onboard/OnBoardingForm';

type ActionsProps = {
   isUserLoggedIn: boolean;
   setMobileSearchOpen: (open: boolean) => void;
};

type DialogComponentType = 'signup' | 'signin' | 'email-verify';

const Actions = ({ isUserLoggedIn, setMobileSearchOpen }: ActionsProps) => {
   const [dialogOpen, setDialogOpen] = useState(false);
   const [dialogComponent, setDialogComponent] = useState<DialogComponentType>('email-verify');
   const t = useTranslations();

   let componentToShow;
   switch (dialogComponent) {
      case 'signup':
         // componentToShow = <SignupForm onSwitchForm={() => setDialogComponent('signin')} />;
         componentToShow = <OnBoardingForm />;
         break;
      case 'signin':
         componentToShow = <SignInForm onSwitchForm={() => setDialogComponent('signup')} />;
         break;
      case 'email-verify':
         componentToShow = <EmailVerfiy />;
         break;
      default:
         componentToShow = null;
   }

   return (
      <>
         <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            onClick={() => setMobileSearchOpen(true)}
         >
            <SearchIcon className="h-7 w-7" />
         </Button>
         {isUserLoggedIn ? (
            <>
               <Button variant="ghost" size="icon" className="rounded-full">
                  <MessageCircle className="h-7 w-7" />
               </Button>
               <Button variant="ghost" size="icon" className="rounded-full">
                  <Bell className="h-7 w-7" />
               </Button>
               <Button variant="outline" className=" md:rounded-full md:px-10 md:py-5">
                  <LucideMessageSquarePlus className="h-7 w-7" />
                  <span className="hidden md:block">{t('ask-question')}</span>
               </Button>
               <Profile />
            </>
         ) : (
            <>
               <SwitchWithThemeAnimation />
               <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full p-4 md:p-5 font-semibold text-primary border-primary"
                  onClick={() => {
                     setDialogComponent('signin');
                     setDialogOpen(true);
                  }}
               >
                  {t('signin')}
               </Button>
               <DialogBox
                  isHideHeader
                  className="lg:max-w-[90%] xl:max-w-[64%] md:max-w-[90%] p-0 max-w-[90%]"
                  isOpen={dialogOpen}
                  onOpenChange={() => {
                     setDialogOpen(!dialogOpen);
                  }}
                  component={componentToShow}
               />
            </>
         )}
         <LanguageSwitcher />
      </>
   );
};

export default Actions;
