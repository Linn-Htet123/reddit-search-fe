import ENV from "@/config/constants";
import { Routes } from "@/config/routes";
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
} as const;

export const baseMetaData: Metadata = {
   title: {
      default: "MayMyan",
      template: "%s | MayMyan Website  - Educational Platform",
   },
   description: "This is an educational web app to post questions, comment, and interact with others.",
   keywords: [...keywords.brand, ...keywords.generalLearning, ...keywords.cta],
   metadataBase: new URL(ENV.BASE_URL),
   authors: [{ name: "MayMyan Developer" }],
   openGraph: {
      title: "MayMyan",
      description: "This is an educational web app to post questions, comment, and interact with others.",
      url: ENV.BASE_URL,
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
         "application/rss+xml": `${ENV.BASE_URL}/rss.xml`,
      },
   },
   icons: {
      icon: [
         { url: "/icons/favicon.ico", sizes: "any", type: "image/x-icon" },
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
} as const;

export const homeMetaData: Metadata = {
   title: "Home",
   description: "This is an educational web app to post questions, comment, and interact with others.",
   alternates: {
      canonical: Routes.HOME,
   },
} as const;

export const tAndCMetaData: Metadata = {
   title: "Terms and Condition",
   alternates: {
      canonical: Routes.TERMS_AND_CONDITION,
   },
} as const;

export const educatorMetaData: Metadata = {
   title: "Educator",
   alternates: {
      canonical: Routes.EDUCATOR_HOME,
   },
} as const;

export const learnerMetaData: Metadata = {
   title: "Learner",
   alternates: {
      canonical: Routes.LEARNER_HOME,
   },
} as const;

export const ppMetaData: Metadata = {
   title: "Privacy Policy",
   alternates: {
      canonical: Routes.PRIVACY_POLICY,
   },
} as const;

export const aboutMetaData: Metadata = {
   title: "About Us | The Future of Collaborative Learning",
   description:
      "A community-driven Q&A platform. Ask homework questions. Get answers from your peers. Learn smarter, together. Join for free.",
   alternates: {
      canonical: Routes.ABOUT_US,
   },
} as const;
