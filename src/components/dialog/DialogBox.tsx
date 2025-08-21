"use client";

import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";

interface DialogBoxProps {
   triggerLabel?: React.ReactNode;
   title?: string;
   description?: string;
   children?: React.ReactNode;
   component?: React.ReactNode;
   isOpen?: boolean;
   onOpenChange?: (open: boolean) => void;
   className?: string;
   headerIcon?: React.ReactNode;
   isHideHeader?: boolean;
}

const DialogBox: React.FC<DialogBoxProps> = ({
   triggerLabel,
   title,
   description,
   children,
   component,
   isOpen,
   onOpenChange,
   className,
   headerIcon,
   isHideHeader = false,
}) => {
   const [internalOpen, setInternalOpen] = useState<boolean>(isOpen || false);

   useEffect(() => {
      if (isOpen !== undefined) {
         setInternalOpen(isOpen);
      }
   }, [isOpen]);

   const handleOpenChange = (open: boolean) => {
      setInternalOpen(open);
      if (onOpenChange) {
         onOpenChange(open);
      }
   };

   return (
      <Dialog open={internalOpen} onOpenChange={handleOpenChange}>
         <DialogTrigger asChild>{triggerLabel}</DialogTrigger>
         <DialogContent
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90%] rounded-2xl mx-auto overflow-y-auto scrollbar-thin border-none ${className}`}
         >
            <DialogHeader hidden={isHideHeader}>
               <div className="flex items-center space-x-2 text-primary">
                  {headerIcon && <span>{headerIcon}</span>}
                  <DialogTitle>{title}</DialogTitle>
               </div>
               {description && <DialogDescription className="text-start">{description}</DialogDescription>}
            </DialogHeader>
            <div className="overflow-hidden">{component ?? children}</div>
         </DialogContent>
      </Dialog>
   );
};

export default DialogBox;
