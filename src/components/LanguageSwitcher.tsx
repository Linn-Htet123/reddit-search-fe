// components/LanguageSwitcher.tsx
"use client";
import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";

export default function LanguageSwitcher() {
   const pathname = usePathname();

   return (
      <div className="space-x-4">
         <Link href={pathname} locale="en">
            English
         </Link>
         <Link href={pathname} locale="my">
            မြန်မာ
         </Link>
      </div>
   );
}
