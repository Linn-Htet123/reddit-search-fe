'use client';

import React from 'react';
import { Button } from '../ui/button';
import { Bell, LucideMessageSquarePlus, MessageCircle, SearchIcon } from 'lucide-react';
import Profile from './Profile';
import DialogBox from '../dialog/DialogBox';
import EmailVerfiy from '@/components/common/EmailVerify';
import SignInForm from '@/components/auth/SignInForm';
import LanguageSwitcher from '../common/LanguageSwitcher';
import { useTranslations } from 'next-intl';
import { useDialogStore } from '@/stores/zustand/dialog.store';
import SignupForm from '../auth/SignupForm';
import OnBoardingForm from '../onboard/OnBoardingForm';
import SwitchWithThemeAnimation from '../ui/switch-07';

type ActionsProps = {
   isUserLoggedIn: boolean;
   setMobileSearchOpen: (open: boolean) => void;
};

const Actions = ({ isUserLoggedIn, setMobileSearchOpen }: ActionsProps) => {
   const t = useTranslations();
   const { isOpen, component, openDialog, closeDialog } = useDialogStore();

   const dialogComponents: Record<string, React.ReactNode> = {
      signup: <SignupForm />,
      signin: <SignInForm />,
      'email-verify': <EmailVerfiy />,
      'on-boarding': <OnBoardingForm />,
   };

   const componentToShow = component ? (dialogComponents[component] ?? null) : null;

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
                  onClick={() => openDialog('signin')}
               >
                  {t('logIn')}
               </Button>
            </>
         )}
         <DialogBox
            isHideHeader
            className="lg:max-w-[90%] xl:max-w-[64%] md:max-w-[90%] p-0 max-w-[90%]"
            isOpen={isOpen}
            component={componentToShow}
            onOpenChange={closeDialog}
         />
         <LanguageSwitcher />
      </>
   );
};

export default Actions;
