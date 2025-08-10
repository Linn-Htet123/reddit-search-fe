import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { data } from "@/meta/metadata";
import { ThemeProvider } from "@/providers/theme-provider";

const nunitoSans = Nunito({
   variable: "--font-nunito",
   subsets: ["latin"],
});

export const metadata: Metadata = data;

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en">
         <GoogleTagManager gtmId="GTM-5P9D9QSQ" />
         <link rel="manifest" href="/manifest.json" />
         <body className={`${nunitoSans.className}  antialiased`}>
            <GoogleAnalytics gaId="G-NRZ5F7GJLH" />
            <ReactQueryProvider>
               <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                  {children}
               </ThemeProvider>
            </ReactQueryProvider>
         </body>
      </html>
   );
}
