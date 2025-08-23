import { Control, FieldValues, Path } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import {
   Select,
   SelectContent,
   SelectGroup,
   SelectItem,
   SelectLabel,
   SelectTrigger,
   SelectValue,
} from '../../ui/select';

interface Option {
   value: string;
   label: string;
}

interface OptionGroup {
   label?: string;
   options: Option[];
}

interface SelectFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   label?: string;
   placeholder?: string;
   groups: OptionGroup[];
}

export default function GroupSelectField<T extends FieldValues>({
   control,
   name,
   label,
   placeholder,
   groups,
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
                        {groups.map((group, idx) => (
                           <SelectGroup key={idx}>
                              {group.label && <SelectLabel>{group.label}</SelectLabel>}
                              {group.options.map((opt) => (
                                 <SelectItem key={opt.value} value={opt.value}>
                                    {opt.label}
                                 </SelectItem>
                              ))}
                           </SelectGroup>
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
