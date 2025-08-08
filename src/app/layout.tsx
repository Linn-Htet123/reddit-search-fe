import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import ServiceWorkerRegister from "@/components/ServiceWorker";

const nunitoSans = Nunito({
   variable: "--font-nunito",
   subsets: ["latin"],
});

export const metadata: Metadata = {
   title: "MayMyan",
   description: "Offline-capable Next.js app",
   manifest: "/manifest.json",
   themeColor: "#000000",
   icons: {
      icon: "/icons/icon-192x192.png",
      apple: "/icons/icon-512x512.png",
   },
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en">
         <body className={`${nunitoSans.className}  antialiased`}>
            <ServiceWorkerRegister />
            <ReactQueryProvider>{children}</ReactQueryProvider>
         </body>
      </html>
   );
}
