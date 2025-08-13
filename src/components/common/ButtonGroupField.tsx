import { Control, FieldValues, Path } from "react-hook-form";
import { Button } from "../ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import clsx from "clsx";

interface ButtonGroupFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   options: {
      value: string;
      label: string;
      icon?: React.ReactNode;
   }[];
   label?: string;
}

export default function ButtonGroupField<T extends FieldValues>({
   control,
   name,
   options,
   label,
}: ButtonGroupFieldProps<T>) {
   return (
      <FormField
         control={control}
         name={name}
         render={({ field }) => (
            <FormItem>
               {label && <FormLabel>{label}</FormLabel>}
               <FormControl>
                  <div className="grid grid-cols-2 gap-2">
                     {options.map((option) => {
                        const isSelected = field.value === option.value;
                        return (
                           <Button
                              key={option.value}
                              type="button"
                              variant={isSelected ? "default" : "outline"}
                              className={clsx(
                                 "px-15 py-6 w-full md:text-base transition",
                                 isSelected && " ring-primary",
                              )}
                              onClick={() => field.onChange(option.value)}
                           >
                              {option.icon && <span className="">{option.icon}</span>}
                              {option.label}
                           </Button>
                        );
                     })}
                  </div>
               </FormControl>
               <FormMessage />
            </FormItem>
         )}
      />
   );
}
