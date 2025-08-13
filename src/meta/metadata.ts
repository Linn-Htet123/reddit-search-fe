import { baseUrl } from "@/config/constants";
import { Metadata } from "next";

export const keywords = {
   // 1. Brand & Core Platform (Your Digital Identity)
   brand: ["MayMyan", "MayMyan EduBridge", "MayMyann", "MayyMyann", "မေးမြန်း"],

   generalLearning: [
      "Myanmar education system",
      "online learning in Myanmar",
      "free education platform Myanmar",
      "academic support for students",
      "knowledge sharing website",
      "Myanmar school curriculum guide",
      "virtual classroom",
      "best learning app Myanmar",
      "student forum Myanmar",
      "group study online Myanmar",
      "learn anytime anywhere Myanmar",
      "အွန်လိုင်းသင်တန်း",
      "အခမဲ့ ပညာရေး",
      "ကျောင်းသား အသိုင်းအဝိုင်း",
      "အွန်လိုင်းသင်ကြားမှု",
      "ကျောင်းသား မေးခွန်းများ",
   ],

   cta: [
      "Sign up for MayMyan",
      "Join MayMyan today",
      "Create your MayMyan account",
      "Start learning now",
      "Ask your first question",
      "Join the MayMyan community",
      "Post your question for free",
      "Download MayMyan app",
      "Try MayMyan for free",
      "Explore MayMyan features",
      "Get instant answers",
      "Find a tutor now",
      "Improve your grades",
      "Access free study guides",
      "Practice for your exams today",
      "Start your education journey",
      "Get help with homework",
      "Sign in to MayMyan",
      "Register for MayMyan",
      "Start studying online",
   ],
};

export const data: Metadata = {
   title: {
      default: "MayMyan",
      template: "%s | MayMyan Website  - Educational Platform",
   },
   description: "This is an educational web app to post questions, comment, and interact with others.",
   keywords: [...keywords.brand, ...keywords.generalLearning, ...keywords.cta],
   metadataBase: new URL(baseUrl),
   authors: [{ name: "MayMyan Developer" }],
   openGraph: {
      title: "MayMyan",
      description: "This is an educational web app to post questions, comment, and interact with others.",
      url: baseUrl,
      siteName: "MayMyan",
      images: [
         {
            url: "/icons/og-image.png",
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
      images: ["/icons/og-image.png"],
   },
   alternates: {
      types: {
         "application/rss+xml": `${baseUrl}/rss.xml`,
      },
   },
   icons: {
      icon: [
         { url: "/icons/favicon.ico", sizes: "any" },
         { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
         { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
         { url: "/icons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
      other: [
         {
            rel: "icon",
            url: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
         },
         {
            rel: "icon",
            url: "/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
         },
      ],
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
