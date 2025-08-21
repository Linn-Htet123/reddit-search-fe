"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Bell, Menu, MessageCircle, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import DarkLogo from "@/../public/assets/logo-black.png";
import LightLogo from "@/../public/assets/logo-white.png";
import SignupForm from "@/components/auth/SignupForm";
import DialogBox from "@/components/dialog/DialogBox";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import SignInForm from "@/components/auth/SignInForm";
import Profile from "@/components/navbar/Profile";
import Search from "@/components/navbar/Search";
import EmailVerfiy from "@/components/EmailVerify";

type DialogComponentType = "signup" | "signin" | "email-verify";

export default function Navbar() {
   const [dialogOpen, setDialogOpen] = useState(false);
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const isUserLoggedIn = false;
   const { resolvedTheme } = useTheme();
   const [logo, setLogo] = useState<StaticImageData>(DarkLogo);
   const [dialogComponent, setDialogComponent] = useState<DialogComponentType>("email-verify");

   useEffect(() => {
      if (resolvedTheme === "dark") {
         setLogo(LightLogo);
      } else {
         setLogo(DarkLogo);
      }
   }, [resolvedTheme]);

   let componentToShow;
   switch (dialogComponent) {
      case "signup":
         componentToShow = <SignupForm onSwitchForm={() => setDialogComponent("signin")} />;
         break;
      case "signin":
         componentToShow = <SignInForm onSwitchForm={() => setDialogComponent("signup")} />;
         break;
      case "email-verify":
         componentToShow = <EmailVerfiy />;
         break;
      default:
         componentToShow = null;
   }

   return (
      <nav className="bg-background border-b sticky top-0 z-50">
         <div className=" mx-auto px-4 sm:px-6 lg:px-8">
            {/* --- Desktop Menu --- */}
            <div className="flex items-center justify-between h-18">
               <div className="flex items-center space-x-4">
                  <Link href="/" className="flex-shrink-0">
                     <Image src={logo} priority width={120} alt="Logo" />
                  </Link>
               </div>

               {/* Desktop Search Bar - Hidden on mobile */}
               <div className="hidden md:flex flex-1 justify-center px-8">
                  <div className="max-w-md w-full">
                     <Search />
                  </div>
               </div>

               {/* Desktop Icons & Auth - Hidden on mobile */}
               <div className="hidden md:flex items-center space-x-2">
                  {isUserLoggedIn ? (
                     <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon" className="rounded-full">
                           <MessageCircle className="h-6 w-6" />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-full">
                           <Bell className="h-6 w-6" />
                        </Button>
                        <Button variant="outline" size="sm" className="space-x-2 rounded-full">
                           <Plus className="h-5 w-5" />
                           <span>Create</span>
                        </Button>
                        <Profile />
                     </div>
                  ) : (
                     <div className="flex items-center space-x-2">
                        <Button
                           onClick={() => {
                              setDialogComponent("signup");
                              setDialogOpen(true);
                           }}
                        >
                           Sign up
                        </Button>
                        <Button
                           onClick={() => {
                              setDialogComponent("signin");
                              setDialogOpen(true);
                           }}
                           variant="outline"
                        >
                           Sign in
                        </Button>
                        <DialogBox
                           isHideHeader
                           className="lg:max-w-[70%] xl:max-w-[55%] md:max-w-[90%] p-0 max-w-[88%]"
                           isOpen={dialogOpen}
                           onOpenChange={() => {
                              setDialogOpen(!dialogOpen);
                           }}
                           component={componentToShow}
                        />
                     </div>
                  )}
               </div>

               {/* --- Hamburger Menu Button --- Visible only on mobile */}
               <div className="md:hidden flex items-center">
                  <Button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} variant="ghost" size="icon">
                     {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                  </Button>
               </div>
            </div>
         </div>

         {/* --- Mobile Menu --- Conditionally rendered */}
         <div className={cn("md:hidden", { hidden: !isMobileMenuOpen })}>
            <div className="px-2 pt-2 pb-3 space-y-3 sm:px-3 border-t">
               {/* Mobile Search */}
               <Search />

               {/* Mobile Auth Buttons */}
               {!isUserLoggedIn && (
                  <div className="flex items-center space-x-2 pt-2">
                     <Button
                        onClick={() => {
                           setDialogComponent("signup");
                           setDialogOpen(true);
                        }}
                     >
                        Sign up
                     </Button>
                     <Button
                        onClick={() => {
                           setDialogComponent("signin");
                           setDialogOpen(true);
                        }}
                        variant="outline"
                     >
                        Sign in
                     </Button>
                     <DialogBox
                        isHideHeader
                        className="lg:max-w-[70%] xl:max-w-[55%] md:max-w-[90%] p-0 max-w-[88%]"
                        isOpen={dialogOpen}
                        onOpenChange={() => {
                           setDialogOpen(!dialogOpen);
                        }}
                        component={componentToShow}
                     />
                  </div>
               )}
            </div>
         </div>
      </nav>
   );
}
