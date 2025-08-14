import { Control, FieldValues, Path } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";

interface InputFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   label?: string;
   placeholder?: string;
}

export default function InputField<T extends FieldValues>({ control, name, label, placeholder}: InputFieldProps<T>) {
   return (
      <FormField
         control={control}
         name={name}
         render={({ field }) => (
            <FormItem className="">
               {label && <FormLabel className="sm:text-base text-sm font-normal">{label}</FormLabel>}
               <FormControl>
                    <Input placeholder={placeholder} className="text-sm sm:text-base" {...field}/>
               </FormControl>
               <FormMessage />
            </FormItem>
         )}
      />
   );
}
