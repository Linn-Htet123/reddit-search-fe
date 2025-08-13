"use client";

import { Control, FieldValues, Path } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";

interface CheckboxOption {
   value: string;
   label: string;
}

interface CheckboxGroupFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   options: CheckboxOption[];
   label?: string;
   description?: string;
}

export function CheckboxGroupField<T extends FieldValues>({
   control,
   name,
   options,
   label,
   description,
}: CheckboxGroupFieldProps<T>) {
   return (
      <FormField
         control={control}
         name={name}
         render={() => (
            <FormItem>
               {label && (
                  <div className="mb-4">
                     <FormLabel className="text-base">{label}</FormLabel>
                     {description && <FormDescription>{description}</FormDescription>}
                  </div>
               )}
               {options.map((option) => (
                  <FormField
                     key={option.value}
                     control={control}
                     name={name}
                     render={({ field }) => (
                        <FormItem className="flex flex-row items-center gap-2">
                           <FormControl>
                              <Checkbox
                                 checked={field.value?.includes(option.value)}
                                 onCheckedChange={(checked) =>
                                    checked
                                       ? field.onChange([...field.value, option.value])
                                       : field.onChange(field.value?.filter((val: string) => val !== option.value))
                                 }
                              />
                           </FormControl>
                           <FormLabel className="text-sm font-normal">{option.label}</FormLabel>
                        </FormItem>
                     )}
                  />
               ))}
               <FormMessage />
            </FormItem>
         )}
      />
   );
}
