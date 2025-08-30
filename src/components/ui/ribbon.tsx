import type React from 'react';
import { cn } from '@/lib/utils';

interface RibbonProps {
   children: React.ReactNode;
   variant?: 'default' | 'success' | 'warning' | 'destructive';
   position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
   className?: string;
}

export function Ribbon({ children, variant = 'default', position = 'top-right', className }: RibbonProps) {
   const variants = {
      default: 'bg-primary text-primary-foreground',
      success: 'bg-green-500 text-white',
      warning: 'bg-yellow-500 text-black',
      destructive: 'bg-destructive text-destructive-foreground',
   };

   const positions = {
      'top-left': '-rotate-45 translate-x-4 translate-y-4',
      'top-right': ' rotate-45 -translate-x-4 translate-y-4',
      'bottom-left': ' rotate-45 translate-x-4 -translate-y-4',
      'bottom-right': ' -rotate-45 -translate-x-4 -translate-y-4',
   };

   return (
      <div
         className={cn(
            'absolute z-10 px-6 py-1 text-sm font-semibold shadow-lg transform',
            variants[variant],
            positions[position],
            className
         )}
      >
         {children}
      </div>
   );
}
