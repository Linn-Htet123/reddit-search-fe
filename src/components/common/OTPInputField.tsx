import { Control, FieldValues, Path } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../ui/input-otp';

interface OTPInputFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   label?: string;
   className?: string;
}

export default function OTPInputField<T extends FieldValues>({
   control,
   name,
   label,
   className,
}: OTPInputFieldProps<T>) {
   return (
      <FormField
         control={control}
         name={name}
         render={({ field }) => (
            <FormItem className={className}>
               {label && <FormLabel className="sm:text-base text-sm font-normal">{label}</FormLabel>}
               <FormControl>
                  <InputOTP maxLength={6} {...field}>
                     <InputOTPGroup>
                        <InputOTPSlot index={0} autoFocus />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                     </InputOTPGroup>
                  </InputOTP>
               </FormControl>
               <FormMessage />
            </FormItem>
         )}
      />
   );
}
