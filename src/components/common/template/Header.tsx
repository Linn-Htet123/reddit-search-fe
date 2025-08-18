"use client";
import DialogBox from "@/components/dialog/DialogBox";
import { ModeToggle } from "../DarkModeToggle";
import LanguageSwitcher from "../LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import SignupForm from "@/components/auth/SignupForm";
import Image from "next/image";
import Logo from "@/../public/assets/logo-white.png";
import SignInForm from "@/components/auth/SignInForm";

export default function Header() {
   const [signUpDialogOpen, setSignUpDialogOpen] = useState(false);
   const [signInDialogOpen, setSignInDialogOpen] = useState(false);

   return (
      <header className="bg-white shadow">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
               <div className="flex justify-between items-center w-full">
                  <Image src={Logo} priority width={200} height={200} alt="Logo" />
                  <div className="flex-row items-center space-x-4">
                     <Button size="sm" onClick={() => setSignUpDialogOpen(!signUpDialogOpen)}>Sign up</Button>
                     <DialogBox
                        isHideHeader
                        className="lg:max-w-[70%] xl:max-w-[55%] md:max-w-[90%] p-0 max-w-[88%]"
                        isOpen={signUpDialogOpen}
                        onOpenChange={() => {
                           setSignUpDialogOpen(!signUpDialogOpen);
                        }}
                     >
                        <SignupForm />
                     
                     </DialogBox>
                     <DialogBox
                        isHideHeader
                        className="lg:max-w-[70%] xl:max-w-[55%] md:max-w-[90%] p-0 max-w-[88%]"
                        triggerLabel={<Button size="sm">Sign In</Button>}
                        isOpen={signInDialogOpen}
                        onOpenChange={() => {
                           setSignInDialogOpen(!signInDialogOpen);
                        }}
                     >
                        <SignInForm />
                     </DialogBox>
                     <LanguageSwitcher />
                     <ModeToggle />
                  </div>
               </div>
            </div>
         </div>
      </header>
   );
}
