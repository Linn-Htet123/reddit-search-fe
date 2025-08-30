import React from 'react';

interface ContainerProps {
   children: React.ReactNode;
   className?: string;
   maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
   leftAd?: React.ReactNode;
   rightAd?: React.ReactNode;
   adWidth?: string;
   mainContentClassName?: string;
}

const Container: React.FC<ContainerProps> = ({
   children,
   className = '',
   maxWidth = 'xl',
   leftAd,
   rightAd,
   adWidth = 'w-64',
   mainContentClassName = '',
}) => {
   const maxWidthClass = {
      sm: 'max-w-screen-sm',
      md: 'max-w-screen-md',
      lg: 'max-w-screen-lg',
      xl: 'max-w-screen-xl',
      '2xl': 'max-w-screen-2xl',
      full: 'max-w-full',
   }[maxWidth];

   return (
      <div className={`flex justify-center w-full px-3 sm:px-4 lg:px-5 ${className}`}>
         {leftAd && <div className={`${adWidth} hidden lg:block mr-4`}>{leftAd}</div>}
         <div className={`flex-1 ${maxWidthClass} ${mainContentClassName}`}>{children}</div>
         {rightAd && <div className={`${adWidth} hidden lg:block ml-4`}>{rightAd}</div>}
      </div>
   );
};

export default Container;
