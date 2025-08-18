"use client";

import { Control, FieldValues, Path } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";

interface CheckboxFieldProps<T extends FieldValues> {
   control: Control<T>;
   name: Path<T>;
   label?: string;
   description?: string;
}

export function CheckboxField<T extends FieldValues>({ control, name, label, description }: CheckboxFieldProps<T>) {
   return (
      <FormField
         control={control}
         name={name}
         render={({ field }) => (
            <FormItem className="flex flex-row items-center gap-2">
               <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={(checked) => field.onChange(checked)} />
               </FormControl>
               {label && (
                  <div>
                     <FormLabel className="text-sm font-normal">{label}</FormLabel>
                     {description && <FormDescription>{description}</FormDescription>}
                  </div>
               )}
               <FormMessage />
            </FormItem>
         )}
      />
   );
}
