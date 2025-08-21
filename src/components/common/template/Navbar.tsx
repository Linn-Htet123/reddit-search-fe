"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import DarkLogo from "@/../public/assets/black_brand_with_icon.png";
import LightLogo from "@/../public/assets/white_brand_with_icon.png";
import favicon from "@/../public/icons/favicon.ico";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Search from "@/components/navbar/Search";
import MobileSearch from "@/components/navbar/MobileSearch";
import Actions from "@/components/navbar/Actions";

export default function Navbar() {
   const [signInDialogOpen, setSignInDialogOpen] = useState(false);
   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
   const isUserLoggedIn = true;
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
         <div className="mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mobile Search Overlay */}
            {mobileSearchOpen && <MobileSearch setMobileSearchOpen={setMobileSearchOpen} />}

            {/* --- Desktop Menu --- */}
            <div className="flex items-center justify-between h-18">
               <div className="flex items-center justify-start">
                  <div className="md:hidden flex items-center">
                     <Button variant="ghost" size="icon">
                        <Menu className="h-10 w-10" />
                     </Button>
                  </div>
                  <Link href="/" className="flex-shrink-0">
                     <Image src={logo} priority width={120} className="hidden md:block" alt="Logo" />
                     <Image src={favicon} priority width={35} className="md:hidden" alt="Logo" />
                  </Link>
               </div>

               {/* Desktop Search Bar - Hidden on mobile */}
               <div className="hidden md:flex flex-1 justify-center">
                  <div className="max-w-xl w-full">
                     <Search placeholder="Search questions, answers, subjects..." />
                  </div>
               </div>

               {/* Desktop Icons & Auth - Hidden on mobile */}
               <div className="flex items-center gap-1 md:gap-3">
                  <Actions
                     isUserLoggedIn={isUserLoggedIn}
                     setMobileSearchOpen={setMobileSearchOpen}
                     signInDialogOpen={signInDialogOpen}
                     setSignInDialogOpen={setSignInDialogOpen}
                  />
               </div>
            </div>
         </div>
      </nav>
   );
}
