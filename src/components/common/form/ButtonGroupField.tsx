import React from 'react';

import clsx from 'clsx';
import { Button } from '@/components/ui/button';

interface ButtonGroupOption {
   value: string;
   label: string;
   icon?: React.ReactNode;
}

interface ButtonGroupFieldProps {
   options: ButtonGroupOption[];
   value: string;
   onChange: (value: string) => void;
   className?: string;
   buttonClassName?: string;
   activeButtonClassName?: string;
   children?: React.ReactNode | ((selectedValue: string) => React.ReactNode);
}

const ButtonGroupField: React.FC<ButtonGroupFieldProps> = ({
   options,
   value,
   onChange,
   className = '',
   buttonClassName = 'px-15 py-7 w-full md:text-base transition bg-white text-black border border-gray-300 hover:bg-primary-muted hover:text-primary',
   activeButtonClassName = 'bg-primary-muted text-primary border-primary dark:bg-primary dark:text-black',

   children,
}) => {
   return (
      <div className={className}>
         <div className="grid grid-flow-col gap-2 mb-5">
            {options.map((option) => (
               <Button
                  type="button"
                  key={option.value}
                  onClick={() => onChange(option.value)}
                  className={clsx(buttonClassName, value === option.value && activeButtonClassName)}
               >
                  {option.icon && <>{option.icon} </>}
                  {option.label}
               </Button>
            ))}
         </div>

         {typeof children === 'function' ? children(value) : children}
      </div>
   );
};

export default ButtonGroupField;
