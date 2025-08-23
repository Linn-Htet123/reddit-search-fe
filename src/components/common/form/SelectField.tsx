import { Control, FieldValues, Path } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface Option {
   value: string;
   label: string;
}

interface SelectFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   label?: string;
   placeholder?: string;
   options: Option[];
}

export default function SelectField<T extends FieldValues>({
   control,
   name,
   label,
   placeholder,
   options,
}: Readonly<SelectFieldProps<T>>) {
   return (
      <FormField
         control={control}
         name={name}
         render={({ field }) => (
            <FormItem>
               {label && <FormLabel className="sm:text-base text-sm font-normal">{label}</FormLabel>}
               <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                     <SelectTrigger className="w-full">
                        <SelectValue placeholder={placeholder} />
                     </SelectTrigger>
                     <SelectContent>
                        {options.map((opt) => (
                           <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>
               </FormControl>
               <FormMessage />
            </FormItem>
         )}
      />
   );
}
