"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Bell, Menu, MessageCircle, Plus, Search, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DarkLogo from "@/../public/assets/logo-black.png";
import LightLogo from "@/../public/assets/logo-white.png";
import LanguageSwitcher from "../LanguageSwitcher";
import SignupForm from "@/components/auth/SignupForm";
import DialogBox from "@/components/dialog/DialogBox";
import { useEffect, useState } from "react";
import SwitchCustomizationDemo from "@/components/ui/switch-07";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

export default function Navbar() {
   const [dialogOpen, setDialogOpen] = useState(false);
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const isUserLoggedIn = false; // Toggle this to see both states
   const { resolvedTheme } = useTheme();
   const [logo, setLogo] = useState<StaticImageData>(DarkLogo);

   useEffect(() => {
      if (resolvedTheme === "dark") {
         setLogo(LightLogo);
      } else {
         setLogo(DarkLogo);
      }
   }, [resolvedTheme]);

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
                     <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <Search className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <Input
                           id="search"
                           name="search"
                           className="block w-full pl-10"
                           placeholder="Search..."
                           type="search"
                        />
                     </div>
                  </div>
               </div>

               {/* Desktop Icons & Auth - Hidden on mobile */}
               <div className="hidden md:flex items-center space-x-2">
                  {isUserLoggedIn ? (
                     <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon">
                           <MessageCircle className="h-6 w-6" />
                        </Button>
                        <Button variant="ghost" size="icon">
                           <Bell className="h-6 w-6" />
                        </Button>
                        <Button variant="outline" size="sm" className="space-x-2">
                           <Plus className="h-5 w-5" />
                           <span>Create</span>
                        </Button>
                        <DropdownMenu>
                           <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                 <Avatar className="h-9 w-9">
                                    <AvatarImage src="/path-to-user-avatar.png" alt="User Avatar" />
                                    <AvatarFallback>
                                       <User />
                                    </AvatarFallback>
                                 </Avatar>
                              </Button>
                           </DropdownMenuTrigger>
                           <DropdownMenuContent className="w-56" align="end" forceMount>
                              <DropdownMenuLabel className="font-normal">
                                 <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">Your Name</p>
                                    <p className="text-xs leading-none text-muted-foreground">your.email@example.com</p>
                                 </div>
                              </DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>Profile</DropdownMenuItem>
                              <DropdownMenuItem>Settings</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>Log out</DropdownMenuItem>
                           </DropdownMenuContent>
                        </DropdownMenu>
                     </div>
                  ) : (
                     <div className="flex items-center space-x-2">
                        <DialogBox
                           isHideHeader
                           className="lg:max-w-[55%] md:max-w-[90%] p-0 max-w-[88%]"
                           triggerLabel={<Button size="sm">Sign up</Button>}
                           isOpen={dialogOpen}
                           onOpenChange={() => setDialogOpen(!dialogOpen)}
                        >
                           <SignupForm />
                        </DialogBox>
                        <Button size="sm" variant="outline">
                           Log In
                        </Button>
                     </div>
                  )}
                  {/* <div className="ml-2">
                     <LanguageSwitcher />
                  </div>
                  <div className="ml-2">
                     <SwitchCustomizationDemo />
                  </div> */}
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
               <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <Search className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <Input
                     id="search-mobile"
                     name="search"
                     className="block w-full pl-10"
                     placeholder="Search..."
                     type="search"
                  />
               </div>

               {/* Mobile Auth Buttons */}
               {!isUserLoggedIn && (
                  <div className="flex items-center space-x-2 pt-2">
                     <DialogBox
                        isHideHeader
                        className="w-full"
                        triggerLabel={
                           <Button size="sm" className="w-full">
                              Sign up
                           </Button>
                        }
                        isOpen={dialogOpen}
                        onOpenChange={() => setDialogOpen(!dialogOpen)}
                     >
                        <SignupForm />
                     </DialogBox>
                     <Button size="sm" variant="outline" className="w-full">
                        Log In
                     </Button>
                  </div>
               )}

               {/* Mobile Settings */}
               <div className="flex justify-between items-center pt-4">
                  <span className="text-sm font-medium">Language</span>
                  <LanguageSwitcher />
               </div>
               <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Theme</span>
                  <SwitchCustomizationDemo />
               </div>
            </div>
         </div>
      </nav>
   );
}
