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
   title: {
      default: "MayMyan",
      template: "%s | MayMyan Website  - Educational Platform",
   },
   description: "This is an educational web app to post questions, comment, and interact with others.",
   keywords: [
      "Myanmar Education",
      "Q&A",
      "Learning",
      "Next.js",
      "Myanmar",
      "Educational Platform",
      "Community",
      "Discussion",
      "Questions",
      "Answers",
      "Knowledge Sharing",
      "Online Learning",
      "Myanmar Education Platform",
      "MayMyan",
   ],
   metadataBase: new URL("http://localhost:3000"),
   authors: [{ name: "MayMyan Developer" }],
   openGraph: {
      title: "MayMyan",
      description: "This is an educational web app to post questions, comment, and interact with others.",
      url: "http://localhost:3000",
      siteName: "MayMyan",
      images: [
         {
            url: "/og-image.png",
            width: 1200,
            height: 630,
            alt: "MayMyan",
         },
      ],
      locale: "en_US",
      type: "website",
   },
   twitter: {
      card: "summary_large_image",
      title: "MayMyan",
      description: "This is an educational web app to post questions, comment, and interact with others.",
      site: "@yourhandle",
      creator: "@yourhandle",
      images: ["/og-image.png"],
   },
   icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
   },
   robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
      googleBot: "index, follow",
   },
   manifest: "/manifest.json",
};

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
            <ReactQueryProvider>{children}</ReactQueryProvider>
         </body>
      </html>
   );
}
