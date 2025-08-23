import { useState } from 'react';
import { Control, FieldValues, Path } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import { Input } from '../../ui/input';

// You can use any icon library. Here is an example with Lucide icons:
import { Eye, EyeOff } from 'lucide-react';

interface InputFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   label?: string;
   placeholder?: string;
   type?: string;
   [x: string]: unknown;
}

export default function InputField<T extends FieldValues>({
   control,
   name,
   label,
   placeholder,
   type,
   ...props
}: Readonly<InputFieldProps<T>>) {
   const [showPassword, setShowPassword] = useState(false);
   const isPassword = type === 'password';

   return (
      <FormField
         control={control}
         name={name}
         render={({ field }) => (
            <FormItem>
               {label && <FormLabel className="sm:text-base text-sm font-normal">{label}</FormLabel>}
               <FormControl>
                  <div className="relative">
                     <Input
                        type={isPassword ? (showPassword ? 'text' : 'password') : type}
                        placeholder={placeholder}
                        className="text-sm sm:text-base pr-10"
                        {...field}
                        {...props}
                     />
                     {isPassword && (
                        <button
                           type="button"
                           tabIndex={-1}
                           className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                           onClick={() => setShowPassword((prev) => !prev)}
                        >
                           {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                        </button>
                     )}
                  </div>
               </FormControl>
               <FormMessage />
            </FormItem>
         )}
      />
   );
}
