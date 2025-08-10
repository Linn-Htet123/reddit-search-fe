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
