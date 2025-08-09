import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

const nunitoSans = Nunito({
   variable: "--font-nunito",
   subsets: ["latin"],
});

export const metadata: Metadata = {
   title: "MayMyan",
   description: "Offline-capable Next.js app",
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en">
         <GoogleTagManager gtmId="GTM-5P9D9QSQ" />
         <body className={`${nunitoSans.className}  antialiased`}>
            <GoogleAnalytics gaId="G-NRZ5F7GJLH" />
            <ReactQueryProvider>{children}</ReactQueryProvider>
         </body>
      </html>
   );
}
