import { Metadata } from "next";
import { Organization, WebSite } from "schema-dts";
import { homeMetaData } from "@/meta/metadata";
import ENV from "@/config/constants";

export const metadata: Metadata = homeMetaData;

export default function HomePage() {
   const organizationSchema: Organization = {
      "@type": "Organization",
      name: "[Maymyan]",
      url: ENV.BASE_URL,
   };

   const websiteSchema: WebSite = {
      "@type": "WebSite",
      name: "[MayMyan]",
      url: ENV.BASE_URL,
      potentialAction: {
         "@type": "SearchAction",
         target: {
            "@type": "EntryPoint",
            urlTemplate: `${ENV.BASE_URL}/search?q={search_term_string}`,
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
