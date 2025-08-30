import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '../../components/common/template/Header';
import Footer from '@/components/common/template/Footer';

export default async function LocaleLayout({
   children,
   params,
}: {
   children: React.ReactNode;
   params: Promise<{ locale: string }>;
}) {
   const { locale } = await params;
   if (!hasLocale(routing.locales, locale)) {
      notFound();
   }

   return (
      <NextIntlClientProvider>
         <div className="relative min-h-screen">
            <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
               <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
               <div className="absolute right-10 top-120 -z-10 m-auto h-[200px] w-[400px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
               <div className="absolute left-0 bottom-60 -z-10 m-auto h-[200px] w-[400px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
            </div>

            <Header />

            {/* Main layout with sidebar + content */}
            <div className="w-full grid grid-cols-1 md:grid-cols-7 gap-4">
               {/* Sidebar (Reddit style) */}
               <aside className="hidden md:block md:col-span-1 bg-card shadow dark:shadow-lg p-4 h-dvh">
                  <h2 className="font-bold mb-2 text-gray-800 dark:text-gray-100">Sidebar</h2>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                     <li className="cursor-pointer hover:text-primary dark:hover:text-primary">Home</li>
                     <li className="cursor-pointer hover:text-primary dark:hover:text-primary">Popular</li>
                     <li className="cursor-pointer hover:text-primary dark:hover:text-primary">All</li>
                     <li className="cursor-pointer hover:text-primary dark:hover:text-primary">Communities</li>
                  </ul>
               </aside>

               {/* Content area */}
               <main className="col-span-1 md:col-span-6">{children}</main>
            </div>

            <Footer />
         </div>
      </NextIntlClientProvider>
   );
}
