import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import ReactQueryProvider from '@/providers/ReactQueryProvider';
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import { ThemeProvider } from '@/providers/theme-provider';
import { baseMetaData } from '@/meta/metadata';
import ENV from '@/config/constants';
import LogoStateProvider from '@/providers/LogoStateProvider';
import { Toaster } from '@/components/ui/sonner';
import AuthProvider from '@/providers/AuthProvider';
import { GoogleOAuthProvider } from '@react-oauth/google';

const nunitoSans = Nunito({
   variable: '--font-nunito',
   subsets: ['latin'],
});

export const metadata: Metadata = baseMetaData;

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en" suppressHydrationWarning>
         <link rel="manifest" href="/manifest.json" />
         <body className={`${nunitoSans.className}  antialiased`}>
            <GoogleTagManager gtmId={ENV.GOOGLE_TAG_MANAGER} />
            <GoogleAnalytics gaId={ENV.GOOGLE_ANALYTICS} />
            <ReactQueryProvider>
               <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                  <AuthProvider>
                     <LogoStateProvider>
                        <GoogleOAuthProvider clientId="566213737979-0di4cd9f0bt1j9f7k7enhjqkdok0dju9.apps.googleusercontent.com">
                           {children}
                        </GoogleOAuthProvider>
                     </LogoStateProvider>
                     <Toaster expand richColors />
                  </AuthProvider>
               </ThemeProvider>
            </ReactQueryProvider>
         </body>
      </html>
   );
}
