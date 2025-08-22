import React from "react";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import Search from "./Search";

type MobileSearchProps = {
   setMobileSearchOpen: (open: boolean) => void;
};

const MobileSearch = ({ setMobileSearchOpen }: MobileSearchProps) => {
   return (
      <div className="md:hidden fixed inset-x-0 top-0 z-50 bg-background border-b p-3 h-18">
         <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => setMobileSearchOpen(false)}>
               <ArrowLeft className="h-10 w-10" />
            </Button>
            <div className="flex-1 w-full flex flex-col justify-center items-center">
               <Search
                  placeholder="Search questions, answers, subjects..."
                  autoFocus
                  onSubmit={() => setMobileSearchOpen(false)}
                  className="text-primary"
               />
            </div>
         </div>
      </div>
   );
};

export default MobileSearch;
