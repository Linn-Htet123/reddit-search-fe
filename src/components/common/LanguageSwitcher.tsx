"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLocale } from "next-intl";

const languages = [
   { code: "en", label: "English" },
   { code: "my", label: "မြန်မာ" },
];

export default function LanguageSwitcher() {
   const pathname = usePathname();
   const locale = useLocale();
   const [open, setOpen] = useState(false);

   const getLocalizedPath = (targetLocale: string) => {
      // Remove current locale from the path
      const pathWithoutLocale = pathname.replace(`/${locale}`, "") || "/";
      return `/${targetLocale}${pathWithoutLocale}`;
   };

   return (
      <div className="relative inline-block text-left">
         <button
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            aria-haspopup="true"
            aria-expanded={open}
         >
            🌐 Language
            <svg
               className="ml-2 -mr-1 h-5 w-5"
               xmlns="http://www.w3.org/2000/svg"
               viewBox="0 0 20 20"
               fill="currentColor"
               aria-hidden="true"
            >
               <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 111.08 1.04l-4.25 4.65a.75.75 0 01-1.08 0l-4.25-4.65a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
               />
            </svg>
         </button>

         {open && (
            <div className="origin-top-right absolute right-0 mt-2 w-36 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
               <div className="py-1">
                  {languages.map((lang) => (
                     <Link
                        key={lang.code}
                        href={getLocalizedPath(lang.code)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setOpen(false)}
                     >
                        {lang.label}
                     </Link>
                  ))}
               </div>
            </div>
         )}
      </div>
   );
}
