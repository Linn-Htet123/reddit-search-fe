'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { languages } from '@/constants/languages';

export default function LanguageSwitcher() {
   const pathname = usePathname();
   const locale = useLocale();
   const router = useRouter();

   const getLocalizedPath = (targetLocale: string) => {
      const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
      return `/${targetLocale}${pathWithoutLocale}`;
   };

   return (
      <Select
         defaultValue={locale}
         onValueChange={(value) => {
            router.push(getLocalizedPath(value))
         }}
      >
         <SelectTrigger>
            <SelectValue placeholder="Language" />
         </SelectTrigger>
         <SelectContent>
            <SelectGroup>
               {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                     {lang.label}
                  </SelectItem>
               ))}
            </SelectGroup>
         </SelectContent>
      </Select>
   );
}
