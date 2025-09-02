import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '../../components/common/template/Header';
import Footer from '@/components/common/template/Footer';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/sidebar/AppSidebar';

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
         <div className="[--header-height:calc(--spacing(18))]">
            <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
               <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
               <div className="absolute  right-10 top-120 -z-10 m-auto h-[200px] w-[400px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
               <div className="absolute  left- bottom-60 -z-10 m-auto h-[200px] w-[400px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
            </div>
            <SidebarProvider className="flex flex-col">
               <Header />
               <div className="flex">
                  <AppSidebar className="sticky top-(--header-height)">
                     <SidebarTrigger className="absolute right-[-21px] top-[50%] border rounded-full bg-white p-5 hover:bg-white dark:text-black dark:hover:bg-white" />
                  </AppSidebar>
                  <div className="flex-1">{children}</div>
               </div>
               <Footer />
            </SidebarProvider>
         </div>
      </NextIntlClientProvider>
   );
}
