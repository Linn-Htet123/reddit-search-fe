import { Metadata } from "next";
import { Routes } from "@/config/routes";
import { Organization, WebSite } from "schema-dts";
import { baseUrl } from "@/config/constants";

export const metadata: Metadata = {
   title: "Home",
   description: "This is an educational web app to post questions, comment, and interact with others.",
   alternates: {
      canonical: Routes.HOME,
   },
};

export default function HomePage() {
   const organizationSchema: Organization = {
      "@type": "Organization",
      name: "[Maymyan]",
      url: baseUrl,
   };

   const websiteSchema: WebSite = {
      "@type": "WebSite",
      name: "[MayMyan]",
      url: baseUrl,
      potentialAction: {
         "@type": "SearchAction",
         target: {
            "@type": "EntryPoint",
            urlTemplate: `${baseUrl}/search?q={search_term_string}`,
         },
      },
   };

   return (
      <div>
         <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
         />
         <h1 className="text-4xl font-bold">Hello, Welcome to Maymyan Website.</h1>
      </div>
   );
}
