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
         <div>
            <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
               <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
               <div className="absolute  right-10 top-120 -z-10 m-auto h-[200px] w-[400px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
               <div className="absolute  left- bottom-60 -z-10 m-auto h-[200px] w-[400px] rounded-full bg-primary dark:bg-primary opacity-20 blur-[100px] dark:opacity-10"></div>
            </div>

            <Header />
            {children}
            <Footer />
         </div>
      </NextIntlClientProvider>
   );
}
