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
         <link rel="manifest" href="/manifest.json" />
         <body className={`${nunitoSans.className}  antialiased`}>
            <GoogleTagManager gtmId={process.env.GOOGLE_TAG_MANAGER || ""} />
            <GoogleAnalytics gaId={process.env.GOOGLE_ANALYTICS || ""} />
            <ReactQueryProvider>
               <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                  {children}
               </ThemeProvider>
            </ReactQueryProvider>
         </body>
      </html>
   );
}
